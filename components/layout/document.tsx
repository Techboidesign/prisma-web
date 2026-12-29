import type { ReactNode } from "react";
import { themeScript } from "@/lib/theme";
import { PageEffects } from "../effects/page-effects";
import { Gradients } from "../illustrations/gradients";
import { LogoShape } from "./logo";
import "@/styles/globals.css";

/** The <html> of every page. The site, Prisma ORM and the design system each have their own layout on top of it. */
export function Document({ children, product }: { children: ReactNode; product?: "orm" }) {
  return (
    <html lang="en" data-theme="dark" data-product={product} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/mona.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Gradients />
        <LogoShape />
        {children}
        <PageEffects />
      </body>
    </html>
  );
}
