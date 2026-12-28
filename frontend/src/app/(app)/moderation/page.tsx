import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel, PanelTitle } from "@/components/ui/Panel";
import { PageHeader } from "@/components/ui/PageHeader";
import { flaggedPosts, subjects, threads } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Moderation" };

// Only moderators see this page in the menu. The server-side role check
// is added with authentication in Week 6.
export default function ModerationPage() {
  return (
    <>
      <PageHeader
        title="Moderation"
        description="Manage subjects and keep the doubt forum useful."
        actions={<Badge tone="indigo">Moderators only</Badge>}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <PanelTitle action={<Button size="sm" variant="secondary" disabled>Add subject</Button>}>
            Subjects
          </PanelTitle>
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="pb-2 font-medium">Code</th>
                <th className="pb-2 font-medium">Name</th>
                <th className="pb-2 text-right font-medium">Questions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subjects.map((s) => (
                <tr key={s.id}>
                  <td className="py-2.5 font-medium text-slate-900">{s.code}</td>
                  <td className="py-2.5 text-slate-700">{s.name}</td>
                  <td className="py-2.5 text-right text-slate-700">
                    {threads.filter((t) => t.subjectId === s.id).length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel>
          <PanelTitle>Reported posts</PanelTitle>
          <ul className="space-y-3">
            {flaggedPosts.map((p) => (
              <li key={p.id} className="rounded-lg border border-slate-200 p-3">
                <p className="text-sm font-medium text-slate-900">{p.thread}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {p.reason} · reported by {p.reportedBy}
                </p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="secondary" disabled>
                    Keep
                  </Button>
                  <Button size="sm" disabled>
                    Remove
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
