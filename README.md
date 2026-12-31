# Finan Smart — AI Finance Tracker

A Next.js application for organizing personal budgets, expenses, and income streams, with an AI-generated budgeting summary.

## Current capabilities

- Clerk-based sign-in and sign-up flows.
- Dashboard views for budgets, expenses, and income sources.
- PostgreSQL persistence through Neon and Drizzle ORM.
- Charts and summary cards for financial activity.
- Optional AI-generated budgeting guidance through an OpenAI server endpoint.

## Technology

- Next.js 14, React 18, JavaScript
- Clerk authentication
- Neon Serverless PostgreSQL
- Drizzle ORM and Drizzle Kit
- Tailwind CSS and Radix UI components
- OpenAI API (server-side route)

## Repository layout

The application source is in `ai-finance-tracking-main/`.

## Local setup

Requirements: Node.js 18+ and npm.

```bash
git clone https://github.com/pratyush-1235/AI-FINANCE-TRACKER.git
cd AI-FINANCE-TRACKER/ai-finance-tracking-main
npm install
```

Create a local `.env` file from the template:

```bash
cp .env.example .env
```

Set the following values in `.env`:

- `DATABASE_URL` — your own Neon/PostgreSQL connection string.
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — Clerk publishable key.
- `CLERK_SECRET_KEY` — Clerk secret key.
- `OPENAI_API_KEY` — optional server-side key for the financial-advice endpoint.

Never commit `.env` or paste real credentials into source files. The Drizzle configuration and database client read `DATABASE_URL` from the environment. OpenAI requests are made by the server route at `/api/financial-advice`; the key must not use a `NEXT_PUBLIC_` prefix.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Important security and production notes

- Use your own database and rotate any credential that may have been exposed in earlier commits.
- Some existing dashboard components still import the database client directly from client-side modules. Before production use, move all database reads and writes behind authenticated server actions or API routes and enforce per-user authorization on every query.
- Review Clerk route protection, database ownership constraints, and error handling before deploying with real financial data.
- AI-generated text is general budgeting information, not professional financial advice.

## License

No explicit license file is currently included. All rights remain with the repository owner unless a license is added.
