import type { ReactNode } from "react";

export function Panel({
  children,
  className = "",
  flush = false,
}: {
  children: ReactNode;
  className?: string;
  flush?: boolean; // no inner padding, for lists that run edge to edge
}) {
  return (
    <div className={`rounded-xl border border-slate-200 bg-white shadow-sm ${flush ? "" : "p-5"} ${className}`}>
      {children}
    </div>
  );
}

export function PanelTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold text-slate-900">{children}</h2>
      {action}
    </div>
  );
}
