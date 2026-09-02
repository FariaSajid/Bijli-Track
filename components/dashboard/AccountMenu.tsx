"use client";

import { useState } from "react";
import { Settings, RefreshCw, LogOut, Trash2, Lock, X } from "lucide-react";
import type { UserProfile } from "@/lib/types";
import { hashPassword } from "@/lib/crypto";
import { deleteProfile, setActiveConsumerNumber } from "@/lib/storage";
import { useToast } from "@/components/ToastProvider";

export function AccountMenu({
  profile,
  onSave,
  onLogout,
}: {
  profile: UserProfile;
  onSave: (updated: UserProfile) => void;
  onLogout: () => void;
}) {
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  function startNewCycle() {
    const lastReading = profile.readings[profile.readings.length - 1];
    if (!lastReading) {
      showToast("Log at least one reading first.", "error");
      return;
    }
    onSave({ ...profile, baseline: lastReading });
    showToast("New billing cycle started from your latest reading.", "success");
    setOpen(false);
  }

  async function updatePassword() {
    const hash = newPassword ? await hashPassword(newPassword) : null;
    onSave({ ...profile, passwordHash: hash });
    showToast(newPassword ? "Password updated." : "Password removed.", "success");
    setShowPasswordForm(false);
    setNewPassword("");
  }

  function handleLogout() {
    setActiveConsumerNumber(null);
    onLogout();
  }

  function handleDelete() {
    deleteProfile(profile.consumerNumber);
    setActiveConsumerNumber(null);
    showToast("Profile deleted.", "info");
    onLogout();
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Account settings"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground hover:border-accent"
      >
        <Settings className="h-4 w-4" />
        {profile.name}
      </button>

      {open && (
        <div className="absolute right-0 top-full z-40 mt-2 w-72 rounded-2xl border border-border bg-surface p-2 shadow-lg">
          <div className="border-b border-border px-3 py-2">
            <p className="text-sm font-medium text-foreground">{profile.name}</p>
            <p className="text-xs text-foreground-subtle">Consumer #{profile.consumerNumber}</p>
          </div>

          <button
            type="button"
            onClick={startNewCycle}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-foreground hover:bg-surface-muted"
          >
            <RefreshCw className="h-4 w-4 text-foreground-subtle" />
            Start New Billing Cycle
          </button>

          <button
            type="button"
            onClick={() => setShowPasswordForm((v) => !v)}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-foreground hover:bg-surface-muted"
          >
            <Lock className="h-4 w-4 text-foreground-subtle" />
            {profile.passwordHash ? "Change / Remove Password" : "Set a Password"}
          </button>

          {showPasswordForm && (
            <div className="space-y-2 px-3 pb-2">
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password (blank to remove)"
                className="w-full rounded-lg border border-border bg-surface px-2 py-1.5 text-sm text-foreground outline-none focus:border-accent"
              />
              <button
                type="button"
                onClick={updatePassword}
                className="w-full rounded-lg bg-navy px-3 py-1.5 text-sm font-medium text-cloud"
              >
                Save
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-foreground hover:bg-surface-muted"
          >
            <LogOut className="h-4 w-4 text-foreground-subtle" />
            Log Out / Switch Account
          </button>

          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm text-danger hover:bg-danger-bg"
          >
            <Trash2 className="h-4 w-4" />
            Delete Profile
          </button>
        </div>
      )}

      {showDeleteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4"
          onClick={() => setShowDeleteConfirm(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-surface p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-foreground">Delete profile?</h3>
              <button onClick={() => setShowDeleteConfirm(false)} aria-label="Close">
                <X className="h-5 w-5 text-foreground-subtle" />
              </button>
            </div>
            <p className="mb-5 text-sm text-foreground-muted">
              This permanently removes all your readings and settings from this browser. This
              can&apos;t be undone.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-danger px-4 py-2.5 text-sm font-medium text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
