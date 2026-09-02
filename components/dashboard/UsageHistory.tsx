import { TrendingUp } from "lucide-react";
import type { MeterReading } from "@/lib/types";

export function UsageHistory({ readings }: { readings: MeterReading[] }) {
  if (readings.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h2 className="font-display text-lg font-semibold text-foreground">Usage History</h2>
        <p className="mt-2 text-sm text-foreground-muted">
          No readings logged yet — add your first meter reading to start tracking.
        </p>
      </div>
    );
  }

  // Compute consumption between each consecutive pair of readings
  const deltas = readings.slice(1).map((r, i) => ({
    date: r.date,
    units: Math.max(0, r.value - readings[i].value),
  }));

  const maxUnits = Math.max(...deltas.map((d) => d.units), 1);

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-accent-strong" />
        <h2 className="font-display text-lg font-semibold text-foreground">Usage History</h2>
      </div>

      {deltas.length > 0 && (
        <div className="mb-6 flex h-32 items-end gap-1.5 overflow-x-auto pb-1">
          {deltas.map((d, i) => (
            <div
              key={`${d.date}-${i}`}
              className="group relative flex min-w-6 flex-1 flex-col items-center justify-end"
            >
              <div
                className="w-full rounded-t-md bg-accent-strong transition-all group-hover:bg-accent"
                style={{ height: `${Math.max((d.units / maxUnits) * 100, 4)}%` }}
              />
              <span className="mt-1 hidden text-[10px] text-foreground-subtle sm:block">
                {new Date(d.date).getDate()}
              </span>
              <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 rounded-md bg-navy px-2 py-1 text-[10px] whitespace-nowrap text-cloud opacity-0 transition-opacity group-hover:opacity-100">
                {d.units} units
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="max-h-56 space-y-2 overflow-y-auto">
        {[...readings].reverse().map((r, i, arr) => {
          const prev = arr[i + 1];
          const delta = prev ? Math.max(0, r.value - prev.value) : null;
          return (
            <div
              key={`${r.date}-${r.value}`}
              className="flex items-center justify-between rounded-lg bg-surface-muted px-3 py-2 text-sm"
            >
              <span className="text-foreground-muted">
                {new Date(r.date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <div className="flex items-center gap-3">
                <span className="font-medium text-foreground">{r.value} units</span>
                {delta !== null && (
                  <span className="rounded-full bg-info-bg px-2 py-0.5 text-xs text-info">
                    +{delta}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
