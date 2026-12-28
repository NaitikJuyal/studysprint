import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, PanelTitle } from "@/components/ui/Panel";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  TODAY,
  currentUser,
  daysUntil,
  deadlines,
  formatDate,
  getSubject,
  notes,
  studySessions,
  threads,
} from "@/lib/mock-data";

export const metadata: Metadata = { title: "Dashboard" };

function dueLabel(iso: string) {
  const d = daysUntil(iso);
  if (d === 0) return "Due today";
  if (d === 1) return "Due tomorrow";
  return `Due in ${d} days`;
}

export default function DashboardPage() {
  const dueThisWeek = deadlines.filter((d) => !d.done && daysUntil(d.dueDate) <= 7);
  const today = studySessions.filter((s) => s.day === TODAY);
  const flashcards = notes.reduce((sum, n) => sum + n.flashcards.length, 0);
  const openDoubts = threads.filter((t) => !t.answers.some((a) => a.accepted)).length;

  const stats = [
    { label: "Due this week", value: dueThisWeek.length },
    { label: "Study sessions this week", value: studySessions.length },
    { label: "Flashcards to review", value: flashcards },
    { label: "Open doubts", value: openDoubts },
  ];

  return (
    <>
      <PageHeader
        title={`Good evening, ${currentUser.name.split(" ")[0]}`}
        description="Here is what needs your attention this week."
        actions={<Button href="/deadlines">Add deadline</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Panel key={s.label}>
            <p className="text-sm text-slate-600">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold text-slate-900">{s.value}</p>
          </Panel>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel>
          <PanelTitle action={<Link href="/deadlines" className="text-sm font-medium text-indigo-600 hover:underline">View all</Link>}>
            Due this week
          </PanelTitle>
          <ul className="divide-y divide-slate-100">
            {dueThisWeek.map((d) => (
              <li key={d.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-medium text-slate-900">{d.title}</p>
                  <p className="text-xs text-slate-500">{getSubject(d.subjectId).name}</p>
                </div>
                <Badge tone={daysUntil(d.dueDate) <= 1 ? "red" : "amber"}>{dueLabel(d.dueDate)}</Badge>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelTitle action={<Link href="/planner" className="text-sm font-medium text-indigo-600 hover:underline">Open planner</Link>}>
            Today&apos;s study sessions
          </PanelTitle>
          <ul className="space-y-3">
            {today.map((s) => (
              <li key={s.id} className="flex gap-4 rounded-lg bg-slate-50 p-3">
                <p className="w-28 shrink-0 whitespace-nowrap text-sm font-medium text-indigo-700">
                  {s.start} to {s.end}
                </p>
                <div>
                  <p className="text-sm font-medium text-slate-900">{s.topic}</p>
                  <p className="text-xs text-slate-500">{getSubject(s.subjectId).name}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelTitle action={<Link href="/notes" className="text-sm font-medium text-indigo-600 hover:underline">All notes</Link>}>
            Revise next
          </PanelTitle>
          <ul className="divide-y divide-slate-100">
            {notes.map((n) => (
              <li key={n.id} className="flex items-center justify-between gap-3 py-3">
                <Link href={`/notes/${n.id}`} className="text-sm font-medium text-slate-900 hover:text-indigo-700">
                  {n.title}
                </Link>
                <span className="shrink-0 text-xs text-slate-500">{n.flashcards.length} cards</span>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <PanelTitle action={<Link href="/forum" className="text-sm font-medium text-indigo-600 hover:underline">Go to forum</Link>}>
            Latest doubts
          </PanelTitle>
          <ul className="divide-y divide-slate-100">
            {threads.map((t) => (
              <li key={t.id} className="py-3">
                <Link href={`/forum/${t.id}`} className="text-sm font-medium text-slate-900 hover:text-indigo-700">
                  {t.title}
                </Link>
                <p className="text-xs text-slate-500">
                  {getSubject(t.subjectId).code} · {t.answers.length} answers · {formatDate(t.createdAt)}
                </p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
