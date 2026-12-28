import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { Field, Select, TextArea } from "@/components/ui/Field";
import { PageHeader } from "@/components/ui/PageHeader";
import { subjects } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Ask a question" };

export default function AskPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/forum" className="text-sm text-slate-500 hover:text-slate-900">
        ← All questions
      </Link>
      <div className="mt-3">
        <PageHeader title="Ask a question" description="Be specific so classmates can help quickly." />
      </div>
      <Panel>
        <form className="space-y-4">
          <Field label="Title" id="title" placeholder="e.g. Why is BCNF stricter than 3NF?" />
          <Select
            label="Subject"
            id="subject"
            options={subjects.map((s) => ({ value: s.id, label: `${s.code} ${s.name}` }))}
          />
          <TextArea label="Details" id="details" rows={6} placeholder="What have you tried so far?" />
          <div className="flex justify-end gap-2">
            <Button href="/forum" variant="secondary">
              Cancel
            </Button>
            <Button type="button" disabled title="Posting comes with the API in Week 4">
              Post question
            </Button>
          </div>
        </form>
      </Panel>
    </div>
  );
}
