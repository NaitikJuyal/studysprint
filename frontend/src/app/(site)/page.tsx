import { Card } from "@/components/Card";
import { Hero } from "@/components/Hero";

const features = [
  {
    title: "Deadline tracker",
    description: "Add assignments with due dates, mark them done and see what is due this week.",
    image: "/illustrations/deadlines.svg",
    href: "/deadlines",
  },
  {
    title: "Study planner",
    description: "Plan weekly study sessions around your deadlines and exam dates.",
    image: "/illustrations/planner.svg",
    href: "/planner",
  },
  {
    title: "Notes to revision",
    description: "Paste your notes and revise with flashcards and quizzes made by AI.",
    image: "/illustrations/notes.svg",
    href: "/notes",
  },
  {
    title: "Doubt forum",
    description: "Ask questions by subject, reply to classmates and accept the best answer.",
    image: "/illustrations/forum.svg",
    href: "/forum",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="For college students"
        headline="Your deadlines, study plan and revision in one place"
        subheadline="StudySprint helps you track deadlines, plan study time, revise with AI-made flashcards and quizzes, and clear doubts with classmates."
        primaryCta={{ label: "Get started", href: "/register" }}
        secondaryCta={{ label: "See the demo dashboard", href: "/dashboard" }}
        image={{ src: "/illustrations/hero.svg", alt: "StudySprint dashboard with deadlines, a weekly planner and a flashcard" }}
      />

      <section id="features" className="scroll-mt-20 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-slate-900">
            Everything you need for exam season
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-slate-600">
            Four tools that work together, so nothing slips through the cracks.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <Card
                key={f.title}
                title={f.title}
                description={f.description}
                image={{ src: f.image, alt: "" }}
                action={{ label: "Open", href: f.href }}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
