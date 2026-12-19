# Admin-only Vercel demo

A small Next.js starter with an administrator-only dashboard. Visitors are sent to `/login`; `/dashboard` is protected by middleware that verifies a signed, HTTP-only session cookie.

## 1. Run locally

Requirements: Node.js 18.17+.

```bash
npm install
cp .env.example .env.local
```

Edit `.env.local` and set:

- `ADMIN_EMAIL`: the one permitted administrator email.
- `ADMIN_PASSWORD`: a long, unique password.
- `SESSION_SECRET`: a random secret of at least 32 characters.

Generate a secret, for example:

```bash
openssl rand -base64 48
```

Then run:

```bash
npm run dev
```

Open http://localhost:3000.

## 2. Deploy to Vercel

1. Create a Git repository and push this project to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. In **Project Settings → Environment Variables**, add `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `SESSION_SECRET`.
4. Deploy. Open your Vercel URL; it will redirect to `/login`.

Do not commit `.env.local` or share the administrator password. Use a unique, high-entropy password and a different secret per environment.

## Security notes

- The password is checked on the server; it is not embedded in browser JavaScript.
- The session is a signed JWT stored in an HTTP-only, Secure (in production), SameSite=Lax cookie.
- Middleware verifies the session for all `/dashboard` routes.
- There is no public signup.
- This is a compact demo suitable for a single trusted administrator. For a production multi-admin system, use a managed identity provider (such as Auth.js, Clerk, or Supabase Auth), add rate limiting and audit logging, and protect any future API routes/server actions independently.
