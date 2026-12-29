import type { Metadata } from "next";
import { SiteLayout } from "@/components/layout/site-layout";
import { metadata as shared } from "@/lib/metadata";
import NotFound from "./(site)/not-found";

// The app has several root layouts, so the page for unknown addresses (out/404.html) brings its own

export { viewport } from "@/lib/metadata";
export const metadata: Metadata = {
  ...shared,
  title: "Page not found | Prisma",
  description: "This page does not exist.",
};

export default function GlobalNotFound() {
  return (
    <SiteLayout>
      <NotFound />
    </SiteLayout>
  );
}
