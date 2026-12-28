import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
          <Card
            key={n.id}
            title={n.title}
            description={n.body}
            meta={
              <>
                <Badge tone="indigo">{getSubject(n.subjectId).code}</Badge>
                <span>
                  {n.flashcards.length} flashcards · {n.quiz.length} quiz questions · edited {formatDate(n.updatedAt)}
                </span>
              </>
            }
            action={{ label: "Open and revise", href: `/notes/${n.id}` }}
          />
        ))}
      </div>
    </>
  );
}
