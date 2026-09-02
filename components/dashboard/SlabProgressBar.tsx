import { tariffSlabs, protectedThreshold } from "@/data/config";

export function SlabProgressBar({ unitsUsed }: { unitsUsed: number }) {
  // Scale the bar to a sensible visible range — a bit past the current
  // slab's top, or past the threshold if usage is still low.
  const maxScale = Math.max(protectedThreshold * 1.5, unitsUsed * 1.2, 300);
  const finiteSlabs = tariffSlabs.filter((s) => s.maxUnits !== Infinity);
  const thresholdPercent = Math.min((protectedThreshold / maxScale) * 100, 100);
  const usedPercent = Math.min((unitsUsed / maxScale) * 100, 100);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs text-foreground-subtle">
        <span>0 units</span>
        <span>{Math.round(maxScale)} units</span>
      </div>

      <div className="relative h-4 w-full overflow-visible rounded-full bg-surface-muted">
        {/* Slab boundary segments (subtle background bands) */}
        <div className="absolute inset-0 flex overflow-hidden rounded-full">
          {finiteSlabs.map((slab) => {
            const widthPercent =
              ((slab.maxUnits - slab.minUnits + 1) / maxScale) * 100;
            return (
              <div
                key={slab.label}
                style={{ width: `${widthPercent}%` }}
                className="h-full border-r border-cloud/60 bg-silver/40 last:border-r-0"
              />
            );
          })}
        </div>

        {/* Actual usage fill */}
        <div
          style={{ width: `${usedPercent}%` }}
          className={`animate-fill-bar absolute inset-y-0 left-0 rounded-full ${
            unitsUsed >= protectedThreshold ? "bg-danger" : "bg-accent-strong"
          }`}
        />

        {/* 200-unit threshold marker */}
        <div
          style={{ left: `${thresholdPercent}%` }}
          className="absolute -top-1.5 h-7 w-0.5 -translate-x-1/2 bg-warning"
          title={`${protectedThreshold} unit threshold`}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">{unitsUsed} units used</span>
        <span className="flex items-center gap-1 text-warning">
          <span className="h-2 w-2 rounded-full bg-warning" />
          {protectedThreshold}-unit threshold
        </span>
      </div>
    </div>
  );
}
