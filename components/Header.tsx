"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Keyboard } from "lucide-react";
import { appInfo } from "@/data/config";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export function Header({
  isLoggedIn,
  onShowShortcuts,
}: {
  isLoggedIn: boolean;
  onShowShortcuts: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
          <Image src="/logo.svg" alt={`${appInfo.name} logo`} width={32} height={32} priority />
          {appInfo.name}
        </a>

        {!isLoggedIn && (
          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-foreground-muted transition-colors hover:text-accent-strong"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onShowShortcuts}
            aria-label="Keyboard shortcuts"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground-muted hover:border-accent-strong hover:text-accent-strong"
          >
            <Keyboard className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-6 py-4 md:hidden">
          {!isLoggedIn &&
            links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-foreground-muted hover:bg-surface-muted hover:text-accent-strong"
              >
                {link.label}
              </a>
            ))}
          <button
            type="button"
            onClick={() => {
              onShowShortcuts();
              setOpen(false);
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-3 text-left text-sm text-foreground-muted hover:bg-surface-muted"
          >
            <Keyboard className="h-4 w-4" />
            Keyboard shortcuts
          </button>
        </div>
      )}
    </header>
  );
}
