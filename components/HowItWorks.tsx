import { UserPlus, Gauge, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create your profile",
    description: "Enter your consumer number and (optionally) a password. Everything stays on your device.",
  },
  {
    icon: Gauge,
    title: "Log your meter reading",
    description: "Check your meter every few days and log the number — takes 10 seconds.",
  },
  {
    icon: TrendingUp,
    title: "Track & get warned",
    description: "Watch your estimated bill update live, and get notified before you cross a costlier slab.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-border bg-surface-muted px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-medium text-accent-strong">How it works</p>
        <h2 className="font-display text-3xl font-semibold text-foreground">
          Three steps, no signup hassle
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="rounded-2xl border border-border bg-surface p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-cloud">
                <step.icon className="h-5 w-5" />
              </div>
              <p className="mb-1 text-xs font-medium text-foreground-subtle">Step {i + 1}</p>
              <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
