import { Gauge, TrendingUp, AlertTriangle } from "lucide-react";
import { tariffSlabs, fixedMonthlyCharges } from "@/data/config";
import { estimateTotalBill, getCurrentSlab, getNextSlabWarning, formatPKR } from "@/lib/billing";
import { SlabProgressBar } from "./SlabProgressBar";

export function UsageSummaryCard({ unitsUsed }: { unitsUsed: number }) {
  const bill = estimateTotalBill(unitsUsed, tariffSlabs, fixedMonthlyCharges);
  const currentSlab = getCurrentSlab(unitsUsed, tariffSlabs);
  const warning = getNextSlabWarning(unitsUsed, tariffSlabs, fixedMonthlyCharges);

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cloud">
          <Gauge className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            This Billing Cycle
          </h2>
          <p className="text-sm text-foreground-muted">
            {currentSlab ? `Currently in the ${currentSlab.label} slab` : "No usage logged yet"}
          </p>
        </div>
      </div>

      <div className="mb-2 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-surface-muted p-4">
          <p className="text-xs text-foreground-subtle">Units used</p>
          <p className="font-display text-2xl font-semibold text-foreground">{unitsUsed}</p>
        </div>
        <div className="rounded-xl bg-surface-muted p-4">
          <p className="text-xs text-foreground-subtle">Estimated bill</p>
          <p className="font-display text-2xl font-semibold text-foreground">{formatPKR(bill)}</p>
        </div>
        <div className="col-span-2 rounded-xl bg-surface-muted p-4 sm:col-span-1">
          <p className="text-xs text-foreground-subtle">Current rate</p>
          <p className="font-display text-2xl font-semibold text-foreground">
            {currentSlab ? `Rs ${currentSlab.ratePerUnit}` : "—"}
            <span className="text-sm font-normal text-foreground-subtle">/unit</span>
          </p>
        </div>
      </div>

      <p className="mb-6 text-xs text-foreground-subtle">
        Includes energy cost + Rs {fixedMonthlyCharges} fixed charges. Excludes GST,
        electricity duty, TV fee, and Fuel Price Adjustment.
      </p>

      <SlabProgressBar unitsUsed={unitsUsed} />

      {warning && warning.unitsUntilNext <= 30 && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-warning/30 bg-warning-bg p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-warning" />
          <div className="text-sm">
            <p className="font-medium text-warning">
              Only {warning.unitsUntilNext} units until the next slab
            </p>
            <p className="mt-1 flex items-center gap-1 text-foreground-muted">
              <TrendingUp className="h-3.5 w-3.5" />
              Crossing it reprices your WHOLE month: {formatPKR(warning.currentBill)} →{" "}
              {formatPKR(warning.billAfterCrossing)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}