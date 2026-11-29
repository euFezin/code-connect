# Code Connect

Este repositório acompanha um projeto do curso **Engenharia de Software na Era da IA**, oferecido pela Alura. A proposta é construir uma aplicação web e estudar organização, implementação e evolução de software com apoio de IA.

O projeto está sendo implementado por mim, Codex, como assistente de programação, e revisado por você. A IA ajuda a explorar o código, implementar mudanças e manter documentação; decisões e resultados passam pela revisão humana.

## O que está sendo construído

- **Frontend (`apps/vite-app`)**: React, TypeScript, Vite e Tailwind. Tem login/cadastro, acesso público direto ao feed, busca no servidor com filtros de tags padronizadas, detalhe, publicação com prévia de imagem, perfil e página pública “Sobre nós”, com Atomic Design.
- **Backend (`apps/nest-app`)**: NestJS com cadastro/login JWT, guards, Swagger e API de posts, curtidas, comentários e publicações do usuário.
- **Dados**: usuários, posts, comentários e curtidas ficam em memória. Não há banco de dados, ORM ou migrations; os dados de demonstração são carregados pela API ao iniciar.

## Começar

Requer Node.js e pnpm. Na raiz:

```bash
pnpm install
pnpm dev
```

Esse comando inicia API e frontend em paralelo. Frontend: `http://localhost:5173` (ou `5174` se a primeira porta estiver ocupada); API: `http://localhost:3000`; Swagger: `http://localhost:3000/api/docs`. O seed de posts mockados é carregado automaticamente quando a API inicia. Como o armazenamento é em memória, cadastros e interações são perdidos ao reiniciar a API.

`apps/vite-app/.env.example` define `VITE_API_URL`. Se necessário, copie `apps/nest-app/.env.example` para `apps/nest-app/.env` para configurar `JWT_SECRET`; em produção o segredo JWT é obrigatório.

## Documentação técnica

- [Arquitetura](./ARCHITECTURE.md) — módulos e comunicação atual.
- [Implementação](./IMPLEMENTATION.md) — funcionalidades, dependências e comandos.
- [Aprendizado](./LEARNING.md) — explicações didáticas de conceitos aplicados no código.
- [Guia de contribuição](./AGENTS.md) — estrutura e padrões de desenvolvimento.
- [Análise de “Failed to fetch”](./ANALISE_FAILED_TO_FETCH.md) — causa observada e configuração para desenvolvimento local.

Atualize esses documentos quando novas funcionalidades forem implementadas. OAuth social, recuperação de senha e persistência após reiniciar a API ainda não fazem parte do projeto.
