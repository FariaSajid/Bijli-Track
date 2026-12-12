# ⚡ BijliTrack — Electricity Unit & Bill Tracker for Pakistan

A free, private electricity-usage tracker built with **React, Next.js, TypeScript, and Tailwind CSS**. Log your meter readings, see your estimated bill update live, and get warned **before** you cross into a costlier tariff slab.

No backend, no database everything is stored only in your own browser's `localStorage` (Static Site Generation, deploys anywhere).

---

## 📋 About the Project

BijliTrack is a privacy-first web app that helps Pakistani households keep an eye on their electricity consumption and estimated bill. Instead of waiting for a shocking monthly bill, users log their meter readings over time and instantly see how their usage translates into rupees including a warning when they're about to cross the **200-unit protected-consumer threshold** or jump into a higher tariff slab.

Because there's no backend, all data stays in the user's own browser. The app is a practice project, not an official utility or DISCO tool.

---

## ⚡ Key Features

- **🔑 Consumer-number login** — No email or signup; just your electricity consumer number (optional password, stored as a SHA-256 hash, never plain text).
- **📊 Live bill estimate** — Uses Pakistan's real *"whole-slab"* billing rule: crossing a slab boundary reprices your **entire month**, not just the extra units and the app warns you before it happens.
- **⚠️ 200-unit threshold warnings** — In-app toast + optional browser notification as you approach the protected-consumer threshold.
- **🕒 Load-shedding countdown** — Enter your area's known weekly outage pattern once, then get a live "next outage in Xh Ym" countdown.
- **📈 Usage history** — With a simple built-in trend chart.
- **🎛️ Polished UX** — Sticky header, mobile menu, back-to-top, skip-to-content, keyboard shortcuts (`L` to log a reading, `?` for shortcuts help), expandable FAQs, toast notifications, and a password visibility toggle.

---

## 🔴 Important Honesty Notes

Please read these before relying on the estimates:

1. **Tariff rates are sample placeholders.** NEPRA revises electricity rates every 1–3 months, and rates differ slightly by DISCO (LESCO/FESCO/IESCO/etc.). Open `data/config.ts` and update `tariffSlabs` to match your actual latest bill for an accurate estimate.
2. **The bill estimate covers energy charges only** (units × rate). Your real bill also includes fixed/meter charges, GST, electricity duty, TV fee, and the Fuel Price Adjustment none of which are modeled here.
3. **The password is a soft privacy layer, not real security.** There's no server to verify against, so this mainly deters casual snooping on a shared device. Don't reuse an important password.
4. **The load-shedding schedule is self-entered**, not pulled from a live feed (no public API exists for this), so it's only as accurate as what you input.
5. **Data lives only in this browser.** Clearing browser data, or opening the site on a different device, means a fresh start there's no sync.

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **React** | Component-based UI |
| **Next.js (App Router, Static Export)** | Framework, routing, and static site generation |
| **TypeScript** | Type-safe code |
| **Tailwind CSS** | Styling and responsive design |
| **lucide-react** | Icon library |
| **Web Crypto API** | SHA-256 password hashing |
| **Browser Notification API** | Optional threshold alerts |

---

## 📂 Project Structure

```
Bijli-Track/
│
├── app/                # Next.js App Router pages and layouts
├── components/         # Reusable React UI components
├── data/               # Editable content & configuration (config.ts)
├── lib/                # Calculation and helper logic
├── public/             # Static assets
├── next.config.ts      # Next.js configuration (static export)
├── tsconfig.json       # TypeScript configuration
├── postcss.config.mjs  # PostCSS / Tailwind configuration
├── eslint.config.mjs   # ESLint configuration
├── package.json        # Dependencies and scripts
└── README.md           # Project documentation
```

---

## 🖊️ Editing Content

Almost everything editable lives in **`data/config.ts`**:

- `appInfo` — name, tagline, description, author/credit links
- `tariffSlabs` — the per-unit rates and slab boundaries (**update this!**)
- `faqs` — the FAQ section content
- `keyboardShortcuts` — the shortcuts shown in the help modal

---

## 🚀 Running Locally

### Prerequisites

- **Node.js** (v18 or later recommended) and **npm**

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/FariaSajid/Bijli-Track.git
   cd Bijli-Track
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building

To generate a static production build:

```bash
npm run build
```

Static files are generated in the `out/` folder, ready to be hosted anywhere.

---

## 🌐 Deploying

Push to GitHub, then import the repo on **Vercel** or **Netlify**, both auto-detect the Next.js static export and deploy with zero configuration. Any static host (GitHub Pages, Cloudflare Pages, etc.) can serve the `out/` folder as well.

---

## 🎮 Usage

1. **Log in** with your electricity consumer number (optionally set a password).
2. **Log a meter reading** press `L` or use the button.
3. Watch your **estimated bill update live**, along with any slab or 200-unit warnings.
4. **Enter your area's load-shedding schedule** to see a countdown to the next outage.
5. Review your **usage history** and trend chart over time.
6. Press `?` anytime to view keyboard shortcuts.

---

## 🔮 Possible Future Improvements

- Add support for multiple DISCOs with per-company tariff presets.
- Include fixed charges, GST, and Fuel Price Adjustment in the estimate.
- Add CSV export/import for readings (with optional data portability).
- Provide an optional cloud sync/backup for multi-device use.
- Add more detailed analytics (daily averages, projected month-end bill).

---

## 👩‍💻 Author

**Faria Sajid**
- GitHub: [@FariaSajid](https://github.com/FariaSajid)

Built as a practice project not an official utility or DISCO tool.

---

## ⭐ Show Your Support

If you found this project useful or interesting, please consider giving it a ⭐ on GitHub!

---

*Know your units. Dodge the bill shock.* ⚡
```

This README is built directly from the repository's existing content, including its features, honest disclaimers, tech stack, and file structure. Since the repo already has a solid `README.md`, this version reorganizes it into a more visually structured format with emojis, tables, and clear sections you can use it as a replacement or keep the original. The project structure section reflects the actual folders shown in the repo listing (`app/`, `components/`, `data/`, `lib/`, `public/`).
