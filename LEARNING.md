# Aprendendo com o Code Connect

Este guia explica conceitos aplicados no código atual. O produto ainda não integra um serviço de IA; a seção final sugere como usar um assistente de código para estudar o repositório.

## Módulos NestJS e injeção

Um módulo organiza controllers, providers e dependências. `UsersModule` declara `UsersController`/`UsersService` e exporta o serviço. `AuthModule` importa `UsersModule`, então `AuthService` recebe dependências pelo construtor:

```ts
constructor(private readonly users: UsersService, private readonly jwt: JwtService) {}
```

O Nest cria esses providers e os injeta. Controllers traduzem HTTP em chamadas de serviço; serviços concentram as regras.

## DTOs, validação e Swagger

DTO é uma classe que dá forma a uma entrada/saída. `RegisterUserDto` define nome, email e senha. Decoradores de `class-validator` validam campos; `@Transform` normaliza email/nome. O `ValidationPipe` global transforma e valida o corpo, remove campos não permitidos e rejeita propriedades desconhecidas. Isso reduz a chance de um campo arbitrário alcançar a regra de negócio.

`@ApiProperty()` descreve propriedades no OpenAPI; `@ApiCreatedResponse()` e `@ApiOkResponse()` documentam respostas. `SwaggerModule` publica a UI em `/api/docs`. `writeOnly` marca senha como entrada que não deve ser exibida como saída.

## Cadastro, hash e identidade em memória

`POST /users` chama `UsersService.create()`, verifica email, limita a senha ao tamanho suportado pelo bcrypt, calcula `hash(password, 12)` e guarda o registro num array. `toResponse()` monta uma resposta pública sem senha/hash. No login, `compare()` verifica a senha contra o hash. Não existe driver de banco no projeto.

Hash não é criptografia reversível: não há método para recuperar a senha original. O array é didático, mas perde os usuários ao reiniciar o processo. Isso também significa que o feed não tem FK para usuários; guarda UUID/nome do autor como snapshot.

## JWT, Passport e Auth Guard

`POST /auth/login` busca usuário e compara hash. Em sucesso, `JwtService` assina um token com `sub` (id), email e nome; ele expira em uma hora. O frontend o envia como `Authorization: Bearer <token>`.

`JwtStrategy` extrai o Bearer, verifica assinatura/expiração e retorna `{ userId, email, name }`. Passport coloca esse objeto em `request.user`. `JwtAuthGuard extends AuthGuard('jwt')` protege publicar, curtir, comentar e `/users/me`. `OptionalJwtAuthGuard` permite ler feed sem token, mas enriquece `likedByMe` quando há uma sessão válida.

## Armazenamento em memória e seed

`PostsService` possui um `Map<string, StoredPost>` criado quando o provider singleton é instanciado pelo Nest. Cada item contém dados do autor, um `Set` de IDs de usuários que curtiram e uma lista de comentários. `Set.add()` torna a curtida idempotente para o mesmo usuário. Como a estrutura vive só na memória do processo, reiniciar a API limpa as contas e interações.

`posts.seed.ts` contém seis publicações iniciais, incluindo exemplos sem thumbnail. O serviço copia esses dados para o Map na inicialização, por isso cada novo processo começa com o feed de demonstração. Não há migration nem passo separado de seed.

## Full-text search

`GET /posts?search=React` é filtrado pelo serviço do backend. Antes de comparar, ele converte caracteres acentuados para sua forma base e ignora caixa; todos os termos digitados precisam aparecer no texto combinado de título, conteúdo e tags. É uma busca simples em memória, sem índice ou stemming linguístico. O frontend apenas envia o termo.

## Frontend: sessão, layouts e placeholder

`SessionProvider` mantém token e perfil compartilhados via Context. Ao iniciar, chama `/users/me`; `apiRequest` adiciona o Bearer às solicitações seguintes. Logout apaga o token e o perfil. O token é armazenado em `localStorage`, uma decisão simples para este protótipo, com risco de exposição se houver XSS.

Quando `fetch` rejeita por indisponibilidade de rede/API, `apiRequest` mantém o cancelamento `AbortError` intacto (usado ao trocar busca) e transforma falhas reais numa mensagem útil para quem está usando a tela. O CORS do Nest usa uma allowlist: em desenvolvimento, aceita as duas portas usuais do Vite; `FRONTEND_ORIGIN` permite definir origens específicas, separadas por vírgula. A API não depende de Docker ou outro serviço para iniciar.

Atomic Design organiza `TextField` como átomo, campos configurados como molécula, `AuthForm` como organismo e `AuthLayout` como template. No feed, `FeedLayout` é compartilhado pelas páginas e `PostThumbnail` troca para um placeholder quando `thumbnailUrl` é nula ou falha. A busca espera 300 ms após digitação antes de chamar o endpoint, reduzindo pedidos repetidos. `pnpm dev` inicia os dois servidores em paralelo; a API carrega seu seed em memória.

## Testes e colaboração com IA

O teste e2e percorre cadastro/login; testes do serviço cobrem leitura e curtida; testes React cobrem componentes e axe. jsdom não substitui testes de teclado, leitor de tela ou contraste no navegador.

## Publicação e prévia de arquivo

`PostImageUploader` cuida da interação de escolher/remover arquivo e gera uma URL temporária com `URL.createObjectURL` para a prévia. O componente revoga essa URL no cleanup para liberar o recurso do navegador. Antes do envio, `CreatePostPage` lê o arquivo como Data URL e envia no JSON; o DTO valida tipo e tamanho e o backend associa essa string ao post em memória. Isso simplifica o protótipo sem criar serviço de arquivos, mas aumenta o tamanho do JSON e os dados desaparecem quando a API reinicia.

A página de perfil solicita `GET /posts/mine`, que exige JWT. A rota específica é declarada antes de `GET /posts/:id`, para que `mine` não seja interpretado como identificador de post. A criação também é protegida no backend: o redirecionamento do frontend melhora a navegação, enquanto o guard é a barreira real de autorização.

## Página pública “Sobre nós”

`AboutPage` não faz chamadas à API nem depende de sessão. Ela usa `FeedLayout`, que fornece a mesma navegação lateral das telas do feed e o acesso “Sobre nós” também fica disponível no menu móvel. A rota `/sobre-nos` é selecionada em `App.tsx`; não há guard, portanto visitantes também podem abrir a página. A referência visual foi adaptada com destaque tipográfico e gradiente em vez do banner, e `text-justify` aplica alinhamento justificado aos parágrafos.

Não há IA dentro do produto. Para usar um assistente de programação como ferramenta de aprendizagem, peça explicações ancoradas em arquivos reais e separe estado atual de proposta. Exemplo: “Rastreie `GET /posts?search` do controller até `PostsService`; explique como os termos são normalizados e comparados, sem alterar arquivos.” Revise mudanças sugeridas e rode verificações relevantes.

## Navegação pública e tags consistentes

O link “Explorar o feed sem entrar” vive no `AuthLayout`, por isso aparece tanto no login quanto no cadastro sem duplicar markup. O menu de `FeedLayout` mantém Feed e Sobre nós disponíveis para visitantes em desktop e mobile. O painel lateral é sticky, e Login/Sair fica imediatamente após Sobre nós para permanecer visível durante a rolagem.

`POST_TAGS` em `src/lib/post-tags.ts` é o vocabulário compartilhado entre publicação e feed. `PostTagPicker` oferece opções selecionáveis em vez de texto livre, evitando variações como `react`, `React ` e `ReactJS`; o limite de oito opções é aplicado pelo componente. No feed, os mesmos valores aparecem como filtros. Ao selecionar uma tag, o frontend envia a consulta ao backend, que continua responsável por localizar posts.
