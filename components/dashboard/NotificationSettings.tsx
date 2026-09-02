"use client";

import { Bell, BellOff } from "lucide-react";
import type { UserProfile } from "@/lib/types";
import { requestNotificationPermission, isNotificationSupported } from "@/lib/notifications";
import { useToast } from "@/components/ToastProvider";

export function NotificationSettings({
  profile,
  onSave,
}: {
  profile: UserProfile;
  onSave: (updated: UserProfile) => void;
}) {
  const { showToast } = useToast();

  async function handleToggle() {
    if (!profile.notificationsEnabled) {
      if (!isNotificationSupported()) {
        showToast("Your browser doesn't support notifications.", "error");
        return;
      }
      const granted = await requestNotificationPermission();
      if (!granted) {
        showToast("Notification permission was denied.", "warning");
        return;
      }
      showToast("Notifications enabled!", "success");
    }
    onSave({ ...profile, notificationsEnabled: !profile.notificationsEnabled });
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cloud">
            {profile.notificationsEnabled ? <Bell className="h-5 w-5" /> : <BellOff className="h-5 w-5" />}
          </div>
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">Notifications</h2>
            <p className="text-sm text-foreground-muted">
              Get alerted before you hit the 200-unit threshold and before scheduled outages
            </p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={profile.notificationsEnabled}
          onClick={handleToggle}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
            profile.notificationsEnabled ? "bg-navy" : "bg-silver"
          }`}
        >
          <span
            className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform ${
              profile.notificationsEnabled ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {profile.notificationsEnabled && (
        <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
          <label htmlFor="notifyThreshold" className="text-sm text-foreground-muted">
            Notify me when within
          </label>
          <input
            id="notifyThreshold"
            type="number"
            min={1}
            max={100}
            value={profile.notifyBeforeUnits}
            onChange={(e) =>
              onSave({ ...profile, notifyBeforeUnits: Math.max(1, Number(e.target.value)) })
            }
            className="w-16 rounded-lg border border-border bg-surface px-2 py-1 text-sm text-foreground outline-none focus:border-accent"
          />
          <span className="text-sm text-foreground-muted">units of the threshold</span>
        </div>
      )}
    </div>
  );
}
