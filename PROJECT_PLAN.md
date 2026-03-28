# Nexus: Intelligent Event Aggregator & Career Booster

## 🚀 Project Vision
To solve the fragmentation of student opportunities by aggregating all hackathons, fests, and internships into a single, intelligent platform. Beyond just listing events, Nexus actively helps students build their personal brand by automating the creation of professional LinkedIn content for their achievements.

## 🛠 Enhanced Tech Stack (Industry Standard 2026)

### Frontend (Client-Side)
- **Framework:** Next.js 15 (App Router) - Utilizing React Server Components (RSC) for performance.
- **Language:** TypeScript - For type safety and maintainability.
- **Styling:** Tailwind CSS + **Shadcn/UI** - For accessible, premium, and consistent design.
- **Animations:** Framer Motion - To create that "wow" factor with glassmorphism and smooth transitions.
- **State Management:** Zustand or React Query (TanStack Query) for server state.

### Backend (Server-Side)
- **Runtime:** Node.js (via Next.js Server Actions & API Routes).
- **Database:** PostgreSQL - Robust relational database.
- **ORM:** Prisma - Type-safe database access.
- **Scheduling/Background Jobs:** **Inngest** or **Trigger.dev**.
  - *Why?* Replacing simple `node-cron` with Inngest demonstrates knowledge of **Event-Driven Architecture** and Serverless Workflows (highly valued in industry).
- **Authentication:** Auth.js (NextAuth) v5 - OAuth (Google, GitHub, LinkedIn).

### AI & Data Engine
- **AI Integration:** Vercel AI SDK + Google Gemini / OpenAI.
- **Scraper/Aggregator:** Puppeteer/Playwright (headless browsing) runs on scheduled jobs to fetch events from varied sources.
- **Recommendation Engine:** pgvector (PostgreSQL vector search) to match students with events based on skills.

## ✨ Key Features for MCA Standout

1.  **AI-Powered LinkedIn Forge:**
    -   **Context:** Students struggle to write professional posts.
    -   **Feature:** One-click generation of viral-worthy LinkedIn posts based on the event details and the student's specific achievement (e.g., "Winner", "Participant", "Mentor").
    -   **Innovation:** Image generation for the post banner using AI.

2.  **Smart Aggregation & Deduplication:**
    -   Automated scrapers that run nightly.
    -   Intelligent merging of duplicate events using fuzzy matching.

3.  **Personalized "Opportunity Feed":**
    -   Instead of a generic list, a "For You" feed based on the user's tech stack (e.g., "Show me Hackathons involving Next.js").

4.  **Team Finder / Squad Up:**
    -   Tinder-like interface to find teammates for hackathons based on complementary skills (Frontend dev seeks Backend dev).

5.  **Analytics Dashboard:**
    -   "Career Health" score based on participation.
    -   Timeline of events attending.

## 🏗 Architecture Roadmap

### Phase 1: Foundation (Days 1-2)
- [ ] Initialize Next.js 15 + TypeScript + Tailwind.
- [ ] Setup Shadcn/UI and dark/glassmorphism theme.
- [ ] Configure PostgreSQL + Prisma schema.

### Phase 2: Core Data & Auth (Days 3-4)
- [ ] Implement Auth.js (Google/LinkedIn Login).
- [ ] Build the "Event" model and manual posting interface.
- [ ] Create the public "Explore" page with filtering.

### Phase 3: The "Aggregator" Engine (Days 5-7)
- [ ] Setup Inngest/Cron for background jobs.
- [ ] Write a sample scraper (e.g., for Devfolio/Unstop) to populate DB.

### Phase 4: AI & LinkedIn Generator (Days 8-10)
- [ ] Integrate Gemini API.
- [ ] Build the "Generate Post" modal.
- [ ] Prompt engineering for different post tones (Professional, Humble-brag, Enthusiastic).

### Phase 5: Polish & Deployment (Days 11-12)
- [ ] SEO Optimization (OpenGraph images, Metadata).
- [ ] Deployment to Vercel.
- [ ] Final UI "Wow" pass (micro-interactions).

---
*Ready to start? Let's initialize the codebase.*
