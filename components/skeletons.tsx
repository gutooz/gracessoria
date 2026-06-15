export function ProductSkeletonGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="h-48 animate-pulse rounded-md bg-slate-100" />
          <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-slate-100" />
          <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-slate-100" />
          <div className="mt-6 h-11 animate-pulse rounded-md bg-slate-100" />
        </div>
      ))}
    </div>
  );
}
