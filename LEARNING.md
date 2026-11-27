# Aprendendo com o Code Connect

Este guia explica decisões que aparecem no código atual. O produto ainda não contém integração com um serviço de IA; a seção final descreve como usar um assistente de código para estudar este repositório sem confundir isso com uma funcionalidade do app.

## Módulos NestJS e injeção de dependências

No Nest, um módulo agrupa controllers (HTTP), providers (regras de negócio) e dependências importadas. `UsersModule` declara `UsersController` e `UsersService`, e exporta o serviço. `AuthModule` importa `UsersModule`, então `AuthService` pode receber `UsersService` pelo construtor:

```ts
constructor(private readonly users: UsersService, private readonly jwt: JwtService) {}
```

O Nest cria e injeta essas instâncias. Isso mantém as rotas HTTP (`auth.controller.ts`, `users.controller.ts`) separadas das operações de usuário e login.

## DTOs, validação e Swagger

DTO é uma classe que define o formato dos dados que entram ou saem da API. `RegisterUserDto` declara `name`, `email` e `password`; decoradores de `class-validator` rejeitam emails inválidos e senhas menores que oito caracteres. `@Transform` normaliza email para minúsculas antes da validação. `ValidationPipe` global aplica essas regras, remove a necessidade de validação manual em cada rota e, com `forbidNonWhitelisted`, rejeita campos que o DTO não conhece.

`@ApiProperty()` descreve os campos para OpenAPI, enquanto `@ApiCreatedResponse()` e `@ApiOkResponse()` descrevem respostas de endpoint. `SwaggerModule` publica o documento e a interface em `/api/docs`. `writeOnly: true` indica que senha é entrada, não campo de resposta.

## Cadastro e armazenamento da senha

`POST /users` chama `UsersService.create()`. O serviço verifica email duplicado, limita a senha a 72 bytes UTF-8 (limite do bcrypt), calcula `hash(password, 12)` e só então guarda o registro no array. A resposta é construída por `toResponse()`, que seleciona somente `id`, `name` e `email`.

Hash é diferente de criptografia reversível: a senha original não pode ser recuperada do valor guardado. No login, `compare()` compara a senha recebida com o hash. O array torna o exemplo fácil de executar sem banco, mas desaparece quando o processo Nest reinicia.

## Login, JWT e Auth Guard

Em `POST /auth/login`, `AuthService` busca o email e compara a senha. Para credenciais válidas, `JwtService` assina um payload contendo `sub` (id do usuário) e `email`; o segredo e o prazo de uma hora são configurados em `AuthModule`. A resposta contém o token e seu tipo:

```json
{ "accessToken": "<jwt>", "tokenType": "Bearer", "expiresIn": 3600 }
```

O cliente enviaria esse token no cabeçalho `Authorization: Bearer <jwt>`. A `JwtStrategy` extrai e verifica assinatura/expiração. `JwtAuthGuard extends AuthGuard('jwt')` aplica essa estratégia à rota `GET /users/me`. Após a validação, Passport anexa o retorno de `validate()` em `request.user`; o decorador `@CurrentUser()` lê esse valor e o controller busca o perfil público pelo id.

## Armazenamento e configuração

`ConfigModule` lê variáveis de ambiente; `JWT_SECRET` sobrescreve o segredo local de desenvolvimento. O bootstrap exige a variável em `NODE_ENV=production`. Para experimentar localmente, copie `apps/nest-app/.env.example` para `.env` e substitua o valor. Não use o fallback de desenvolvimento em ambientes publicados.

Como o array e o segredo de desenvolvimento não são um sistema de identidade completo, esta implementação serve como base didática. Não há recuperação de senha, refresh tokens, limitação de tentativas ou armazenamento persistente.

## Atomic Design no frontend

As páginas definem configuração e composição. `TextField` é um átomo; `CredentialsFields` e `LoginOptions` são moléculas; `AuthForm` é um organismo; `AuthLayout` é um template; `LoginPage` e `RegistrationPage` são páginas. Por exemplo, a página de cadastro passa três campos para o organismo, sem precisar criar outro layout. Isso centraliza aparência e comportamento comum.

`App.tsx` olha `window.location.pathname` para escolher uma página. O submit atual apenas chama `preventDefault()`; nenhuma chamada HTTP liga esses formulários à API ainda. Portanto, os exemplos do fluxo JWT acima descrevem a API existente, não uma integração já feita pelo frontend.

## Testes e colaboração com assistentes de código

O teste e2e em `apps/nest-app/test/auth.e2e-spec.ts` percorre cadastro, login e perfil protegido via HTTP. Na interface, `accessibility.test.tsx` roda axe nas duas páginas. Essa checagem automatizada não substitui teclado, leitor de tela nem avaliação de contraste em navegador real.

Ao estudar ou pedir alterações a uma IA de programação, delimite o pedido pelos arquivos concretos, peça para rastrear a chamada do controller até o service e exija que a resposta diferencie código existente de proposta. Por exemplo: “Explique como `JwtAuthGuard` protege `GET /users/me`, seguindo os imports e métodos reais; depois indique quais arquivos seriam necessários para conectar o formulário ao endpoint, sem alterar o código.” Revise a proposta e execute os testes relevantes antes de considerar uma mudança concluída.
