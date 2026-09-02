import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static Site Generation — the whole app compiles to plain HTML/CSS/JS.
  // Everything here runs client-side anyway (no backend), so this deploys
  // cleanly to Vercel, Netlify, or GitHub Pages.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
