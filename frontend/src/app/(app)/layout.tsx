import type { ReactNode } from "react";
import { AppNav } from "@/components/layout/AppNav";
import { Logo } from "@/components/layout/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { currentUser } from "@/lib/mock-data";

// Shell for every signed-in page: sidebar, top bar and content area.
export default function AppLayout({ children }: { children: ReactNode }) {
  const user = currentUser;

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-5 md:flex">
        <Logo href="/dashboard" />
        <div className="mt-8 flex-1">
          <AppNav role={user.role} layout="sidebar" />
        </div>
        <p className="px-3 text-xs text-slate-400">Demo data until the API is ready</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="flex h-16 items-center justify-between gap-4 px-6">
            <div className="md:hidden">
              <Logo href="/dashboard" />
            </div>
            <p className="hidden text-sm text-slate-500 md:block">Monday, 28 December 2026</p>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="hidden text-sm font-medium text-slate-900 sm:block">{user.name}</p>
                <Badge tone={user.role === "moderator" ? "indigo" : "gray"}>
                  {user.role === "moderator" ? "Moderator" : "Student"}
                </Badge>
              </div>
              <Button href="/login" variant="secondary" size="sm">
                Log out
              </Button>
            </div>
          </div>
          <div className="border-t border-slate-100 px-4 py-2 md:hidden">
            <AppNav role={user.role} layout="tabs" />
          </div>
        </header>

        <main className="flex-1 px-6 py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
