# Implementação atual

Este inventário descreve o código existente. Veja [ARCHITECTURE.md](./ARCHITECTURE.md) para os módulos e [LEARNING.md](./LEARNING.md) para explicações dos conceitos.

## Frontend

- Rotas selecionadas por caminho em `App.tsx`: login `/`, cadastro `/cadastro`, feed `/feed`, criação `/posts/new`, perfil `/perfil`, Sobre nós `/sobre-nos` e detalhe `/posts/:id`.
- Atomic Design com Tailwind. `AuthLayout` e `AuthForm` suportam formulários de login/cadastro; `FeedLayout` é compartilhado por feed, detalhe e criação; `PostCard` e `PostThumbnail` são reaproveitados.
- `SessionProvider` mantém access token no `localStorage`, carrega `/users/me` e controla o menu Login/Sair. `apiRequest` anexa `Authorization: Bearer` quando há token.
- Falhas de conexão são exibidas como uma mensagem de serviço indisponível; erros ao curtir e comentar também são tratados sem rejeições não capturadas.
- Feed público, ordenação recentes/antigos e busca enviada ao backend após debounce. Não há filtragem full-text no cliente.
- Visitantes podem ler posts/comentários. Curtidas ficam desabilitadas e formulários de comentário/publicação só aparecem para sessão autenticada.
- Página `/posts/new` para publicação autenticada, com tags, validação de imagem, prévia local, nome e exclusão do arquivo. Após criar, abre o detalhe; a publicação também aparece em `/perfil` via `GET /posts/mine`.
- Página pública `/sobre-nos` com missão e convite à comunidade; reaproveita `FeedLayout` e mantém os parágrafos justificados. A navegação “Sobre nós” funciona para visitantes e usuários autenticados, inclusive no menu móvel.
- Menu lateral sticky mantém Login/Sair logo abaixo de “Sobre nós”; ícones locais representam Perfil, Login e Sair. A navegação responsiva deixa o Feed acessível a visitantes.
- Login/cadastro têm o link “Explorar o feed sem entrar”. O feed ganhou botão de busca e filtros com tags compartilhadas em `src/lib/post-tags.ts`.
- Publicação usa `PostTagPicker` em vez de texto livre; o usuário seleciona até oito tags do vocabulário predefinido, que também abastece os filtros do feed.
- Thumbnail de upload (PNG/JPG/WebP, até 1 MB) é enviada como Data URL JSON e guardada no processo em memória. O parser JSON aceita corpo de até 2 MB. Não há armazenamento em disco ou banco.
- Thumbnail ausente ou que falha ao carregar vira um placeholder ilustrado local.
- OAuth social não está implementado. As âncoras Github/Google continuam sem fluxo de autenticação.

## API e persistência

| Método e rota | Comportamento |
| --- | --- |
| `POST /users` | Cadastro em memória; retorna perfil sem senha/hash; email duplicado dá `409`. |
| `POST /auth/login` | Verifica hash e retorna JWT Bearer de 1 hora. |
| `GET /users/me` | JWT obrigatório; retorna perfil da sessão em memória. |
| `GET /posts?search=&sort=recent` | Leitura pública com busca full-text no servidor e ordenação `recent`/`oldest`. |
| `GET /posts/:id` | Leitura pública do post e comentários. |
| `GET /posts/mine` | JWT obrigatório; lista as publicações do usuário autenticado. |
| `POST /posts` | Publica post com sessão JWT. Thumbnail é opcional. |
| `POST /posts/:id/likes` | Curte autenticado; chave composta mantém uma curtida por usuário/post. |
| `DELETE /posts/:id/likes` | Remove a curtida autenticada. |
| `POST /posts/:id/comments` | Cria comentário autenticado. |

`PostsService` mantém posts num `Map` do processo; cada post contém uma lista de comentários e um `Set` de IDs que curtiram. `posts.seed.ts` inicializa seis posts mockados, dois sem thumbnail. A busca por todos os termos em título, conteúdo e tags é executada no backend após normalizar acentos e caixa.

Usuários continuam em array em memória. `PostsService` guarda posts em um `Map`, curtidas em `Set`s e comentários em arrays associados ao post. O seed no mesmo módulo é aplicado na inicialização e cria seis posts demonstrativos. A busca roda no backend: normaliza acentos/caixa e exige que todos os termos estejam no título, conteúdo ou tags. Reiniciar Nest apaga contas e interações e recarrega apenas os posts mockados. O JWT usa `JWT_SECRET`, fallback apenas para desenvolvimento, validade de uma hora. Em produção o bootstrap exige segredo configurado.

## Configuração e dependências

- `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`: token e guard.
- `@nestjs/swagger`: OpenAPI e interface em `/api/docs`.
- `class-validator`, `class-transformer`: DTOs, validação e normalização.
- `@nestjs/config`: segredo e configuração via ambiente.
- `bcryptjs`: hash de senha; `@types/passport-jwt`: tipos de desenvolvimento.
- Frontend usa `fetch` nativo, sem cliente HTTP extra. O backend não usa ORM, driver SQL ou banco de dados.

## Seed em memória e comandos de verificação

`pnpm dev` inicia frontend e backend sem serviço externo. Os seis posts de demonstração são criados por `PostsService` ao iniciar; curtidas, comentários e contas permanecem apenas enquanto o processo está ativo. O CORS padrão aceita `localhost` e `127.0.0.1` nas portas `5173` e `5174`; `FRONTEND_ORIGIN` pode substituir a lista por origens separadas por vírgula.

- `pnpm --filter nest-app build` compila API.
- `pnpm --filter nest-app test` executa testes unitários.
- `pnpm --filter nest-app test:e2e` testa cadastro/login/guard via HTTP.
- `pnpm --filter vite-app build` faz type-check e build frontend.
- `pnpm --filter vite-app test` executa testes de componentes e acessibilidade.
- `pnpm --filter vite-app test:a11y` executa verificações axe nas páginas de autenticação.

Os testes axe usam jsdom; contraste deve ser complementado por verificação visual em navegador.
