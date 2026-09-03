import type { TariffSlab } from "@/lib/types";

// ============================================================================
// EDIT THIS FILE to update anything content/rate-related. No other file
// needs to change for these kinds of updates.
// ============================================================================

export const appInfo = {
  name: "BijliTrack",
  tagline: "Track your units. Beat the 200-unit trap. Never get shocked by your bill again.",
  description:
    "A free, private electricity-usage tracker for Pakistani households. Log your meter readings, see your estimated bill update live, and get warned before you cross into a costlier tariff slab, all stored only on your own device.",
  authorName: "Faria Sajid",
  authorPortfolio: "https://faria-portfolio-qcj90r90j-faria5.vercel.app/",
  authorGithub: "https://github.com/FariaSajid",
};

// ----------------------------------------------------------------------------
// TARIFF SLABS
// ----------------------------------------------------------------------------
// The 101-200 rate below is calibrated directly from a real IESCO bill
// (134 units → Rs 1,496.34 energy cost ⇒ ~Rs 11.17/unit). The other slabs
// are estimates extrapolated from that single data point and typical
// published slab ratios — they have NOT been verified against a real bill
// yet. If you have a bill from a month where usage crossed 200+ units,
// recalibrate those rates the same way: (Cost of Electricity ÷ Units).
//
// NEPRA revises rates every 1-3 months (Fuel Price Adjustments), and rates
// differ slightly by DISCO (LESCO/FESCO/IESCO/MEPCO/etc) and by consumer
// category (Protected vs Unprotected). Always cross-check against your
// latest bill's "Cost of Electricity" line before trusting this for real
// decisions.
//
// Note: this only estimates ENERGY charges (units × rate) plus the fixed
// monthly charge below. Your real bill also includes GST, electricity duty,
// TV fee, and the Fuel Price Adjustment — all of which vary and are NOT
// included here.
// ----------------------------------------------------------------------------
export const tariffSlabs: TariffSlab[] = [
  { minUnits: 1, maxUnits: 100, ratePerUnit: 9, label: "1–100 units" },
  { minUnits: 101, maxUnits: 200, ratePerUnit: 11.17, label: "101–200 units" }, // calibrated from real bill
  { minUnits: 201, maxUnits: 300, ratePerUnit: 16, label: "201–300 units" },
  { minUnits: 301, maxUnits: 700, ratePerUnit: 20, label: "301–700 units" },
  { minUnits: 701, maxUnits: Infinity, ratePerUnit: 24, label: "700+ units" },
];

// A flat charge that appears on (almost) every bill regardless of units
// used — e.g. IESCO's "Fixed Charges" line was Rs 600 on the reference
// bill. This is added on top of the energy estimate to get closer to the
// real "payable" total. Update this from your own bill's "Fixed Charges"
// line if it differs.
export const fixedMonthlyCharges = 600;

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
      "Everything you enter: your consumer number, readings, schedule is stored only in your own browser's localStorage. Nothing is sent to any server, because this app doesn't have one. That also means your data won't sync across devices, and clearing your browser data will erase it.",
  },
  {
    question: "Is the password protection real security?",
    answer:
      "It's a soft privacy layer, not real security. Your password is hashed (never stored as plain text), but since there's no server to verify against, this mainly stops casual snooping on a shared device, it isn't bank-grade protection. Don't reuse an important password here.",
  },
  {
    question: "How accurate is the estimated bill?",
    answer:
      "It estimates energy charges (units × your configured slab rate, using Pakistan's real 'whole-slab' billing rule, crossing a slab boundary reprices your entire month's units, not just the extra ones) plus a fixed monthly charge. It does NOT include GST, electricity duty, TV fee, or the Fuel Price Adjustment, all of which vary and add to your real bill.",
  },
  {
    question: "Where does the load-shedding schedule come from?",
    answer:
      "There's no public live feed for this, so you enter your own area's known weekly pattern once, and the app just does the countdown math and reminders from there. If your feeder's schedule changes, update it in your dashboard.",
  },
  {
    question: "I forgot my password. What now?",
    answer:
      "Since there's no backend to verify your identity, 'forgot password' works by simply removing the old password after you confirm this is safe precisely because your data never leaves your browser in the first place.",
  },
  {
    question: "Can I use this on multiple devices?",
    answer:
      "Each browser/device keeps its own separate copy of your data so there's no sync. If you log in with the same consumer number on another device, it'll start fresh there.",
  },
];