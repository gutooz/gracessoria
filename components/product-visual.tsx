import { cn } from "@/lib/utils";

export function ProductVisual({
  tone,
  name,
  compact = false,
}: {
  tone: string;
  name: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto flex items-center justify-center",
        compact ? "h-36 w-28" : "h-52 w-40 sm:h-60 sm:w-44",
      )}
      aria-label={name}
    >
      <div className="absolute inset-x-4 bottom-1 h-5 rounded-full bg-slate-900/15 blur-lg" />
      <div
        className={cn(
          "relative h-full w-[78%] rounded-[2rem] border border-white/70 bg-gradient-to-br p-2 shadow-2xl shadow-slate-900/20",
          tone,
        )}
      >
        <div className="h-full rounded-[1.55rem] border border-white/60 bg-white/15 p-2 backdrop-blur">
          <div className="mx-auto mb-4 h-4 w-16 rounded-full bg-slate-950/75" />
          <div className="grid h-[72%] grid-cols-2 gap-2">
            <span className="rounded-2xl bg-white/45" />
            <span className="rounded-2xl bg-white/25" />
            <span className="rounded-2xl bg-white/20" />
            <span className="rounded-2xl bg-slate-900/15" />
          </div>
          <div className="mx-auto mt-4 h-1.5 w-16 rounded-full bg-white/70" />
        </div>
      </div>
    </div>
  );
}
