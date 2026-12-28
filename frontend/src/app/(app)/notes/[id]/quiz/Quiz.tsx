"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import type { QuizQuestion } from "@/lib/types";

// Scores are only shown on screen for now. Score history is saved from Week 5.
export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = questions.filter((q) => answers[q.id] === q.answerIndex).length;
  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {submitted && (
        <Panel className="border-indigo-200 bg-indigo-50">
          <p className="text-lg font-semibold text-indigo-900">
            You scored {score} out of {questions.length}
          </p>
          <p className="text-sm text-indigo-800">Correct answers are marked in green below.</p>
        </Panel>
      )}

      {questions.map((q, qi) => (
        <Panel key={q.id}>
          <p className="font-medium text-slate-900">
            {qi + 1}. {q.question}
          </p>
          <fieldset className="mt-3 space-y-2">
            <legend className="sr-only">Options for question {qi + 1}</legend>
            {q.options.map((opt, oi) => {
              const chosen = answers[q.id] === oi;
              const correct = submitted && oi === q.answerIndex;
              const wrong = submitted && chosen && oi !== q.answerIndex;
              return (
                <label
                  key={opt}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm ${
                    correct
                      ? "border-emerald-400 bg-emerald-50"
                      : wrong
                        ? "border-rose-400 bg-rose-50"
                        : chosen
                          ? "border-indigo-400 bg-indigo-50"
                          : "border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={chosen}
                    disabled={submitted}
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                    className="accent-indigo-600"
                  />
                  {opt}
                </label>
              );
            })}
          </fieldset>
        </Panel>
      ))}

      <div className="flex justify-end gap-2">
        {submitted ? (
          <Button
            variant="secondary"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
          >
            Try again
          </Button>
        ) : (
          <Button onClick={() => setSubmitted(true)} disabled={!allAnswered}>
            Submit answers
          </Button>
        )}
      </div>
    </div>
  );
}
