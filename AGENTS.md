# Repository Guidelines

## Project Structure & Module Organization

This pnpm workspace has two apps under `apps/`. `apps/vite-app/` is the React + TypeScript frontend; its entry point is `src/main.tsx` and static files are in `public/`. Organize UI in `src/components/` by Atomic Design level: `atoms/`, `molecules/`, `organisms/`, `templates/`, and `pages/`. Keep component tests close to implementation. `apps/nest-app/` is the NestJS API; source and unit tests are in `src/`, with end-to-end tests in `test/`. Keep dependencies app-local and shared configuration at the root.

## Build, Test, and Development Commands

Run `pnpm install` at the root after cloning or changing dependencies. `pnpm dev` launches both apps without external services. Separate shortcuts: `pnpm dev:vite`, `pnpm dev:nest`, `pnpm build:vite`, and `pnpm build:nest`. Run API tests with `pnpm --filter nest-app test` and `pnpm --filter nest-app test:e2e`. Lint with `pnpm --filter <app> lint`.

## Frontend Standards

Use Tailwind CSS for styling, preferring utility classes to one-off CSS rules. Build reusable atoms into focused molecules, organisms, templates, and pages. Every React component must have a test for its essential use, covering the primary render and important interaction or state. Name component tests `ComponentName.test.tsx`. Tailwind, Vitest, Testing Library, and jest-axe are configured in the Vite app.

## Backend REST Standards

Use plural resource nouns in routes (for example, `/users`), not action names. Follow HTTP method semantics: `GET` reads, `POST` creates, `PUT` replaces, `PATCH` partially updates, and `DELETE` removes. Keep safe methods safe and idempotent operations idempotent. Return appropriate status codes and consistent JSON. Validate input at the boundary, use a consistent error format, paginate/filter collections, keep requests stateless, and avoid exposing internal errors.

## Coding & Testing Conventions

Follow each app's TypeScript configuration, use two-space indentation, semicolons, and descriptive names. React components use PascalCase; Nest files use dotted names such as `users.controller.ts`. NestJS uses Vitest: unit tests are `*.spec.ts`; end-to-end tests are `*.e2e-spec.ts`. Run relevant tests and lint before submitting; format Nest code with `pnpm --filter nest-app format`.

## Commits & Pull Requests

Use Conventional Commits in both apps: `type(scope): summary`, with scopes such as `vite-app`, `nest-app`, or `workspace` (example: `feat(nest-app): add user listing`). Pull requests should explain the change, list validation commands/results, link related issues, and include screenshots for visible frontend changes.

## Security & Configuration

Keep credentials in ignored `.env` files; never commit secrets. Add required variable names and safe placeholders to `.env.example` when needed.
