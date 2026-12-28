import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const features = [
  {
    title: "Deadline tracker",
    text: "Add assignments with due dates, mark them done and see what is due this week.",
  },
  {
    title: "Study planner",
    text: "Plan weekly study sessions around your deadlines and exam dates.",
  },
  {
    title: "Notes to revision",
    text: "Paste your notes and revise with flashcards and quizzes made by AI.",
  },
  {
    title: "Doubt forum",
    text: "Ask questions by subject, reply to classmates and accept the best answer.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Logo />
          <div className="flex gap-2">
            <Button href="/login" variant="ghost">
              Log in
            </Button>
            <Button href="/register">Sign up</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            For college students
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Your deadlines, study plan and revision in one place
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
            StudySprint helps you track deadlines, plan study time, revise with AI-made
            flashcards and quizzes, and clear doubts with classmates.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button href="/register">Get started</Button>
            <Button href="/dashboard" variant="secondary">
              See the demo dashboard
            </Button>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Card key={f.title}>
              <h2 className="font-semibold text-slate-900">{f.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{f.text}</p>
            </Card>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        StudySprint, TBI-GEU Winter Internship 2026
      </footer>
    </div>
  );
}
