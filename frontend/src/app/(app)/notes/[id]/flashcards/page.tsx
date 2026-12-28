import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSkeleton } from "@/components/ui/Skeleton";
import { PageHeader } from "@/components/ui/PageHeader";
import { getNote, notes } from "@/lib/mock-data";
import { FlashcardDeck } from "./FlashcardDeck";

type Props = { params: Promise<{ id: string }> };

// Mock data is known at build time, so every page is prerendered.
export function generateStaticParams() {
  return notes.map((item) => ({ id: item.id }));
}

export const metadata: Metadata = { title: "Flashcards" };

// The URL param is read inside Suspense so navigation to this route stays instant.
export default function FlashcardsPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <FlashcardsContent params={params} />
    </Suspense>
  );
}

async function FlashcardsContent({ params }: Props) {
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
