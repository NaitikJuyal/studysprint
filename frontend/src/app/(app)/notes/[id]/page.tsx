import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, PanelTitle } from "@/components/ui/Panel";
import { PageSkeleton } from "@/components/ui/Skeleton";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate, getNote, getSubject, notes } from "@/lib/mock-data";

type Props = { params: Promise<{ id: string }> };

// Mock data is known at build time, so every page is prerendered.
export function generateStaticParams() {
  return notes.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).id);
  return { title: note?.title ?? "Note" };
}

// The URL param is read inside Suspense so navigation to this route stays instant.
export default function NotePage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <NoteContent params={params} />
    </Suspense>
  );
}

async function NoteContent({ params }: Props) {
  const { id } = await params;
  const note = getNote(id);
  if (!note) notFound();

  return (
    <>
      <Link href="/notes" className="text-sm text-slate-500 hover:text-slate-900">
        ← All notes
      </Link>
      <div className="mt-3">
        <PageHeader
          title={note.title}
          description={`${getSubject(note.subjectId).name} · edited ${formatDate(note.updatedAt)}`}
          actions={
            <>
              <Button href={`/notes/${note.id}/flashcards`} variant="secondary">
                Flashcards ({note.flashcards.length})
              </Button>
              <Button href={`/notes/${note.id}/quiz`}>Take quiz ({note.quiz.length})</Button>
            </>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <PanelTitle>Your notes</PanelTitle>
          <p className="whitespace-pre-line leading-7 text-slate-700">{note.body}</p>
        </Panel>

        <Panel>
          <PanelTitle>Generate with AI</PanelTitle>
          <p className="text-sm text-slate-600">
            Gemini will turn these notes into flashcards and a multiple-choice quiz. You can edit
            everything before you save it.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <Button disabled>Generate flashcards</Button>
            <Button variant="secondary" disabled>
              Generate quiz
            </Button>
          </div>
          <p className="mt-3">
            <Badge tone="amber">Coming in Week 7</Badge>
          </p>
        </Panel>
      </div>
    </>
  );
}
