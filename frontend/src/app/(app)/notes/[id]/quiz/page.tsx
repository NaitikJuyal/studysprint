import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { getNote, notes } from "@/lib/mock-data";
import { Quiz } from "./Quiz";

type Props = { params: Promise<{ id: string }> };

// Mock data is known at build time, so every page is prerendered.
export function generateStaticParams() {
  return notes.map((item) => ({ id: item.id }));
}

export const metadata: Metadata = { title: "Quiz" };

export default async function QuizPage({ params }: Props) {
  const { id } = await params;
  const note = getNote(id);
  if (!note) notFound();

  return (
    <>
      <Link href={`/notes/${note.id}`} className="text-sm text-slate-500 hover:text-slate-900">
        ← Back to note
      </Link>
      <div className="mt-3">
        <PageHeader title="Quiz" description={note.title} />
      </div>
      <Quiz questions={note.quiz} />
    </>
  );
}
