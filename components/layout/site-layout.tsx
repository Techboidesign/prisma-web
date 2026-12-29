import type { ReactNode } from "react";
import { Document } from "./document";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Header, page and footer. */
export function SiteLayout({ children, product }: { children: ReactNode; product?: "orm" }) {
  return (
    <Document product={product}>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </Document>
  );
}
