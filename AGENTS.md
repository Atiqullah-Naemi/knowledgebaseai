# Repository guidance

## Commands and checks

- Use pnpm (`pnpm-lock.yaml`); this is a single package despite `pnpm-workspace.yaml`.
- Run `pnpm dev`, `pnpm build`, and `pnpm start` from the root; `start` requires a completed build.
- Checks: `pnpm lint` and `pnpm typecheck`. Focused lint: `pnpm exec eslint path/to/file.tsx`. No test runner or test script is configured.
- `pnpm format` rewrites every TS/TSX file, including generated declarations. Prefer `pnpm exec prettier --write path/to/file.tsx` for focused changes. Prettier sorts Tailwind classes, including `cn`/`cva` calls, using `app/globals.css`.

## App and UI boundaries

- Routes live in root `app/`; `src/` currently holds only Prisma files. The `@/*` alias resolves from the repository root, so the database module is `@/src/prisma/db`.
- `app/page.tsx` is still the starter page; the database models are not yet wired into routes.
- shadcn uses the `base-nova` preset and Base UI primitives. Check local component props before applying Radix-based examples. UI configuration is in `components.json`; Tailwind v4 tokens and theme configuration live in `app/globals.css`.

## Prisma 8 RC workflow

- This uses `@prisma/orm-postgres`, not the conventional `@prisma/client` API. `src/prisma/db.ts` constructs the runtime from the compiled contract; see `prisma-8.md` for query examples.
- Edit `src/prisma/contract.prisma`, then run `pnpm contract:emit` before typechecking/building dependent code. Keep generated `contract.json` and `contract.d.ts` together with contract changes; do not hand-edit them.
- Generation is explicit: neither the build script nor `next.config.ts` configures automatic contract emission, despite the plugin discussion in `prisma-8.md`.
- Copy `.env.example` to `.env` and set `DATABASE_URL` for database work. Both Prisma configuration and runtime use `dotenv/config`; do not rely on Next.js-only `.env.local` loading for CLI commands.
- The database requires PostgreSQL 15+; the contract uses pgvector with 1536-dimensional embeddings, registered through `prisma.config.ts`.

## UI components and styling

- Always use shadcn UI for controls and interactive primitives. Check components/ui/ first. If a required primitive is missing, add it from the shadcn registry using the repository's configured preset.
- Build screens, forms, and feature components by composing those primitives. Do not hand-roll a button, input, dialog, select, or other UI control. Preserve each primitive's accessibility behavior.
- Use existing shadcn variants, theme tokens, and Tailwind utilities for layout and spacing. Do not add CSS files, CSS modules, inline styles, or component-specific rules in app/globals.css.
- Every React component must be 100 lines or fewer. Count physical lines from the declaration through its closing line, including JSX, comments, and blank lines inside the declaration. Apply the same limit to pages, layouts, shared components, and shadcn components.
- Check new or changed components after formatting, including newly installed primitives. If a component exceeds 100 lines, split it at a meaningful UI boundary or extract non-rendering logic into a typed hook or helper. Preserve public props, keyboard behavior, and readability when splitting a primitive. Never compress JSX to meet the limit.

## API routes and end-to-end types

- Implement every API endpoint in Elysia.js. All HTTP verbs, validation, authentication checks, status codes, and response handling belong in Elysia or its plugins. Do not implement endpoints in Next.js Route Handlers, pages/api, or Server Actions.
- Serve Elysia through its own server entry point in this single package. Configure the web app to reach its API origin. Do not add an app/api catch-all adapter. Keep database access and server credentials on the server.
- Chain route registration in each Elysia module and compose the modules into the final app. Export type App = typeof app from that fully composed instance so Eden can infer every route.
- In lib/api/client.ts, use a type-only import of App and create the client with treaty<App>(apiOrigin) from @elysiajs/eden. Use this client for application API calls, including form submissions and mutations.
- Define request and response schemas with their Elysia routes. Let Eden infer params, query, body, success, and error types. Handle typed errors before consuming success data. Do not duplicate API interfaces, bypass Eden with raw fetch calls, or cast responses to force a match.
- For API changes, run pnpm typecheck with the Elysia routes and their Eden callers included in the check.

## TypeScript

- Never use any in TypeScript or TSX, including explicit annotations, assertions, generic arguments, or implicit parameters. Prefer inferred types, concrete domain types, and constrained generics. Use unknown for untrusted input and narrow it before access.

## PDF writing

- Use natural wording in PDFs, including resumes and cover letters. Avoid em dashes, en dashes, and hyphenated wording in prose. Write “full stack” instead of “full-stack”.

## Strict code-only implementation policy

- Only write, modify, or delete code required to fulfil the user's request.
- Stop immediately after completing the requested implementation.
- Do not automatically start development servers.
- Do not run production builds.
- Do not run tests or test suites.
- Do not run linting or formatting commands.
- Do not run TypeScript type checking.
- Do not install, update, or remove dependencies without explicit permission.
- Do not execute verification or validation commands.
- Do not perform unrelated refactoring or optimisation.
- Review the implementation through static code inspection only.

The following commands must NEVER be executed unless explicitly
requested by the user:

- npm run dev
- npm run build
- npm run test
- npm run lint
- pnpm dev
- pnpm build
- pnpm test
- pnpm lint
- pnpm typecheck
- pnpm format
- npx tsc
- Any equivalent commands using npm, pnpm, yarn, or bun.

After implementing the requested changes, provide a concise summary
of the modified files and stop.

This policy takes precedence over all other repository instructions
regarding testing, building, formatting, and verification.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
