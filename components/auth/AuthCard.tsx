"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeOff, LogIn, User, Lock, ArrowRight } from "lucide-react";
import { getProfile, saveProfile, createEmptyProfile, setActiveConsumerNumber } from "@/lib/storage";
import { hashPassword, verifyPassword } from "@/lib/crypto";
import { useToast } from "@/components/ToastProvider";

export function AuthCard({ onSuccess }: { onSuccess: () => void }) {
  const { showToast } = useToast();
  const [consumerNumber, setConsumerNumber] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isExistingUser, setIsExistingUser] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleConsumerNumberBlur() {
    const trimmed = consumerNumber.trim();
    if (!trimmed) {
      setIsExistingUser(null);
      return;
    }
    const existing = getProfile(trimmed);
    setIsExistingUser(!!existing);
    if (existing) setName(existing.name);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedConsumer = consumerNumber.trim();

    if (!trimmedConsumer) {
      showToast("Please enter your consumer number.", "error");
      return;
    }

    setIsSubmitting(true);
    try {
      const existing = getProfile(trimmedConsumer);

      if (existing) {
        // LOGIN flow
        if (existing.passwordHash) {
          if (!password) {
            showToast("This profile has a password — please enter it.", "error");
            setIsSubmitting(false);
            return;
          }
          const valid = await verifyPassword(password, existing.passwordHash);
          if (!valid) {
            showToast("Incorrect password.", "error");
            setIsSubmitting(false);
            return;
          }
        }
        setActiveConsumerNumber(trimmedConsumer);
        showToast(`Welcome back, ${existing.name}!`, "success");
        onSuccess();
      } else {
        // REGISTER flow
        if (!name.trim()) {
          showToast("Please enter your name.", "error");
          setIsSubmitting(false);
          return;
        }
        if (password && password !== confirmPassword) {
          showToast("Passwords don't match.", "error");
          setIsSubmitting(false);
          return;
        }

        const passwordHash = password ? await hashPassword(password) : null;
        const newProfile = createEmptyProfile(trimmedConsumer, name.trim(), passwordHash);
        saveProfile(newProfile);
        setActiveConsumerNumber(trimmedConsumer);
        showToast(`Welcome, ${name}! Your profile has been created.`, "success");
        onSuccess();
      }
    } catch {
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-surface p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cloud">
          <LogIn className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isExistingUser === false ? "Create your profile" : "Log in / Sign up"}
          </h2>
          <p className="text-sm text-foreground-muted">
            Use your electricity consumer number
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="consumerNumber" className="mb-1.5 block text-sm font-medium text-foreground">
            Consumer Number
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle" />
            <input
              id="consumerNumber"
              required
              value={consumerNumber}
              onChange={(e) => setConsumerNumber(e.target.value)}
              onBlur={handleConsumerNumberBlur}
              placeholder="e.g. 1234567890123"
              inputMode="numeric"
              suppressHydrationWarning
              className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-3 text-foreground outline-none focus:border-accent"
            />
          </div>
          <p className="mt-1 text-xs text-foreground-subtle">
            Found on your electricity bill (reference/consumer number).
          </p>
        </div>

        {isExistingUser === false && (
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
              Your Name
            </label>
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ayesha Khan"
              suppressHydrationWarning
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-foreground outline-none focus:border-accent"
            />
          </div>
        )}

        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
            Password {isExistingUser === false && <span className="font-normal text-foreground-subtle">(optional)</span>}
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground-subtle" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              suppressHydrationWarning
              className="w-full rounded-xl border border-border bg-surface py-2.5 pl-10 pr-10 text-foreground outline-none focus:border-accent"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-subtle hover:text-foreground"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {isExistingUser === false && password && (
          <div>
            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-foreground">
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              suppressHydrationWarning
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-foreground outline-none focus:border-accent"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          suppressHydrationWarning
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-navy px-6 py-3 font-medium text-cloud transition-transform hover:scale-[1.02] disabled:opacity-60"
        >
          {isExistingUser === false ? "Create Profile" : "Continue"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
