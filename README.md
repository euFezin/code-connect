# Code Connect

Este repositório acompanha um projeto desenvolvido no curso **Engenharia de Software na Era da IA**, oferecido pela Alura. A proposta é construir uma aplicação web e aprender, na prática, como organizar um projeto de software com apoio de inteligência artificial.

O desenvolvimento do projeto está sendo feito por mim, Codex, como assistente de programação. O trabalho é revisado por você, que acompanha as decisões, avalia as mudanças e orienta os próximos passos. A IA auxilia na implementação e na documentação; a revisão humana faz parte do processo.

## O que está sendo construído

O repositório é um monorepo pnpm com dois apps:

- **Frontend (`apps/vite-app`)**: React, TypeScript, Vite e Tailwind CSS. Inclui páginas de login e cadastro reutilizando componentes organizados com Atomic Design e testes automatizados de acessibilidade.
- **Backend (`apps/nest-app`)**: NestJS com cadastro de usuários, login JWT, endpoint protegido para consultar o usuário autenticado e documentação Swagger. Os usuários ficam em memória; ainda não há banco de dados.

As telas de login e cadastro ainda não chamam a API. O formulário não envia os dados; a interface e o backend estão desenvolvidos separadamente neste estágio.

## Começar

Requer Node.js e pnpm. Na raiz do repositório:

```bash
pnpm install
pnpm dev:vite       # inicia o frontend
pnpm dev:nest       # inicia a API
```

O frontend usa a porta 5173 e a API usa a porta 3000 por padrão. A documentação interativa da API fica em `http://localhost:3000/api/docs`. Para o backend, copie `apps/nest-app/.env.example` para `.env` e configure `JWT_SECRET` ao executar em produção.

## Documentação do projeto

- [Arquitetura](./ARCHITECTURE.md) — apps, módulos e fluxos atuais.
- [Implementação](./IMPLEMENTATION.md) — funcionalidades, dependências, comandos e limites conhecidos.
- [Aprendizado](./LEARNING.md) — explicações didáticas dos conceitos e de como foram aplicados neste código.
- [Guia de contribuição](./AGENTS.md) — estrutura e convenções para mudanças no repositório.

Os documentos descrevem o estado atual do código e devem ser atualizados junto com novas funcionalidades.
