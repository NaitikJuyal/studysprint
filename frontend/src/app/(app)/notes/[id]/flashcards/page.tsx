import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { getNote } from "@/lib/mock-data";
import { FlashcardDeck } from "./FlashcardDeck";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Flashcards" };

export default async function FlashcardsPage({ params }: Props) {
  const { id } = await params;
  const note = getNote(id);
  if (!note) notFound();

  return (
    <>
      <Link href={`/notes/${note.id}`} className="text-sm text-slate-500 hover:text-slate-900">
        ← Back to note
      </Link>
      <div className="mt-3">
        <PageHeader title="Flashcards" description={note.title} />
      </div>
      <FlashcardDeck cards={note.flashcards} />
    </>
  );
}
