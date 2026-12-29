import type { ReactNode } from "react";
import { SiteLayout } from "@/components/layout/site-layout";

export { metadata, viewport } from "@/lib/metadata";

/** Prisma ORM is a product of its own: indigo in place of teal. */
export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout product="orm">{children}</SiteLayout>;
}
