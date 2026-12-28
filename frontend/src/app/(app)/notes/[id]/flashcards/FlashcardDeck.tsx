"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Flashcard } from "@/lib/types";

export function FlashcardDeck({ cards }: { cards: Flashcard[] }) {
  const [index, setIndex] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const card = cards[index];

  const go = (next: number) => {
    setIndex(next);
    setShowBack(false);
  };

  return (
    <div className="mx-auto max-w-2xl">
      <p className="mb-3 text-sm text-slate-500">
        Card {index + 1} of {cards.length}
      </p>
      <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-indigo-600 transition-all"
          style={{ width: `${((index + 1) / cards.length) * 100}%` }}
        />
      </div>

      <button
        onClick={() => setShowBack((v) => !v)}
        className="flex min-h-64 w-full flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-md"
        aria-label={showBack ? "Show question" : "Show answer"}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          {showBack ? "Answer" : "Question"}
        </span>
        <span className="mt-4 text-xl font-medium text-slate-900">
          {showBack ? card.back : card.front}
        </span>
        <span className="mt-6 text-xs text-slate-400">Click the card to flip it</span>
      </button>

      <div className="mt-4 flex justify-between">
        <Button variant="secondary" onClick={() => go(index - 1)} disabled={index === 0}>
          Previous
        </Button>
        <Button onClick={() => go(index + 1)} disabled={index === cards.length - 1}>
          Next card
        </Button>
      </div>
    </div>
  );
}
