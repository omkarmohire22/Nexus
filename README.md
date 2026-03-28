# 🚀 Nexus — Intelligent Event Aggregator & Career Booster

> **One Platform. Infinite Opportunities.**
> Nexus solves the real-time problem of students being overwhelmed and confused about hackathons, fests, internships, competitions, and more — by aggregating everything into a single intelligent feed, powered by AI.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 📋 Table of Contents

- [Problem Statement](#-problem-statement)
- [Solution & Key Features](#-solution--key-features)
- [Tech Stack](#-tech-stack)
- [Architecture Overview](#-architecture-overview)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [Future Scope](#-future-scope)
- [License](#-license)

---

## 🎯 Problem Statement

College students today face a **fragmented opportunity landscape**:

- Hackathons are posted on Devfolio, Unstop, and random WhatsApp groups.
- Internships surface on LinkedIn, company portals, and college notice boards.
- Workshop and fest announcements are scattered across Instagram stories and emails.

**Result:** Students miss deadlines, can't find teammates, and struggle to build their personal brand from achievements.

---

## ✨ Solution & Key Features

### 1. 🔍 Smart Event Aggregation
Automated scrapers (via Node.js schedulers) aggregate events from multiple sources (Devfolio, Unstop, LinkedIn) into a **de-duplicated, categorized feed** — hackathons, internships, workshops, fests, and competitions.

### 2. 🤖 AI-Powered LinkedIn Post Generator
After attending/winning an event, students can generate a **professional LinkedIn post** in one click. Choose from 3 tones:
- **Professional & Grateful**
- **Enthusiastic & Hype**
- **Humble & Reflective**

Uses prompt engineering principles ready for integration with Google Gemini or OpenAI.

### 3. 🤝 Squad Up — Team Finder
A unique feature to discover **hackathon teammates** based on complementary skills. Frontend dev looking for a backend partner? Filter by skill, role, and match score.

### 4. 📊 Student Dashboard
Track applied events, wins, and career growth with an analytics-style dashboard. View recent activity, manage profile, and connected accounts.

### 5. 🛡️ Admin Control Panel
System administration dashboard with:
- Manual scraper triggers with real-time terminal logs
- Active scraper monitoring
- Database health and event statistics

### 6. 🌙 Dark/Light Mode
Fully responsive design with system-aware theme switching.

---

## 🛠 Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | Next.js 16 (App Router) | React Server Components, Server Actions, Streaming |
| **Language** | TypeScript | Type safety across full stack |
| **Styling** | Tailwind CSS 4 + Shadcn/UI | Accessible design system with premium look |
| **Animations** | Framer Motion | Smooth micro-animations (post generator) |
| **Database** | PostgreSQL | Robust relational data with array support |
| **ORM** | Prisma 7 | Type-safe queries, auto-migrations |
| **Scheduling** | node-schedule | Background job execution (scraping engine) |
| **Scraping** | Axios + Cheerio | Lightweight HTML parsing (event sources) |
| **Auth** | Auth.js v5 *(ready)* | OAuth for Google, GitHub, LinkedIn |
| **AI** | Prompt Engineering *(Gemini-ready)* | LinkedIn content generation |
| **Theming** | next-themes | System-aware dark/light mode |

---

## 🏗 Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                │
│  ┌───────────┐  ┌──────────┐  ┌──────────────────┐  │
│  │ Landing   │  │ Events   │  │ Dashboard        │  │
│  │ Page      │  │ Explorer │  │ (LinkedIn Gen,   │  │
│  │           │  │          │  │  Profile, Stats) │  │
│  └───────────┘  └──────────┘  └──────────────────┘  │
│  ┌───────────┐  ┌──────────┐                        │
│  │ Team      │  │ Admin    │   React Server         │
│  │ Finder    │  │ Panel    │   Components + Client  │
│  └───────────┘  └──────────┘                        │
├─────────────────────────────────────────────────────┤
│                  SERVER LAYER                        │
│  ┌──────────────┐  ┌─────────────────────────────┐  │
│  │ API Routes   │  │ Server Actions               │  │
│  │ /api/events  │  │ generateLinkedInPost()       │  │
│  │ /api/generate│  │                              │  │
│  └──────────────┘  └─────────────────────────────┘  │
├─────────────────────────────────────────────────────┤
│                  DATA LAYER                          │
│  ┌──────────────┐  ┌─────────────┐  ┌───────────┐  │
│  │ Prisma ORM   │  │ Scheduler   │  │ Scrapers  │  │
│  │ (PostgreSQL) │  │ (node-cron) │  │ (Cheerio) │  │
│  └──────────────┘  └─────────────┘  └───────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## 📂 Project Structure

```
nexus/
├── components.json
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── PROJECT_PLAN.md
├── README.md
├── SYSTEM_WORKFLOW.md
├── tsconfig.json
├── WALKTHROUGH.md
├── prisma/
│   └── schema.prisma
├── public/
├── src/
│   ├── middleware.ts
│   ├── app/
│   │   ├── actions.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── admin/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   └── [...nextauth]/
│   │   │   │       └── route.ts
│   │   │   ├── events/
│   │   │   │   └── route.ts
│   │   │   └── generate/
│   │   │       └── route.ts
│   │   ├── college/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── events/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── team-finder/
│   │       └── page.tsx
│   ├── components/
│   │   ├── layout-switch.tsx
│   │   ├── mode-toggle.tsx
│   │   ├── providers.tsx
│   │   ├── theme-provider.tsx
│   │   ├── dashboard/
│   │   │   ├── career-score.tsx
│   │   │   ├── notification-item.tsx
│   │   │   ├── post-generator.tsx
│   │   │   ├── profile.tsx
│   │   │   ├── section-header.tsx
│   │   │   ├── stats-grid.tsx
│   │   │   └── calendar/
│   │   │       └── opportunity-calendar.tsx
│   │   ├── events/
│   │   │   ├── event-card.tsx
│   │   │   └── skill-gap-analyzer.tsx
│   │   ├── layout/
│   │   │   ├── footer.tsx
│   │   │   ├── header.tsx
│   │   │   ├── portal-sidebar.tsx
│   │   │   └── portal-switcher.tsx
│   │   └── ui/
│   │       ├── alert.tsx
│   │       ├── avatar.tsx
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── calendar.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── dropdown-menu.tsx
│   │       ├── event-card.tsx
│   │       ├── hover-card.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── popover.tsx
│   │       ├── progress.tsx
│   │       ├── scroll-area.tsx
│   │       ├── select.tsx
│   │       ├── separator.tsx
│   │       ├── sheet.tsx
│   │       ├── tabs.tsx
│   │       ├── textarea.tsx
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── data.ts
│   │   ├── db.ts
│   │   ├── scheduler.ts
│   │   ├── utils.ts
│   └── types/
│       └── next-auth.d.ts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+ (or use [Neon.tech](https://neon.tech) / [Supabase](https://supabase.com) for free cloud DB)
- npm / yarn / pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/nexus.git
cd nexus

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Update DATABASE_URL with your PostgreSQL connection string

# 4. Initialize the database
npx prisma generate
npx prisma db push

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 💻 Usage

1. **Sign Up/Login**: Use OAuth to authenticate with Google, GitHub, or LinkedIn.
2. **Explore Events**: Browse the aggregated feed of hackathons, internships, and workshops.
3. **Find Teammates**: Use the Team Finder to connect with potential hackathon partners.
4. **Generate Posts**: After participating in an event, create AI-powered LinkedIn posts.
5. **Track Progress**: Monitor your career growth on the dashboard.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/events` | Fetch all aggregated events |
| `POST` | `/api/generate` | Generate LinkedIn post (AI) |

### Example: Generate LinkedIn Post
```json
POST /api/generate
{
  "eventType": "hackathon-win",
  "tone": "professional",
  "takeaways": "Learned about Next.js RSC and Prisma"
}
```

---

## 🗄️ Database Schema (Prisma)

| Model | Description |
|-------|-------------|
| `User` | Student profile with skills array, OAuth connections |
| `Event` | Aggregated events with category, tags, source tracking |
| `Registration` | Many-to-many relation between User and Event |
| `Post` | AI-generated LinkedIn posts linked to users |

### Key Enums
- **Category:** `HACKATHON` | `INTERNSHIP` | `WORKSHOP` | `FEST` | `COMPETITION`
- **RegistrationStatus:** `INTERESTED` | `REGISTERED` | `ATTENDED` | `WON` | `PARTICIPATED`


## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature`.
3. Commit your changes: `git commit -m 'Add some feature'`.
4. Push to the branch: `git push origin feature/your-feature`.
5. Open a pull request.

For major changes, please open an issue first to discuss what you would like to change.

---

## 🔮 Future Scope

- [ ] **Real AI Integration** — Connect Google Gemini API for dynamic post generation
- [ ] **OAuth Authentication** — Google, GitHub, LinkedIn login via Auth.js v5
- [ ] **Real-time Scraping** — Deploy Puppeteer workers for Devfolio, Unstop
- [ ] **Push Notifications** — Deadline reminders via Web Push API
- [ ] **pgvector Search** — Semantic event matching based on student skills
- [ ] **Mobile App** — React Native version with shared API
- [ ] **Referral System** — Students can refer events and earn badges

---

## 🎓 Built For

This project is designed as a **comprehensive MCA placement project** demonstrating:

1. **Full-Stack Proficiency** — Next.js App Router, Server Components, Server Actions
2. **Database Design** — Relational modeling with Prisma + PostgreSQL
3. **System Design** — Event-driven architecture, background scheduling
4. **AI Integration** — Prompt engineering, API design for AI services
5. **Modern UI/UX** — Glassmorphism, dark mode, micro-animations
6. **Software Engineering** — TypeScript, linting, modular design patterns

<p align="center">
  Built with ❤️ using Next.js, Prisma, and PostgreSQL
</p>

### Example: Generate LinkedIn Post
```json
POST /api/generate
{
  "eventType": "hackathon-win",
  "tone": "professional",
  "takeaways": "Learned about Next.js RSC and Prisma"
}
```

---

## 🗄️ Database Schema (Prisma)

| Model | Description |
|-------|-------------|
| `User` | Student profile with skills array, OAuth connections |
| `Event` | Aggregated events with category, tags, source tracking |
| `Registration` | Many-to-many relation between User and Event |
| `Post` | AI-generated LinkedIn posts linked to users |

### Key Enums
- **Category:** `HACKATHON` | `INTERNSHIP` | `WORKSHOP` | `FEST` | `COMPETITION`
- **RegistrationStatus:** `INTERESTED` | `REGISTERED` | `ATTENDED` | `WON` | `PARTICIPATED`

---

## 🔮 Future Scope

- [ ] **Real AI Integration** — Connect Google Gemini API for dynamic post generation
- [ ] **OAuth Authentication** — Google, GitHub, LinkedIn login via Auth.js v5
- [ ] **Real-time Scraping** — Deploy Puppeteer workers for Devfolio, Unstop
- [ ] **Push Notifications** — Deadline reminders via Web Push API
- [ ] **pgvector Search** — Semantic event matching based on student skills
- [ ] **Mobile App** — React Native version with shared API
- [ ] **Referral System** — Students can refer events and earn badges

---

## 🎓 Built For

This project is designed as a **comprehensive MCA placement project** demonstrating:

1. **Full-Stack Proficiency** — Next.js App Router, Server Components, Server Actions
2. **Database Design** — Relational modeling with Prisma + PostgreSQL
3. **System Design** — Event-driven architecture, background scheduling
4. **AI Integration** — Prompt engineering, API design for AI services
5. **Modern UI/UX** — Glassmorphism, dark mode, micro-animations
6. **Software Engineering** — TypeScript, linting, modular design patterns



<p align="center">
  Built with ❤️ using Next.js, Prisma, and PostgreSQL
</p>
