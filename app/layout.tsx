import type { Metadata } from "next";
import { ToastProvider } from "@/components/ToastProvider";
import { appInfo } from "@/data/config";
import "./globals.css";

const siteUrl = "https://bijlitrack.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${appInfo.name} — Electricity Unit & Bill Tracker for Pakistan`,
  description: appInfo.description,
  keywords: [
    "electricity bill tracker Pakistan",
    "LESCO units calculator",
    "Pakistan electricity slab rates",
    "200 units electricity Pakistan",
    "load shedding schedule tracker",
    "bijli bill calculator",
    "WAPDA units tracker",
    "electricity bill estimator Pakistan",
  ],
  authors: [{ name: appInfo.authorName, url: appInfo.authorPortfolio }],
  creator: appInfo.authorName,
  applicationName: appInfo.name,
  category: "Utilities",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${appInfo.name} — Electricity Unit & Bill Tracker`,
    description: appInfo.tagline,
    siteName: appInfo.name,
    locale: "en_PK",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${appInfo.name} — track your electricity units and beat the 200-unit trap`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${appInfo.name} — Electricity Unit & Bill Tracker`,
    description: appInfo.tagline,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon-32.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        {/* Google Fonts loaded via plain <link> tags rather than next/font/google —
            avoids a known Turbopack font-resolution bug, and React 19 auto-hoists
            these tags into <head> regardless of where they're rendered. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
