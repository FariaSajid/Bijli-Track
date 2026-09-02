"use client";

import { useEffect, useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";
import { ShortcutsModal } from "@/components/ShortcutsModal";
import { Dashboard } from "@/components/dashboard/Dashboard";
import { getActiveConsumerNumber } from "@/lib/storage";

export default function Home() {
  const [activeConsumer, setActiveConsumer] = useState<string | null>(null);
  const [checkedStorage, setCheckedStorage] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);

  useEffect(() => {
    // localStorage only exists client-side, so the active session can only
    // be read after mount — this is the standard hydration-safe pattern.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveConsumer(getActiveConsumerNumber());
    setCheckedStorage(true);
  }, []);

  const handleAuthSuccess = useCallback(() => {
    setActiveConsumer(getActiveConsumerNumber());
  }, []);

  const handleLogout = useCallback(() => {
    setActiveConsumer(null);
  }, []);

  // Global "?" shortcut to open the shortcuts help modal (ignored while typing)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if (isTyping) return;
      if (e.key === "?") setShowShortcuts(true);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isLoggedIn = !!activeConsumer;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header isLoggedIn={isLoggedIn} onShowShortcuts={() => setShowShortcuts(true)} />

      <main id="main-content">
        {!checkedStorage ? null : isLoggedIn ? (
          <div className="mx-auto max-w-6xl px-6 py-10">
            <Dashboard consumerNumber={activeConsumer!} onLogout={handleLogout} />
          </div>
        ) : (
          <>
            <Hero onAuthSuccess={handleAuthSuccess} />
            <HowItWorks />
            <FAQSection />
          </>
        )}
      </main>

      <Footer />
      <BackToTop />
      {showShortcuts && <ShortcutsModal onClose={() => setShowShortcuts(false)} />}
    </>
  );
}
