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
| `/` | Landing page |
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
| `/moderation` | Subjects and reported posts (moderators only) |

## Folder structure

```
src/
├── app/
│   ├── (auth)/        Log in and sign up, with a centred card layout
│   ├── (app)/         Signed-in pages, with the sidebar layout
│   ├── layout.tsx     Root layout and fonts
│   ├── page.tsx       Landing page
│   └── not-found.tsx  404 page
├── components/
│   ├── layout/        Logo and navigation
│   └── ui/            Button, Card, Badge, PageHeader, form fields, skeleton
└── lib/
    ├── types.ts       Data shapes for users, deadlines, notes, threads and more
    └── mock-data.ts   Demo data until the API is ready
```
