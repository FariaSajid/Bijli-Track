"use client";

import { useEffect } from "react";
import { X, Keyboard } from "lucide-react";
import { keyboardShortcuts } from "@/data/config";

export function ShortcutsModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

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
            <Keyboard className="h-5 w-5 text-accent-strong" />
            <h3 className="font-display text-lg font-semibold text-foreground">
              Keyboard Shortcuts
            </h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close">
            <X className="h-5 w-5 text-foreground-subtle" />
          </button>
        </div>
        <ul className="space-y-3">
          {keyboardShortcuts.map((s) => (
            <li key={s.key} className="flex items-center justify-between text-sm">
              <span className="text-foreground-muted">{s.description}</span>
              <kbd className="rounded-md border border-border bg-surface-muted px-2 py-1 font-mono text-xs text-foreground">
                {s.key}
              </kbd>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
