import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { PageHeader } from "@/components/ui/PageHeader";
import { Panel, PanelTitle } from "@/components/ui/Panel";
import { currentUser } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Settings" };

const reminders = [
  { id: "due-tomorrow", label: "Remind me the day before a deadline", on: true },
  { id: "daily-plan", label: "Send me today's study plan each morning", on: true },
  { id: "forum-replies", label: "Tell me when someone answers my question", on: false },
];

// Saving settings comes with the API in Week 4.
export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeader title="Settings" description="Your profile and reminders." />

      <Panel>
        <PanelTitle action={<Badge tone="indigo">{currentUser.role === "moderator" ? "Moderator" : "Student"}</Badge>}>
          Profile
        </PanelTitle>
        <form className="space-y-4">
          <Field label="Full name" id="name" defaultValue={currentUser.name} />
          <Field label="College email" id="email" type="email" defaultValue={currentUser.email} />
        </form>
      </Panel>

      <Panel>
        <PanelTitle>Reminders</PanelTitle>
        <ul className="space-y-3">
          {reminders.map((r) => (
            <li key={r.id}>
              <label className="flex items-center gap-3 text-sm text-slate-700">
                <input type="checkbox" defaultChecked={r.on} className="h-4 w-4 accent-indigo-600" />
                {r.label}
              </label>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="flex justify-end">
        <Button disabled title="Saving settings comes with the API in Week 4">
          Save changes
        </Button>
      </div>
    </div>
  );
}
