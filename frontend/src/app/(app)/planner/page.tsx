import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { TODAY, deadlines, getSubject, studySessions } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Study planner" };

const subjectColour: Record<string, string> = {
  dbms: "border-indigo-500 bg-indigo-50",
  os: "border-emerald-500 bg-emerald-50",
  cn: "border-amber-500 bg-amber-50",
  dm: "border-rose-500 bg-rose-50",
};

// Seven days starting from today.
function weekDays() {
  const start = new Date(`${TODAY}T00:00:00`);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      iso,
      weekday: d.toLocaleDateString("en-IN", { weekday: "short" }),
      date: d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    };
  });
}

export default function PlannerPage() {
  const days = weekDays();
  const hours = studySessions.reduce((sum, s) => {
    const [sh, sm] = s.start.split(":").map(Number);
    const [eh, em] = s.end.split(":").map(Number);
    return sum + (eh * 60 + em - (sh * 60 + sm)) / 60;
  }, 0);

  return (
    <>
      <PageHeader
        title="Study planner"
        description={`${studySessions.length} sessions and ${hours} hours planned for 28 Dec to 3 Jan.`}
        actions={
          <>
            <Button href="/deadlines" variant="secondary">
              All deadlines
            </Button>
            <Button variant="secondary" disabled title="Added in Week 4">
              Add session
            </Button>
            <Button disabled title="The Gemini planner is added in Week 7">
              Suggest a plan with AI
            </Button>
          </>
        }
      />

      <div className="grid gap-3 md:grid-cols-7">
        {days.map((day) => {
          const sessions = studySessions.filter((s) => s.day === day.iso);
          const due = deadlines.filter((d) => d.dueDate === day.iso && !d.done);
          return (
            <section
              key={day.iso}
              className={`min-h-48 rounded-xl border bg-white p-3 ${day.iso === TODAY ? "border-indigo-400 ring-2 ring-indigo-100" : "border-slate-200"}`}
            >
              <h2 className="text-sm font-semibold text-slate-900">
                {day.weekday} <span className="font-normal text-slate-500">{day.date}</span>
              </h2>
              <div className="mt-3 space-y-2">
                {due.map((d) => (
                  <p key={d.id} className="rounded-md bg-rose-600 px-2 py-1 text-xs font-medium text-white">
                    Due: {d.title}
                  </p>
                ))}
                {sessions.map((s) => (
                  <div key={s.id} className={`rounded-md border-l-4 p-2 ${subjectColour[s.subjectId]}`}>
                    <p className="text-xs font-medium text-slate-700">
                      {s.start} to {s.end}
                    </p>
                    <p className="text-sm text-slate-900">{s.topic}</p>
                    <p className="text-xs text-slate-500">{getSubject(s.subjectId).code}</p>
                  </div>
                ))}
                {sessions.length === 0 && due.length === 0 && (
                  <p className="text-xs text-slate-400">Free day</p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
