import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://prisma-web-prototype.netlify.app"),
  icons: { icon: { url: "/img/favicon.svg", type: "image/svg+xml" } },
};
export const viewport: Viewport = { themeColor: "#030712" };
