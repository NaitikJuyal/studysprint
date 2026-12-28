import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate, getSubject, notes } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Notes and revision" };

export default function NotesPage() {
  return (
    <>
      <PageHeader
        title="Notes and revision"
        description="Paste your notes once, then revise them as flashcards and quizzes."
        actions={<Button disabled title="Saving notes comes with the API in Week 4">New note</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((n) => (
          <Link key={n.id} href={`/notes/${n.id}`} className="group">
            <Card className="h-full transition-shadow group-hover:shadow-md">
              <Badge tone="indigo">{getSubject(n.subjectId).code}</Badge>
              <h2 className="mt-3 font-semibold text-slate-900 group-hover:text-indigo-700">{n.title}</h2>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600">{n.body}</p>
              <p className="mt-4 text-xs text-slate-500">
                {n.flashcards.length} flashcards · {n.quiz.length} quiz questions · edited {formatDate(n.updatedAt)}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
