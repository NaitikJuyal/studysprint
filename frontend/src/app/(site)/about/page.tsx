import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">About StudySprint</h1>
      <p className="mt-4 text-lg text-slate-600">
        StudySprint is built for undergraduate students who juggle assignments, exams and notes
        spread across many apps. It brings deadlines, a weekly study plan, AI-made revision and a
        doubt forum into one place.
      </p>
      <h2 className="mt-10 text-xl font-semibold text-slate-900">Who it is for</h2>
      <p className="mt-2 text-slate-600">
        Students manage their own deadlines, plans and notes. Moderators, usually class
        representatives, manage subjects and keep the doubt forum useful.
      </p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">How it is built</h2>
      <p className="mt-2 text-slate-600">
        A Next.js and Tailwind CSS frontend, an Express REST API, PostgreSQL on Supabase, and the
        Google Gemini API for flashcards, quizzes and study plans. It is being built over ten weeks
        in the TBI-GEU Winter Internship Program 2026.
      </p>
    </div>
  );
}
