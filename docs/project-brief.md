# Project Brief: StudySprint

**App Name:** StudySprint

**Project Area:** Education and learning tools

**One-Line Pitch:** StudySprint helps college students track deadlines, plan study time, revise with AI-made flashcards and quizzes, and clear doubts with classmates.

**Target User:** Undergraduate students aged 18 to 23 who juggle assignments, exams and notes scattered across many apps. They often miss deadlines, revise by rereading notes, and have no quick place to ask classmates for help.

**Core Features:**
- **Deadline tracker:** add assignments with due dates, mark them done, see what is due this week.
- **Study planner:** weekly study sessions planned around deadlines and exam dates.
- **Notes to revision:** paste notes, then review flashcards and take quizzes with score history.
- **Doubt forum:** post questions by subject, reply, and accept the best answer.
- **Accounts and roles:** students manage their own work; moderators (class representatives) run subjects and the forum.

**AI Feature:** Notes to revision uses the Google Gemini API to generate flashcards and multiple-choice quizzes from a student's notes. It also suggests a day-by-day study plan from upcoming deadlines. Students edit everything before saving. Gemini has a free tier and handles long notes well.

**Tech Stack:** Frontend: Next.js (React). Styling: Tailwind CSS. Backend: Express (Node.js). Database: PostgreSQL on Supabase with Prisma. Auth: JWT with bcrypt-hashed passwords and role-based access. Deployment: Vercel (frontend) and Render (backend).
