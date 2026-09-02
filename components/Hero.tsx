import Image from "next/image";
import { Zap, ShieldCheck, TrendingDown } from "lucide-react";
import { appInfo } from "@/data/config";
import { AuthCard } from "@/components/auth/AuthCard";

export function Hero({ onAuthSuccess }: { onAuthSuccess: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-20 pt-16 md:pt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-slate/10 blur-3xl"
      />
      <div className="mx-auto grid max-w-6xl items-start gap-14 md:grid-cols-2">
        <div>
          <Image src="/logo.svg" alt={`${appInfo.name} logo`} width={56} height={56} priority className="mb-6" />
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-info-bg px-4 py-1.5 text-xs font-medium text-info">
            <Zap className="h-3.5 w-3.5" />
            Built for Pakistani households
          </span>
          <h1 className="font-display text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            {appInfo.name}
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-foreground-muted">
            {appInfo.tagline}
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-start gap-3">
              <TrendingDown className="mt-0.5 h-5 w-5 shrink-0 text-accent-strong" />
              <span className="text-sm text-foreground-muted">
                See your estimated bill update live as you log meter readings — and get
                warned before crossing into a costlier slab.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Zap className="mt-0.5 h-5 w-5 shrink-0 text-accent-strong" />
              <span className="text-sm text-foreground-muted">
                Set your area&apos;s load-shedding pattern once, get a live countdown to the
                next outage.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-strong" />
              <span className="text-sm text-foreground-muted">
                No account, no server — everything stays only on your own device.
              </span>
            </li>
          </ul>
        </div>

        <AuthCard onSuccess={onAuthSuccess} />
      </div>
    </section>
  );
}
