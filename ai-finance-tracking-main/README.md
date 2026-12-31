# Finan Smart — AI Finance Tracker

This folder contains the Next.js application for the Finan Smart personal finance tracker.

## Features

- Clerk authentication.
- Budget, expense, and income tracking screens.
- PostgreSQL persistence through Neon and Drizzle ORM.
- Dashboard summaries and charts.
- Optional AI-generated budgeting guidance through a server-side OpenAI endpoint.

## Stack

Next.js 14, React 18, JavaScript, Clerk, Neon PostgreSQL, Drizzle ORM, Tailwind CSS, Radix UI, and OpenAI.

## Setup

Run these commands from this directory:

```bash
npm install
cp .env.example .env
npm run dev
```

Configure your own credentials in `.env`:

- `DATABASE_URL`
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `OPENAI_API_KEY` (optional; used only by the server-side advice route)

Open [http://localhost:3000](http://localhost:3000).

## Security note

Do not commit real credentials. Rotate the previously exposed PostgreSQL password before using the project. Database access is currently imported by some client-side dashboard modules; move those operations behind authenticated server actions or API routes and enforce per-user access checks before using real financial data.

## Limitations

This is a learning project. AI output is general information and is not professional financial advice.
