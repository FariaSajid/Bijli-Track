import type { TariffSlab } from "@/lib/types";

// ============================================================================
// EDIT THIS FILE to update anything content/rate-related. No other file
// needs to change for these kinds of updates.
// ============================================================================

export const appInfo = {
  name: "BijliTrack",
  tagline: "Track your units. Beat the 200-unit trap. Never get shocked by your bill again.",
  description:
    "A free, private electricity-usage tracker for Pakistani households. Log your meter readings, see your estimated bill update live, and get warned before you cross into a costlier tariff slab — all stored only on your own device.",
  authorName: "Faria Sajid",
  authorPortfolio: "https://fariasajid.github.io",
  authorGithub: "https://github.com/FariaSajid",
};

// ----------------------------------------------------------------------------
// TARIFF SLABS — SAMPLE RATES, PLEASE UPDATE THESE
// ----------------------------------------------------------------------------
// NEPRA revises electricity rates every 1-3 months (Fuel Price Adjustments),
// and rates differ slightly by DISCO (LESCO/FESCO/IESCO/MEPCO/etc). The
// numbers below are reasonable *placeholders* based on public 2025 tariff
// reporting — NOT guaranteed to match your current bill.
//
// To update: open your latest bill (or check nepra.org.pk / your DISCO's
// site) and replace the `ratePerUnit` values below. minUnits/maxUnits define
// the slab boundaries; you generally shouldn't need to change those unless
// NEPRA changes the slab structure itself.
//
// Note: this only estimates ENERGY charges (units × rate). Your real bill
// also includes fixed/meter charges, GST, electricity duty, TV fee, and the
// Fuel Price Adjustment — all of which vary and are NOT included here.
// ----------------------------------------------------------------------------
export const tariffSlabs: TariffSlab[] = [
  { minUnits: 1, maxUnits: 100, ratePerUnit: 15, label: "1–100 units" },
  { minUnits: 101, maxUnits: 200, ratePerUnit: 22, label: "101–200 units" },
  { minUnits: 201, maxUnits: 300, ratePerUnit: 35, label: "201–300 units" },
  { minUnits: 301, maxUnits: 700, ratePerUnit: 45, label: "301–700 units" },
  { minUnits: 701, maxUnits: Infinity, ratePerUnit: 55, label: "700+ units" },
];

// The big one: 200 units is where "protected" domestic consumers lose their
// discounted rate for the whole month if crossed. This is the threshold the
// app watches closely and warns about.
export const protectedThreshold = 200;

export const keyboardShortcuts = [
  { key: "L", description: "Log a new meter reading (when logged in)" },
  { key: "?", description: "Show this shortcuts panel" },
  { key: "Esc", description: "Close any open dialog" },
];

export const faqs = [
  {
    question: "Is my data safe? Where is it stored?",
    answer:
      "Everything you enter — your consumer number, readings, schedule — is stored only in your own browser's localStorage. Nothing is sent to any server, because this app doesn't have one. That also means your data won't sync across devices, and clearing your browser data will erase it.",
  },
  {
    question: "Is the password protection real security?",
    answer:
      "It's a soft privacy layer, not real security. Your password is hashed (never stored as plain text), but since there's no server to verify against, this mainly stops casual snooping on a shared device — it isn't bank-grade protection. Don't reuse an important password here.",
  },
  {
    question: "How accurate is the estimated bill?",
    answer:
      "It estimates energy charges only (units × your configured slab rate), using Pakistan's real 'whole-slab' billing rule — crossing a slab boundary reprices your entire month's units, not just the extra ones. It does NOT include fixed charges, GST, electricity duty, TV fee, or the Fuel Price Adjustment, all of which vary and add to your real bill.",
  },
  {
    question: "Where does the load-shedding schedule come from?",
    answer:
      "There's no public live feed for this, so you enter your own area's known weekly pattern once, and the app just does the countdown math and reminders from there. If your feeder's schedule changes, update it in your dashboard.",
  },
  {
    question: "I forgot my password. What now?",
    answer:
      "Since there's no backend to verify your identity, 'forgot password' works by simply removing the old password after you confirm — this is safe precisely because your data never leaves your browser in the first place.",
  },
  {
    question: "Can I use this on multiple devices?",
    answer:
      "Each browser/device keeps its own separate copy of your data — there's no sync. If you log in with the same consumer number on another device, it'll start fresh there.",
  },
];
