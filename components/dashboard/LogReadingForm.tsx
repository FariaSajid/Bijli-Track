"use client";

import { useState, type FormEvent } from "react";
import { X, Gauge } from "lucide-react";
import type { UserProfile } from "@/lib/types";
import { useToast } from "@/components/ToastProvider";

export function LogReadingForm({
  profile,
  onClose,
  onSave,
}: {
  profile: UserProfile;
  onClose: () => void;
  onSave: (updated: UserProfile) => void;
}) {
  const { showToast } = useToast();
  const [reading, setReading] = useState("");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = parseFloat(reading);

    if (Number.isNaN(value) || value < 0) {
      showToast("Please enter a valid meter reading.", "error");
      return;
    }

    const lastReading = profile.readings[profile.readings.length - 1];
    if (lastReading && value < lastReading.value) {
      showToast(
        "This reading is lower than your last one — meters only go up. Double-check the number.",
        "error"
      );
      return;
    }

    const newReading = { date, value };
    const updated: UserProfile = {
      ...profile,
      readings: [...profile.readings, newReading],
      baseline: profile.baseline ?? newReading, // first-ever reading becomes the baseline
    };

    onSave(updated);
    showToast("Reading logged!", "success");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-surface p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gauge className="h-5 w-5 text-accent-strong" />
            <h3 className="font-display text-lg font-semibold text-foreground">
              Log Meter Reading
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-foreground-subtle hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!profile.baseline && (
          <p className="mb-4 rounded-lg bg-info-bg p-3 text-xs text-info">
            This is your first reading — it&apos;ll be used as the starting point for this
            billing cycle.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="readingDate" className="mb-1.5 block text-sm font-medium text-foreground">
              Date
            </label>
            <input
              id="readingDate"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              max={new Date().toISOString().slice(0, 10)}
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-foreground outline-none focus:border-accent"
            />
          </div>
          <div>
            <label htmlFor="readingValue" className="mb-1.5 block text-sm font-medium text-foreground">
              Meter Reading (units)
            </label>
            <input
              id="readingValue"
              type="number"
              step="0.1"
              min="0"
              required
              autoFocus
              value={reading}
              onChange={(e) => setReading(e.target.value)}
              placeholder="e.g. 4582"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-foreground outline-none focus:border-accent"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-navy px-6 py-3 font-medium text-cloud transition-transform hover:scale-[1.02]"
          >
            Save Reading
          </button>
        </form>
      </div>
    </div>
  );
}
