import { Github, Globe } from "lucide-react";
import { appInfo } from "@/data/config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy px-6 py-10 text-cloud">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <p className="font-display text-lg font-semibold">{appInfo.name}</p>
            <p className="mt-1 text-sm text-silver">
              Built by {appInfo.authorName} — a practice project, not an official utility tool.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={appInfo.authorPortfolio}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Portfolio"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate text-silver transition-colors hover:border-cloud hover:text-cloud"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href={appInfo.authorGithub}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate text-silver transition-colors hover:border-cloud hover:text-cloud"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
        <p className="mt-6 border-t border-slate pt-6 text-xs text-silver">
          Tariff rates shown are sample estimates and may not match your current DISCO
          bill — always verify against your latest bill. This tool estimates energy
          charges only and does not include taxes, fixed charges, or fuel price
          adjustments.
        </p>
      </div>
    </footer>
  );
}
