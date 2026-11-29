# Arquitetura do Code Connect

## Visão geral

O repositório é um monorepo pnpm com frontend React/Vite e API NestJS. Cada app tem `package.json` próprio; `pnpm-workspace.yaml` inclui `apps/*`. A raiz oferece `pnpm dev` para iniciar os dois apps em paralelo, além de `pnpm dev:vite`, `pnpm dev:nest`, `pnpm build:vite` e `pnpm build:nest`.

```text
code-connect/
├── apps/
│   ├── vite-app/       # React, TypeScript, Tailwind, Vitest
│   └── nest-app/       # NestJS, API e armazenamento em memória
├── ARCHITECTURE.md
├── IMPLEMENTATION.md
└── LEARNING.md
```

## Frontend

`apps/vite-app/src/App.tsx` escolhe páginas com `window.location.pathname`: `/cadastro`, `/feed`, `/posts/new`, `/perfil`, `/sobre-nos` e `/posts/:id`; a raiz e `/login` exibem login. Não há React Router. Login/cadastro compartilham `AuthLayout` e `AuthForm`. Feed, detalhe, publicação, perfil e sobre nós compartilham `FeedLayout`; cartões de post e thumbnails também são reutilizados. `PostImageUploader` mostra prévia local e nome do arquivo antes do envio. A página sobre nós é pública e usa um destaque tipográfico com gradiente, sem o banner superior da referência.

Componentes seguem Atomic Design em `src/components/{atoms,molecules,organisms,templates,pages}`. Tailwind é processado por `@tailwindcss/vite`. `SessionProvider` lê o JWT no `localStorage`, valida a sessão em `/users/me` e expõe login, cadastro e logout. `src/lib/api.ts` centraliza `fetch`, URL do servidor e cabeçalho Bearer. `src/lib/post-tags.ts` contém o vocabulário fixo de tags usado na criação e nos filtros do feed.

## Backend

`src/main.ts` configura CORS, `ValidationPipe` global e Swagger em `/api/docs`. `AppModule` importa módulos de usuário, autenticação e feed, além do módulo de observabilidade. Todos os dados são mantidos em memória pelo processo NestJS; não há conexão com banco ou ORM.

```mermaid
flowchart LR
  Browser[Frontend] -->|fetch| Users[UsersController]
  Browser -->|fetch| Auth[AuthController]
  Browser -->|feed e busca| Posts[PostsController]
  Users --> UsersService[UsersService em memória]
  Auth --> AuthService[AuthService]
  Auth --> UsersService
  AuthService --> JWT[JwtService]
  Posts --> PostService[PostsService]
  PostService --> Memory[Map de posts, comentários e curtidas]
  Browser -->|Bearer JWT| Guard[JwtAuthGuard / Passport]
  Guard --> Strategy[JwtStrategy]
```

`POST /users`, `POST /auth/login` e `GET /users/me` implementam identidade. A estratégia JWT anexa `{ userId, email, name }` a `request.user`; `@CurrentUser()` extrai o usuário autenticado.

`PostsModule` contém `PostsController` e `PostsService`. O serviço mantém posts em um `Map`; cada post contém comentários e um `Set` de IDs de usuários que curtiram. Um seed em `src/posts/posts.seed.ts` cria seis posts de demonstração quando o serviço inicia. Usuários e posts são independentes e guardam apenas o ID/nome do autor como snapshot. `GET /posts/mine` lista os posts do autor autenticado. Imagens enviadas são limitadas pelo DTO, convertidas em Data URL e mantidas junto ao post em memória.

## Comunicação e permissões

O frontend chama a API via `fetch`; `VITE_API_URL` configura a base (padrão `http://localhost:3000`). Falhas de transporte são convertidas em uma mensagem em português orientando a verificar backend, URL e CORS; cancelamentos de busca são preservados. Feed, busca, detalhes e leitura de comentários são públicos. Publicar, listar publicações próprias, curtir e comentar enviam o token JWT e são protegidos por `JwtAuthGuard`. A página de publicação redireciona visitantes para login; o perfil carrega os posts do usuário autenticado. O menu mostra Login ou Sair conforme a sessão. CORS lê uma lista de origens separadas por vírgula de `FRONTEND_ORIGIN`; por padrão permite localhost e 127.0.0.1 nas portas `5173` e `5174`.

Os links de login social ainda são apenas visuais; OAuth não foi implementado. Reiniciar a API apaga usuários, posts, comentários e curtidas. O seed restaura somente os posts mockados na próxima inicialização.

## Navegação e taxonomia do feed

Login e cadastro expõem “Explorar o feed sem entrar”; visitantes também encontram Feed e Sobre nós no menu responsivo. O atalho de Login/Sair fica logo abaixo de “Sobre nós” em um painel lateral sticky. O vocabulário fixo de tags fica no frontend em `src/lib/post-tags.ts`, compartilhado pelo seletor de publicação e filtros do feed. A consulta selecionada continua chegando ao serviço de busca do backend.
