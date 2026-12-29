import type { ReactNode } from "react";
import { SiteLayout } from "@/components/layout/site-layout";

export { metadata, viewport } from "@/lib/metadata";

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout>{children}</SiteLayout>;
}
