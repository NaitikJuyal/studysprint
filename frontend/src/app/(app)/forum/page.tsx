import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { formatDate, getSubject, subjects, threads } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Doubt forum" };

export default function ForumPage() {
  return (
    <>
      <PageHeader
        title="Doubt forum"
        description="Ask a question by subject and help classmates with theirs."
        actions={<Button href="/forum/ask">Ask a question</Button>}
      />

      <div className="mb-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-indigo-600 px-3 py-1 text-sm font-medium text-white">All subjects</span>
        {subjects.map((s) => (
          <span key={s.id} className="rounded-full border border-slate-300 bg-white px-3 py-1 text-sm text-slate-700">
            {s.code}
          </span>
        ))}
      </div>

      <Card className="p-0">
        <ul className="divide-y divide-slate-100">
          {threads.map((t) => {
            const solved = t.answers.some((a) => a.accepted);
            return (
              <li key={t.id}>
                <Link href={`/forum/${t.id}`} className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50">
                  <div className="w-16 shrink-0 text-center">
                    <p className="text-lg font-semibold text-slate-900">{t.answers.length}</p>
                    <p className="text-xs text-slate-500">answers</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-slate-900">{t.title}</p>
                    <p className="mt-1 line-clamp-1 text-sm text-slate-600">{t.body}</p>
                    <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <Badge tone="indigo">{getSubject(t.subjectId).code}</Badge>
                      {solved ? <Badge tone="green">Answered</Badge> : <Badge tone="amber">Open</Badge>}
                      <span>
                        {t.author} · {formatDate(t.createdAt)}
                      </span>
                    </p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>
    </>
  );
}
