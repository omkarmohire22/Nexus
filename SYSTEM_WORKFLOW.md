# System Workflow Documentation — Nexus

## 1. Data Flow Overview

```
[External Sources]          [Nexus Backend]          [Frontend]
  Devfolio ─────┐
  Unstop  ─────┤       ┌────────────────┐      ┌──────────────┐
  LinkedIn ────┼──────▶│ Scraper Engine │─────▶│ PostgreSQL   │
  Manual  ─────┘       │ (node-schedule)│      │ (via Prisma) │
                       └────────────────┘      └──────┬───────┘
                                                      │
                       ┌────────────────┐              │
                       │  API Routes    │◀─────────────┘
                       │  /api/events   │
                       │  /api/generate │──────▶ AI Response
                       └───────┬────────┘
                               │
                       ┌───────▼────────┐
                       │ React Server   │
                       │ Components     │
                       │ (SSR + RSC)    │
                       └───────┬────────┘
                               │
                       ┌───────▼────────┐
                       │ Client         │
                       │ Components     │
                       │ (Interactivity)│
                       └────────────────┘
```

## 2. Request Lifecycle

### 2.1 Page Load (Server-Side Rendering)
1. User visits `/events`
2. Next.js App Router resolves route to `src/app/events/page.tsx`
3. This is a **React Server Component** — it runs on the server
4. `getEvents()` is called (currently mock, production uses Prisma)
5. HTML is streamed to the client with data already embedded
6. Hydration occurs for any interactive (client) components

### 2.2 LinkedIn Post Generation (Server Action)
1. User fills the form in `PostGenerator` (Client Component)
2. On submit, `useActionState` calls the `generateLinkedInPost` Server Action
3. Server Action runs on the backend (defined with `'use server'`)
4. It processes the event type and tone
5. Returns generated content string back to client
6. Framer Motion animates the preview card

### 2.3 API Route Access
1. External tool / frontend calls `POST /api/generate`
2. Next.js API Route Handler processes the JSON body
3. Prompt is constructed using `buildPrompt()`
4. AI response is simulated (ready for Gemini API swap)
5. JSON response returned with `{ success, content, prompt }`

## 3. Component Architecture

```
RootLayout (Server)
├── ThemeProvider (Client) — next-themes
├── Header (Server) — Navigation with Link components
├── Main Content (varies per route)
│   ├── page.tsx (Server) — Landing page
│   ├── events/page.tsx (Server) — Events with data fetching
│   ├── dashboard/page.tsx (Server) — Tab layout
│   │   ├── PostGenerator (Client) — useActionState + Framer Motion
│   │   └── Profile (Server) — User details
│   ├── team-finder/page.tsx (Client) — useState for filters
│   └── admin/page.tsx (Client) — useState for logs/scraper
└── Footer (Server)
```

### Server vs Client Component Strategy
| Component | Type | Reason |
|-----------|------|--------|
| Landing Page | Server | Static content, SEO |
| Events Page | Server | Data fetching at load |
| PostGenerator | Client | Form state, animations |
| TeamFinder | Client | Interactive filters |
| Admin Panel | Client | Dynamic logs, buttons |
| Header | Server | Static navigation |
| ModeToggle | Client | Theme switching |

## 4. Database Interaction Flow

```
Application Code
      │
      ▼
  Prisma Client  ←──── src/lib/db.ts (Singleton pattern)
      │
      ▼
  Prisma Query Engine
      │
      ▼
  PostgreSQL Database
      │
      ▼
  Tables: User, Event, Registration, Post
```

### Why Singleton Pattern?
Next.js in development mode hot-reloads on every save. Without the singleton, 
each reload creates a new PrismaClient instance, exhausting database connections.

## 5. Background Job Architecture

```
node-schedule (Cron-like)
      │
      ├── Every 1 min (dev) / Every night (prod)
      │
      ▼
  scrapeEvents()
      │
      ├── Fetch from Devfolio API
      ├── Parse Unstop HTML (Cheerio)
      ├── Check LinkedIn feeds (Axios)
      │
      ▼
  Deduplicate (fuzzy match)
      │
      ▼
  Upsert into PostgreSQL via Prisma
```

## 6. AI Prompt Engineering Pipeline

```
User Input (Event + Tone + Takeaways)
      │
      ▼
  buildPrompt() — Template construction
      │
      ▼
  AI API Call (Gemini / OpenAI)
      │
      ▼
  Response Parsing + Safety Filter
      │
      ▼
  Display in Preview Card
      │
      ▼
  Copy to Clipboard → Paste in LinkedIn
```

### Prompt Template Structure
```
Role: You are a LinkedIn content strategist
Context: Event details + achievement type
Rules: Hook, short paragraphs, hashtags, word limit
Tone modifier: Professional / Enthusiastic / Humble
```

## 7. Deployment Architecture (Production)

```
Vercel (Frontend + API)
  ├── Edge: Static pages (ISR)
  ├── Serverless: API Routes + Server Actions
  └── Cron: Scheduled scraping via Vercel Cron

Neon / Supabase (Database)
  └── PostgreSQL with connection pooling
```
