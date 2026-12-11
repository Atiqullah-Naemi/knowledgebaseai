# KnowledgeAI

A personal knowledge workspace for turning documents into conversations. Upload
readable PDF, TXT, and Markdown files, ask questions in plain language, and explore
answers with source references.

## Experience

- `/` is a responsive landing page with an introduction, a three-step workflow,
  and links to account creation and chat.
- `/chat` lets signed-in users ask questions about their knowledge base, inspect
  source excerpts, and explore follow-up questions.
- `/knowledge-base` provides document management.
- Chat searches supported document content and sends relevant excerpts to OpenAI.
  The current conversation is saved in your browser; **New chat** clears it.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn/Base UI, Elysia APIs
with an Eden client, Neon Auth, Neon Object Storage, OpenAI, and Prisma 8 RC
with PostgreSQL.

## Authentication

Authentication uses Neon managed Better Auth through `@neon/auth`, with local
shadcn/Base UI forms. Neon owns the auth database schema; no Better Auth Prisma
adapter or auth migrations are needed.

### Local setup

1. Install dependencies with `pnpm install`. Copy `.env.example` to `.env` and set
   `DATABASE_URL` for PostgreSQL 15+ with pgvector.
2. Set `NEON_AUTH_BASE_URL` to the branch's Auth URL, or pull only auth variables
   with `neon env pull --service auth --file .env` in the linked project.
3. Generate `NEON_AUTH_COOKIE_SECRET` with `openssl rand -base64 32`.
4. Configure the storage variables from `.env.example`: `AWS_ACCESS_KEY_ID`,
   `AWS_SECRET_ACCESS_KEY`, `AWS_ENDPOINT_URL_S3`, `AWS_REGION`, and
   `NEON_STORAGE_BUCKET` for your Neon Object Storage bucket.
5. Add `OPENAI_API_KEY` to `.env` to enable chat answers. This variable is not
   currently included in `.env.example`.
6. Set `NEXT_PUBLIC_API_ORIGIN` to your app origin (locally `http://localhost:3000`).
7. Run `pnpm contract:emit` after changing `src/prisma/contract.prisma`.
8. Run `pnpm dev`, open `/`, and create an account to upload documents and chat.

Routes:
- `/`: public landing page (`app/page.tsx`).
- `/auth/sign-in`, `/auth/sign-up`: email/password and Google login.
- `/auth/forgot-password`, `/auth/reset-password`: password recovery.
- `/account`: server-protected account information and sign-out.
- `/dashboard`: server-protected workspace and default destination after sign-in.
- `/chat`: server-protected document chat (`app/chat/page.tsx`); signed-out users
  are redirected to sign-in with `/chat` as the return destination.
- `/knowledge-base`: document library and upload management.
- `/api/auth/*`: the SDK's same-origin auth proxy.

`proxy.ts` protects app routes, with the SDK's built-in public auth routes.
Check the session again in protected server pages and Elysia API endpoints,
and authorize access to individual resources before using the database. Application
API calls use the typed Eden client in `lib/api/client.ts`.

The current Neon branch has email verification disabled and shared Google OAuth
enabled; the UI matches those settings. If verification is enabled later, add an
OTP verification UI before requiring it. Sign-in return URLs are restricted to
same-origin application paths.

For deployment, set both auth environment variables in the hosting provider, use
a fresh cookie secret, and register the deployed origin with
`neon neon-auth domain add https://your-app.example`. Configure your own Google
OAuth credentials and SMTP provider for production email delivery.

### Manual verification

- Create an account, reload `/account`, sign out, and sign back in.
- Confirm a wrong password shows a readable error and signed-out `/account`
  redirects to sign-in.
- Request a password reset using an inbox you control, follow the link, and sign
  in with the new password. Missing or expired links should show an error.
- Complete Google sign-in and confirm the account page opens.

## UI components

The interface uses shadcn's Base UI primitives. Add components with pnpm:

```bash
pnpm dlx shadcn@latest add button
```

This places UI components in `components/ui`.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
