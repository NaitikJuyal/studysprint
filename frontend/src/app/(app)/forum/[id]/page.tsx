import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { PageSkeleton } from "@/components/ui/Skeleton";
import { TextArea } from "@/components/ui/Field";
import { formatDate, getSubject, getThread, threads } from "@/lib/mock-data";

type Props = { params: Promise<{ id: string }> };

// Mock data is known at build time, so every page is prerendered.
export function generateStaticParams() {
  return threads.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const thread = getThread((await params).id);
  return { title: thread?.title ?? "Question" };
}

// The URL param is read inside Suspense so navigation to this route stays instant.
export default function ThreadPage({ params }: Props) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ThreadContent params={params} />
    </Suspense>
  );
}

async function ThreadContent({ params }: Props) {
  const { id } = await params;
  const thread = getThread(id);
  if (!thread) notFound();

  // Accepted answer first, then the rest in posting order.
  const answers = [...thread.answers].sort((a, b) => Number(b.accepted) - Number(a.accepted));

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/forum" className="text-sm text-slate-500 hover:text-slate-900">
        ← All questions
      </Link>

      <Panel className="mt-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="indigo">{getSubject(thread.subjectId).name}</Badge>
          <span className="text-xs text-slate-500">
            Asked by {thread.author} on {formatDate(thread.createdAt)}
          </span>
        </div>
        <h1 className="mt-3 text-xl font-semibold text-slate-900">{thread.title}</h1>
        <p className="mt-3 leading-7 text-slate-700">{thread.body}</p>
      </Panel>

      <h2 className="mb-3 mt-8 text-base font-semibold text-slate-900">
        {answers.length} {answers.length === 1 ? "answer" : "answers"}
      </h2>
      <div className="space-y-3">
        {answers.map((a) => (
          <Panel key={a.id} className={a.accepted ? "border-emerald-300 bg-emerald-50/40" : ""}>
            {a.accepted && (
              <p className="mb-2">
                <Badge tone="green">Accepted answer</Badge>
              </p>
            )}
            <p className="leading-7 text-slate-700">{a.body}</p>
            <p className="mt-3 text-xs text-slate-500">
              {a.author} · {formatDate(a.createdAt)}
            </p>
          </Panel>
        ))}
        {answers.length === 0 && (
          <Panel>
            <p className="text-sm text-slate-500">No answers yet. Be the first to help.</p>
          </Panel>
        )}
      </div>

      <Panel className="mt-6">
        <TextArea label="Your answer" id="answer" rows={4} placeholder="Explain it the way you would to a classmate" />
        <div className="mt-3 flex justify-end">
          <Button disabled title="Posting answers comes with the API in Week 4">
            Post answer
          </Button>
        </div>
      </Panel>
    </div>
  );
}
