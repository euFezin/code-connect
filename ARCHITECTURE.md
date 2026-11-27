# Arquitetura do Code Connect

## Visão geral

O repositório é um monorepo pnpm com dois projetos independentes: frontend React/Vite e API NestJS. Cada app tem seu próprio `package.json`; `pnpm-workspace.yaml` inclui `apps/*`. Os scripts da raiz (`pnpm dev:vite`, `pnpm build:vite`, `pnpm dev:nest`, `pnpm build:nest`) encaminham comandos para cada app.

```text
code-connect/
├── apps/
│   ├── vite-app/       # React, TypeScript, Tailwind
│   └── nest-app/       # módulos HTTP, autenticação e Swagger
├── ARCHITECTURE.md
├── IMPLEMENTATION.md
└── LEARNING.md
```

## Frontend

`apps/vite-app/src/App.tsx` escolhe `LoginPage` ou `RegistrationPage` olhando `window.location.pathname`: `/cadastro` abre cadastro; os demais caminhos abrem login. As páginas reaproveitam `AuthLayout` e `AuthForm`; a página fornece textos e uma lista de campos, enquanto o template recebe o banner. Os elementos visuais estão organizados em `components/atoms`, `molecules`, `organisms`, `templates` e `pages`.

Tailwind CSS é processado pelo plugin `@tailwindcss/vite`, configurado em `vite.config.ts`; `src/index.css` importa Tailwind. Os assets públicos — banner e ícones sociais — são servidos diretamente de `public/`.

## Backend

`apps/nest-app/src/main.ts` cria a aplicação, ativa o `ValidationPipe` global e monta Swagger em `/api/docs`. `AppModule` importa `ConfigModule`, `UsersModule` e `AuthModule` (além do módulo de observabilidade já presente no starter).

```mermaid
flowchart LR
  Client[Cliente HTTP] --> UsersController[UsersController]
  Client --> AuthController[AuthController]
  UsersController --> UsersService[UsersService: array em memória]
  AuthController --> AuthService[AuthService]
  AuthService --> UsersService
  AuthService --> JwtService[JwtService]
  Client -->|Bearer JWT| JwtAuthGuard[JwtAuthGuard]
  JwtAuthGuard --> JwtStrategy[JwtStrategy / Passport]
  JwtStrategy --> UsersController
```

As rotas são `POST /users` (cadastro), `POST /auth/login` (token) e `GET /users/me` (rota protegida). A estratégia valida o Bearer JWT e coloca `{ userId, email }` em `request.user`; `@CurrentUser()` extrai essa informação para o controller. `UsersService` é a única fonte de usuários e guarda registros apenas durante a vida do processo.

## Estado da comunicação entre apps

O frontend e o backend ainda não estão conectados. Os formulários previnem o envio padrão no `App.tsx`; não há chamadas `fetch`/Axios, armazenamento de token ou tratamento de sessão. Os links `/auth/github` e `/auth/google` são apenas links de interface; não há endpoints OAuth. A API está disponível separadamente na porta 3000 por padrão, e o Vite usa a porta 5173 por padrão. Também não há configuração CORS explícita no bootstrap atual.
