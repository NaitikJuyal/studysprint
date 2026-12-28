// Grey placeholder shown while a page that depends on the URL streams in.
export function PageSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="h-4 w-24 rounded bg-slate-200" />
      <div className="mt-5 h-7 w-80 max-w-full rounded bg-slate-200" />
      <div className="mt-2 h-4 w-56 rounded bg-slate-200" />
      <div className="mt-8 h-48 rounded-xl bg-slate-200" />
    </div>
  );
}
