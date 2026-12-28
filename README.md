# StudySprint

An AI study planner and revision hub that helps college students track deadlines, plan study time, revise with AI-made flashcards and quizzes, and clear doubts with classmates.

Built for the TBI-GEU Winter Internship Program 2026, AI-Assisted Full Stack Web Development track.

## Features

- **Deadline tracker:** add assignments with due dates, mark them done, see what is due this week
- **Study planner:** weekly study sessions planned around deadlines and exam dates
- **Notes to revision:** paste notes, review flashcards and take quizzes with score history
- **Doubt forum:** post questions by subject, reply, and accept the best answer
- **Accounts and roles:** students manage their own work; moderators (class representatives) run subjects and the forum
- **AI feature:** the Google Gemini API generates flashcards and quizzes from notes and suggests a study plan from upcoming deadlines

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | Next.js (React) |
| Styling | Tailwind CSS |
| Backend | Express (Node.js) |
| Database | PostgreSQL on Supabase, Prisma |
| Auth | JWT, bcrypt, role-based access |
| AI | Google Gemini API |
| Deployment | Vercel (frontend), Render (backend) |

## Project structure

```
studysprint/
├── frontend/   Next.js app (pages, layouts, components, mock data)
├── backend/    Express API (from Week 4)
└── docs/       Project brief, wireframes, schema and reports
```

## Setup

You need Node.js 20 or later and npm.

```bash
git clone https://github.com/NaitikJuyal/studysprint.git
cd studysprint/frontend
npm install
npm run dev
```

Open http://localhost:3000. The frontend runs on mock data for now; the backend setup is added in Week 4.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server on port 3000 |
| `npm run build` | Builds the app for production |
| `npm run lint` | Runs ESLint |

## Roadmap

| Week | Module | Status |
| --- | --- | --- |
| 1 | Orientation and project setup | Done |
| 2 | Frontend foundations | In progress |
| 3 | UI/UX and component design | Not started |
| 4 | Backend and API development | Not started |
| 5 | Database design and management | Not started |
| 6 | Authentication and security | Not started |
| 7 | AI API integration | Not started |
| 8 | Frontend integration and polish | Not started |
| 9 | App deployment and go-live | Not started |
| 10 | Capstone and portfolio | Not started |

## Links

- Live app: coming in Week 9
- Demo video: coming in Week 10

## Project brief

See [docs/project-brief.md](docs/project-brief.md).
