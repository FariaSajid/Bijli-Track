# BijliTrack — Electricity Unit & Bill Tracker for Pakistan

A free, private electricity-usage tracker built with React, Next.js, TypeScript,
and Tailwind CSS. Log your meter readings, see your estimated bill update live,
and get warned **before** you cross into a costlier tariff slab.

No backend, no database — everything is stored only in your own browser's
localStorage (Static Site Generation, deploys anywhere).

## ⚡ Key Features

- **Consumer-number login** — no email/signup, just your electricity consumer
  number (optional password, stored as a SHA-256 hash, never plain text)
- **Live bill estimate** using Pakistan's real *"whole-slab"* billing rule —
  crossing a slab boundary reprices your **entire month**, not just the extra
  units, and the app warns you before it happens
- **200-unit threshold warnings** — in-app toast + optional browser
  notification as you approach the protected-consumer threshold
- **Load-shedding countdown** — enter your area's known weekly outage pattern
  once, get a live "next outage in Xh Ym" countdown
- **Usage history** with a simple built-in trend chart
- Sticky header, mobile menu, back-to-top, skip-to-content, keyboard shortcuts
  (`L` to log a reading, `?` for shortcuts help), expandable FAQs, toast
  notifications, password visibility toggle

## 🔴 Important Honesty Notes (please read)

1. **Tariff rates are sample placeholders.** NEPRA revises electricity rates
   every 1–3 months, and rates differ slightly by DISCO (LESCO/FESCO/IESCO/
   etc). Open `data/config.ts` and update `tariffSlabs` to match your actual
   latest bill for an accurate estimate.
2. **The bill estimate covers energy charges only** (units × rate). Your real
   bill also includes fixed/meter charges, GST, electricity duty, TV fee, and
   the Fuel Price Adjustment — none of which are modeled here.
3. **The password is a soft privacy layer, not real security.** There's no
   server to verify against, so this mainly deters casual snooping on a
   shared device. Don't reuse an important password.
4. **The load-shedding schedule is self-entered**, not pulled from a live
   feed (no public API exists for this), so it's only as accurate as what
   you input.
5. **Data lives only in this browser.** Clearing browser data, or opening
   the site on a different device, means a fresh start — there's no sync.

## 🖊️ Editing content

Almost everything editable lives in **`data/config.ts`**:
- `appInfo` — name, tagline, description, author/credit links
- `tariffSlabs` — the per-unit rates and slab boundaries (**update this!**)
- `faqs` — the FAQ section content
- `keyboardShortcuts` — the shortcuts shown in the help modal

## 🚀 Running locally

```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## 📦 Building

```bash
npm run build
```
Static files are generated in the `out/` folder.

## 🌐 Deploying

Push to GitHub, then import the repo on [Vercel](https://vercel.com) or
[Netlify](https://netlify.com) — both auto-detect the Next.js static export
and deploy with zero configuration.

## 🛠️ Tech Stack

React · Next.js (App Router, Static Export) · TypeScript · Tailwind CSS ·
lucide-react · Web Crypto API (password hashing) · Browser Notification API

---

Built by Faria Sajid as a practice project — not an official utility or DISCO
tool.
