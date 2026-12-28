# StudySprint frontend

The Next.js app for StudySprint. In Week 2 it is a working skeleton: every screen, layout and route exists and runs on mock data. The Express API replaces the mock data in Week 4.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Stack

- Next.js 16 (App Router) with React 19 and TypeScript
- Tailwind CSS 4
- ESLint

## Routes

| Route | Screen |
| --- | --- |
| `/` | Home: Navbar, Hero, feature Cards and Footer |
| `/about` | About the project |
| `/login`, `/register` | Log in and sign up |
| `/dashboard` | Overview: due this week, today's sessions, notes and doubts |
| `/deadlines` | Deadline tracker with All, Pending and Done filters |
| `/planner` | Seven-day study planner |
| `/notes` | Notes list |
| `/notes/[id]` | One note, with links to revise it |
| `/notes/[id]/flashcards` | Flashcard deck |
| `/notes/[id]/quiz` | Multiple-choice quiz with a score |
| `/forum` | Doubt forum |
| `/forum/[id]` | One question with its answers |
| `/forum/ask` | Ask a question |
| `/settings` | Profile and reminders |
| `/moderation` | Subjects and reported posts (moderators only) |

## Core components

All four live in `src/components/` and are imported by the pages and layouts.

| Component | What it does |
| --- | --- |
| `Navbar` | App name on the left, 4 links, profile menu on the right; folds into a menu button on phones |
| `Hero` | Headline, subheadline, primary and secondary call to action, optional image |
| `Card` | Reusable card with `title`, `description`, optional `image`, `action` and `meta` |
| `Footer` | Link columns, copyright and social icons |

Every page renders the Navbar and Footer through its layout.

## Folder structure

```
src/
├── app/
│   ├── (site)/        Home and About (public Navbar + Footer)
│   ├── (auth)/        Log in and sign up (centred card)
│   ├── (app)/         Signed-in pages (Navbar with profile menu + Footer)
│   ├── layout.tsx     Root layout and fonts
│   └── not-found.tsx  404 page
├── components/
│   ├── Navbar.tsx, Hero.tsx, Card.tsx, Footer.tsx   The 4 core components
│   ├── Logo.tsx, icons.tsx
│   └── ui/            Smaller building blocks: Button, Panel, Badge, PageHeader, form fields, skeleton
└── lib/
    ├── types.ts       Data shapes for users, deadlines, notes, threads and more
    └── mock-data.ts   Demo data until the API is ready
```
