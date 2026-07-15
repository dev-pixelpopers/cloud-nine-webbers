# Cloud9Webbers

Marketing site for Cloud9Webbers — a software development agency. Built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion. All forms submit through Next.js Server Actions and deliver email notifications via the Resend API.

## Getting started

```sh
# Install dependencies
npm install

# Configure environment (copy env.example.txt to .env.local and fill in values)
# RESEND_API_KEY is required for form email delivery

# Start the dev server (http://localhost:3000)
npm run dev
```

## Scripts

- `npm run dev` — start the Next.js dev server
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — run ESLint
- `npm test` — run the Vitest suite

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes (for forms) | Resend API key used by server actions to send form notification emails |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL used in metadata (defaults to `https://cloud9webbers.com`) |
| `RESEND_FROM_EMAIL` | No | Verified sender address (defaults to Resend's `onboarding@resend.dev` test sender) |

Form submissions (contact section, "Start a Project" popup, career applications with resume attachments, and newsletter signups) are validated with Zod on both client and server, then emailed to the configured inbox.

## Tech stack

- Next.js 15 (App Router, Server Actions)
- TypeScript
- Tailwind CSS + shadcn/ui
- Framer Motion
- react-hook-form + Zod
- Resend (transactional email)
- sonner (toast notifications)
