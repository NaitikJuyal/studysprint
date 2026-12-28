"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Panel } from "@/components/ui/Panel";
import { daysUntil, formatDate, getSubject } from "@/lib/mock-data";
import type { Deadline, Priority } from "@/lib/types";

type Filter = "all" | "pending" | "done";

const priorityTone: Record<Priority, "red" | "amber" | "gray"> = {
  high: "red",
  medium: "amber",
  low: "gray",
};

// Ticking a box only changes local state for now; it is saved through the API in Week 4.
export function DeadlineList({ initial }: { initial: Deadline[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<Filter>("all");

  const shown = items
    .filter((d) => (filter === "all" ? true : filter === "done" ? d.done : !d.done))
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const toggle = (id: string) =>
    setItems((prev) => prev.map((d) => (d.id === id ? { ...d, done: !d.done } : d)));

  const tabs: { id: Filter; label: string }[] = [
    { id: "all", label: `All (${items.length})` },
    { id: "pending", label: `Pending (${items.filter((d) => !d.done).length})` },
    { id: "done", label: `Done (${items.filter((d) => d.done).length})` },
  ];

  return (
    <Panel flush>
      <div className="flex gap-1 border-b border-slate-200 p-2" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={filter === t.id}
            onClick={() => setFilter(t.id)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              filter === t.id ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="divide-y divide-slate-100">
        {shown.map((d) => {
          const days = daysUntil(d.dueDate);
          return (
            <li key={d.id} className="flex items-center gap-4 px-5 py-4">
              <input
                type="checkbox"
                checked={d.done}
                onChange={() => toggle(d.id)}
                aria-label={`Mark ${d.title} as done`}
                className="h-4 w-4 accent-indigo-600"
              />
              <div className="min-w-0 flex-1">
                <p className={`text-sm font-medium ${d.done ? "text-slate-400 line-through" : "text-slate-900"}`}>
                  {d.title}
                </p>
                <p className="text-xs text-slate-500">{getSubject(d.subjectId).name}</p>
                <p className="mt-1 sm:hidden">
                  <Badge tone={priorityTone[d.priority]}>{d.priority} priority</Badge>
                </p>
              </div>
              <span className="hidden sm:inline-flex">
                <Badge tone={priorityTone[d.priority]}>{d.priority} priority</Badge>
              </span>
              <p className="w-20 shrink-0 text-right text-sm text-slate-600 sm:w-28">
                {formatDate(d.dueDate)}
                {!d.done && days <= 7 && <span className="block text-xs text-rose-600">{days === 1 ? "tomorrow" : `in ${days} days`}</span>}
              </p>
            </li>
          );
        })}
        {shown.length === 0 && (
          <li className="px-5 py-10 text-center text-sm text-slate-500">Nothing here.</li>
        )}
      </ul>
    </Panel>
  );
}
