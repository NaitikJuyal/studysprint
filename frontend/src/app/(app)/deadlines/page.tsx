import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { deadlines } from "@/lib/mock-data";
import { DeadlineList } from "./DeadlineList";

export const metadata: Metadata = { title: "Deadlines" };

export default function DeadlinesPage() {
  return (
    <>
      <PageHeader
        title="Deadlines"
        description="Every assignment and exam, sorted by due date."
        actions={<Button disabled title="Saving deadlines comes with the API in Week 4">Add deadline</Button>}
      />
      <DeadlineList initial={deadlines} />
    </>
  );
}
