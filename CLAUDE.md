# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Any21 is an AI Agent Observability & Cost Intelligence SaaS platform. It provides real-time execution tracing, cost monitoring, budget alerts, and circuit breakers for AI agent deployments.

## Tech Stack

- **Framework**: Next.js 16 (App Router) with TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Database**: Prisma 7 ORM with better-sqlite3 adapter (MVP), designed for PostgreSQL migration
- **Charts**: Recharts
- **Icons**: Lucide React

## Commands

```bash
npm run dev          # Start dev server (port 3000)
npm run build        # Production build with type checking
npm run lint         # ESLint
npx prisma generate  # Regenerate Prisma client after schema changes
npx prisma db push   # Apply schema changes to database
```

## Architecture

- **Landing page** (`src/app/page.tsx`): Server component, dark theme with gradient accents
- **Dashboard** (`src/app/dashboard/`): Client-side layout with collapsible sidebar, 4 main sections (Overview, Runs, Analytics, Settings)
- **Trace viewer** (`src/app/dashboard/runs/[id]/page.tsx`): Key differentiating feature — timeline visualization of agent execution with LLM calls and tool usage
- **API** (`src/app/api/v1/`): REST endpoints for runs, events, and analytics
- **Prisma** (`src/lib/prisma.ts`): Uses `@prisma/adapter-better-sqlite3` driver adapter (Prisma v7 requirement)

## Key Conventions

- Dashboard pages use mock data from `src/lib/mock-data.ts` (not yet connected to API)
- Prisma client import: `from '.prisma/client'` (not `@prisma/client` — Prisma v7 with driver adapters)
- shadcn/ui components are in `src/components/ui/` — these use `@base-ui/react` primitives, NOT Radix
- Utility functions (formatCost, formatTokens, formatDuration) are in `src/lib/utils.ts`
- API routes use Next.js App Router conventions (NextRequest/NextResponse)
