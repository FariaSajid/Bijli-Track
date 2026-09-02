"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import type { UserProfile } from "@/lib/types";
import { getProfile, saveProfile } from "@/lib/storage";
import { protectedThreshold } from "@/data/config";
import { sendSystemNotification } from "@/lib/notifications";
import { useToast } from "@/components/ToastProvider";
import { UsageSummaryCard } from "./UsageSummaryCard";
import { UsageHistory } from "./UsageHistory";
import { LoadSheddingCard } from "./LoadSheddingCard";
import { NotificationSettings } from "./NotificationSettings";
import { AccountMenu } from "./AccountMenu";
import { LogReadingForm } from "./LogReadingForm";

export function Dashboard({
  consumerNumber,
  onLogout,
}: {
  consumerNumber: string;
  onLogout: () => void;
}) {
  const { showToast } = useToast();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [showLogForm, setShowLogForm] = useState(false);
  const prevUnitsRef = useRef<number | null>(null);

  useEffect(() => {
    // Same hydration-safe pattern — profile data only exists in
    // localStorage, which is only readable after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfile(getProfile(consumerNumber));
  }, [consumerNumber]);

  // Global keyboard shortcut: "L" opens the log-reading form (ignored while typing)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if (isTyping) return;
      if (e.key.toLowerCase() === "l") {
        setShowLogForm(true);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function unitsUsed(p: UserProfile): number {
    if (!p.baseline) return 0;
    const latest = p.readings[p.readings.length - 1];
    if (!latest) return 0;
    return Math.max(0, Math.round((latest.value - p.baseline.value) * 10) / 10);
  }

  function handleUpdate(updated: UserProfile) {
    const before = prevUnitsRef.current;
    const after = unitsUsed(updated);

    saveProfile(updated);
    setProfile(updated);

    if (updated.notificationsEnabled && before !== null) {
      const remaining = protectedThreshold - after;
      const wasAboveThreshold = before >= protectedThreshold;
      const nowAboveThreshold = after >= protectedThreshold;

      if (!wasAboveThreshold && nowAboveThreshold) {
        const msg = `You've crossed ${protectedThreshold} units — your WHOLE month is now billed at the higher rate.`;
        showToast(msg, "error");
        sendSystemNotification("BijliTrack: Threshold crossed", msg);
      } else if (
        !nowAboveThreshold &&
        remaining <= updated.notifyBeforeUnits &&
        remaining > 0
      ) {
        const msg = `Only ${remaining} units left before you hit ${protectedThreshold} and your rate jumps.`;
        showToast(msg, "warning");
        sendSystemNotification("BijliTrack: Approaching threshold", msg);
      }
    }

    prevUnitsRef.current = after;
  }

  if (!profile) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-8 text-center text-foreground-muted">
        Loading your dashboard...
      </div>
    );
  }

  const currentUnits = unitsUsed(profile);
  if (prevUnitsRef.current === null) prevUnitsRef.current = currentUnits;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
            Welcome back, {profile.name.split(" ")[0]}
          </h1>
          <p className="text-sm text-foreground-muted">Consumer #{profile.consumerNumber}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setShowLogForm(true)}
            className="flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-cloud transition-transform hover:scale-105"
          >
            <Plus className="h-4 w-4" />
            Log Reading
          </button>
          <AccountMenu profile={profile} onSave={handleUpdate} onLogout={onLogout} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6 lg:col-span-2">
          <UsageSummaryCard unitsUsed={currentUnits} />
        </div>
        <UsageHistory readings={profile.readings} />
        <LoadSheddingCard profile={profile} onSave={handleUpdate} />
        <div className="lg:col-span-2">
          <NotificationSettings profile={profile} onSave={handleUpdate} />
        </div>
      </div>

      {showLogForm && (
        <LogReadingForm profile={profile} onClose={() => setShowLogForm(false)} onSave={handleUpdate} />
      )}
    </div>
  );
}
