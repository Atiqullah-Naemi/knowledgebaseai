# Next.js template

## Authentication

Authentication uses Neon managed Better Auth through `@neon/auth`, with local
shadcn/Base UI forms. Neon owns the auth database schema; no Better Auth Prisma
adapter or auth migrations are needed.

### Local setup

1. Copy `.env.example` to `.env` and set your database URL for database features.
2. Set `NEON_AUTH_BASE_URL` to the branch's Auth URL, or pull only auth variables
   with `neon env pull --service auth --file .env` in the linked project.
3. Generate `NEON_AUTH_COOKIE_SECRET` with `openssl rand -base64 32`.
4. Run `pnpm dev` and open `/auth/sign-up` or `/auth/sign-in`.

Routes:
- `/`: public welcome page.
- `/auth/sign-in`, `/auth/sign-up`: email/password and Google login.
- `/auth/forgot-password`, `/auth/reset-password`: password recovery.
- `/account`: server-protected account information and sign-out.
- `/dashboard`: server-protected workspace and default destination after sign-in.
- `/api/auth/*`: the SDK's same-origin auth proxy.

`proxy.ts` protects app routes, with the SDK's built-in public auth routes.
Check `auth.getSession()` again in any new protected server action or route handler,
and authorize access to individual resources before using the database.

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

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```
