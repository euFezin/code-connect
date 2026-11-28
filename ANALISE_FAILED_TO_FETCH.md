# Registro da falha “Failed to fetch”

## Causa raiz

O backend NestJS passou a depender de PostgreSQL após a implementação do feed. Essa decisão contrariou a instrução anterior do projeto para manter os dados em memória, e foi introduzida sem esclarecer o conflito com o pedido posterior de “modelos e migrations”. Como `TypeOrmModule` era importado pelo módulo raiz, o Nest aguardava uma conexão PostgreSQL antes de escutar na porta `3000`. Sem Docker ou PostgreSQL instalado, a API não iniciava; cadastro, login e feed falhavam na mesma chamada de rede.

O CORS também poderia causar a mesma mensagem se o Vite escolhesse a porta `5174`, pois a configuração original autorizava apenas `5173`. Esse era um fator secundário, não a causa principal observada.

## Correção aplicada

- Removida a conexão com PostgreSQL, TypeORM, driver `pg`, migrations e configuração de Docker.
- Usuários, posts, comentários e curtidas são armazenados apenas em estruturas em memória.
- O backend carrega seis posts mockados ao iniciar e executa a busca no `PostsService`.
- `pnpm dev` inicia API e frontend sem serviço externo.
- O CORS permite por padrão as origens locais nas portas `5173` e `5174`, com configuração explícita por `FRONTEND_ORIGIN`.
- O frontend apresenta orientação sobre backend, `VITE_API_URL` e CORS quando uma chamada de rede falha.

## Limites

Os dados de usuários e interações desaparecem quando a API reinicia; os posts iniciais são carregados novamente. A busca é feita no serviço em memória: remove acentos e ignora caixa, exigindo que todos os termos apareçam em título, conteúdo ou tags. Não há banco, ORM ou migrations neste projeto.

## Verificação

Build, lint e testes da API e frontend devem ser executados após a correção. O teste integrado de cadastro/login não precisa de banco. O feed também pode ser validado direto pela API, sem infraestrutura externa.
