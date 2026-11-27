# Implementação atual

Este documento registra o comportamento encontrado no código. Para uma explicação passo a passo, consulte [LEARNING.md](./LEARNING.md); para módulos e fluxos, consulte [ARCHITECTURE.md](./ARCHITECTURE.md).

## Frontend

- Login em `/` e cadastro em `/cadastro`; `App.tsx` seleciona a página a partir do caminho atual, sem React Router.
- As páginas compartilham `AuthLayout` e `AuthForm`. Campos são configurados por dados (`id`, `label`, `type`, `placeholder`, `autoComplete`), facilitando variações entre formulários.
- Componentes React seguem Atomic Design e usam classes utilitárias Tailwind.
- Assets sociais e banner ficam em `apps/vite-app/public/`. O banner principal foi convertido para `IMG2_Desktop.jpg` (aprox. 32 KB) e sua imagem declara dimensões e prioridade de busca.
- Testes usam Vitest, Testing Library e jest-axe. `pnpm --filter vite-app test:a11y` verifica as telas de login e cadastro com regras WCAG 2.1 A/AA e confere `lang="pt-BR"`.

**Limite atual:** os formulários não enviam dados à API. `App.tsx` chama `preventDefault()`. Os links sociais não implementam OAuth.

## API NestJS

| Método e rota | Resultado atual |
| --- | --- |
| `POST /users` | Valida e cria usuário; responde `201` sem senha ou hash. Email duplicado gera `409`. |
| `POST /auth/login` | Valida email/senha; responde `200` com `accessToken`, `tokenType` e `expiresIn` de 3600 segundos. Credenciais inválidas geram `401`. |
| `GET /users/me` | Exige `Authorization: Bearer <JWT>`; retorna `id`, `name` e `email`. |

`POST /users` e `POST /auth/login` usam DTOs com `class-validator`; `class-transformer` normaliza espaços e email. O `ValidationPipe` global rejeita propriedades desconhecidas. Swagger documenta payloads, respostas e autenticação em `/api/docs`.

`UsersService` usa um array local e `bcryptjs` para guardar hash de senha. Não há banco, ORM, persistência após reinício, recuperação de senha, refresh token ou autenticação social. JWT dura uma hora; o segredo pode vir de `JWT_SECRET`. Há uma chave local de desenvolvimento como fallback e o bootstrap recusa iniciar em produção sem `JWT_SECRET`. `.env.example` mostra as variáveis esperadas.

## Dependências principais do backend

- `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt`: emissão/verificação de JWT e guard baseado na estratégia Passport.
- `@nestjs/swagger`: geração do documento OpenAPI e UI Swagger.
- `class-validator`, `class-transformer`: validação e normalização dos DTOs.
- `@nestjs/config`: leitura da configuração/segredo do ambiente.
- `bcryptjs`: hash e comparação de senhas; `@types/passport-jwt` fornece tipos de desenvolvimento.

## Verificação disponível

- `pnpm --filter nest-app build`: compilação Nest.
- `pnpm --filter nest-app test:e2e`: testes HTTP para cadastro, login, rota protegida, email duplicado e acesso sem token.
- `pnpm --filter vite-app build`: type-check e build do frontend.
- `pnpm --filter vite-app test:a11y`: verificações automatizadas de acessibilidade das duas telas.

Os testes axe rodam em jsdom; essa configuração não mede de forma confiável contraste de cores no navegador real.
