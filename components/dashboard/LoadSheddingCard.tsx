"use client";

import { useEffect, useState } from "react";
import { Zap, Plus, Trash2, Clock } from "lucide-react";
import type { UserProfile, LoadSheddingSlot } from "@/lib/types";
import { getNextOutage, formatCountdown, DAY_NAMES } from "@/lib/loadshedding";
import { useToast } from "@/components/ToastProvider";

export function LoadSheddingCard({
  profile,
  onSave,
}: {
  profile: UserProfile;
  onSave: (updated: UserProfile) => void;
}) {
  const { showToast } = useToast();
  const [now, setNow] = useState(() => new Date());
  const [showForm, setShowForm] = useState(false);
  const [day, setDay] = useState(1);
  const [startTime, setStartTime] = useState("14:00");
  const [endTime, setEndTime] = useState("16:00");
  const [label, setLabel] = useState("");

  // Tick every 30s so the countdown stays live while the dashboard is open
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(interval);
  }, []);

  const nextOutage = getNextOutage(profile.loadSheddingSlots, now);

  function addSlot() {
    if (startTime >= endTime) {
      showToast("End time must be after start time.", "error");
      return;
    }
    const newSlot: LoadSheddingSlot = {
      id: `${Date.now()}`,
      day,
      startTime,
      endTime,
      label: label.trim() || undefined,
    };
    onSave({ ...profile, loadSheddingSlots: [...profile.loadSheddingSlots, newSlot] });
    setShowForm(false);
    setLabel("");
    showToast("Schedule slot added.", "success");
  }

  function removeSlot(id: string) {
    onSave({
      ...profile,
      loadSheddingSlots: profile.loadSheddingSlots.filter((s) => s.id !== id),
    });
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cloud">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">
              Load-Shedding Schedule
            </h2>
            <p className="text-sm text-foreground-muted">Set your area&apos;s known weekly pattern</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          aria-label="Add a load-shedding slot"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground-muted hover:border-accent hover:text-accent"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {nextOutage ? (
        <div
          className={`mb-5 flex items-center gap-3 rounded-xl p-4 ${
            nextOutage.isOngoing ? "bg-danger-bg" : "bg-info-bg"
          }`}
        >
          <Clock className={`h-6 w-6 shrink-0 ${nextOutage.isOngoing ? "text-danger" : "text-info"}`} />
          <div className="text-sm">
            <p className={`font-medium ${nextOutage.isOngoing ? "text-danger" : "text-info"}`}>
              {nextOutage.isOngoing
                ? "Load-shedding is ongoing right now"
                : `Next outage in ${formatCountdown(nextOutage.minutesUntilStart)}`}
            </p>
            <p className="text-foreground-muted">
              {DAY_NAMES[nextOutage.slot.day]} · {nextOutage.slot.startTime}–{nextOutage.slot.endTime}
              {nextOutage.slot.label ? ` · ${nextOutage.slot.label}` : ""}
            </p>
          </div>
        </div>
      ) : (
        <p className="mb-5 text-sm text-foreground-muted">
          No schedule added yet — add your area&apos;s outage times below to see a live countdown.
        </p>
      )}

      {showForm && (
        <div className="mb-5 space-y-3 rounded-xl border border-border p-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ls-day" className="mb-1 block text-xs font-medium text-foreground-muted">
                Day
              </label>
              <select
                id="ls-day"
                value={day}
                onChange={(e) => setDay(Number(e.target.value))}
                className="w-full rounded-lg border border-border bg-surface px-2 py-2 text-sm text-foreground outline-none focus:border-accent"
              >
                {DAY_NAMES.map((d, i) => (
                  <option key={d} value={i}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="ls-label" className="mb-1 block text-xs font-medium text-foreground-muted">
                Label (optional)
              </label>
              <input
                id="ls-label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Feeder A"
                className="w-full rounded-lg border border-border bg-surface px-2 py-2 text-sm text-foreground outline-none focus:border-accent"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ls-start" className="mb-1 block text-xs font-medium text-foreground-muted">
                Start Time
              </label>
              <input
                id="ls-start"
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-2 py-2 text-sm text-foreground outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="ls-end" className="mb-1 block text-xs font-medium text-foreground-muted">
                End Time
              </label>
              <input
                id="ls-end"
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full rounded-lg border border-border bg-surface px-2 py-2 text-sm text-foreground outline-none focus:border-accent"
              />
            </div>
          </div>
          <button
            type="button"
            onClick={addSlot}
            className="w-full rounded-lg bg-navy px-4 py-2 text-sm font-medium text-cloud"
          >
            Add Slot
          </button>
        </div>
      )}

      {profile.loadSheddingSlots.length > 0 && (
        <ul className="space-y-2">
          {profile.loadSheddingSlots.map((slot) => (
            <li
              key={slot.id}
              className="flex items-center justify-between rounded-lg bg-surface-muted px-3 py-2 text-sm"
            >
              <span className="text-foreground">
                {DAY_NAMES[slot.day]} · {slot.startTime}–{slot.endTime}
                {slot.label ? ` · ${slot.label}` : ""}
              </span>
              <button
                type="button"
                onClick={() => removeSlot(slot.id)}
                aria-label="Remove this slot"
                className="text-foreground-subtle hover:text-danger"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
