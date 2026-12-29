import type { NextConfig } from "next";

// Every page is written to out/ as plain HTML at build time, so Netlify serves files and there is no server to run.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // the pictures are already sized and stored as WebP
  experimental: { globalNotFound: true }, // app/global-not-found.tsx: there is no single root layout to put a 404 in
};

export default config;
