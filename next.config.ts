import type { NextConfig } from "next";

// Every page is written to out/ as plain HTML at build time, so Netlify serves files and there is no server to run.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // the pictures are already sized and stored as WebP
};

export default config;
