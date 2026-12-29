"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { href, type LinkTarget } from "@/lib/links";
import { SiteLink, type SiteLinkProps } from "../ui/site-link";

const isCurrent = (pathname: string, to: LinkTarget) => {
  if (!to) return false;
  const address = href(to);
  return address === "/" ? pathname === "/" : pathname === address || pathname.startsWith(`${address}/`);
};

/** A menu link that knows when its page, or a page below it, is open. */
export function NavLink({ to, ...rest }: SiteLinkProps) {
  const current = isCurrent(usePathname(), to);
  return <SiteLink to={to} aria-current={current ? "page" : undefined} {...rest} />;
}

type MenuGroupProps = { title: ReactNode; pages: LinkTarget[]; fallback?: boolean; step: number; children: ReactNode };

/** A group in the phone menu. The group of the current page starts open, or the `fallback` group when no group has it. */
export function MenuGroup({ title, pages, fallback, step, children }: MenuGroupProps) {
  const pathname = usePathname();
  const open = pages.some((page) => isCurrent(pathname, page)) !== Boolean(fallback);
  return (
    <details
      className="menu__group"
      name="menu"
      style={{ "--i": step } as React.CSSProperties}
      open={open}
      key={pathname}
    >
      <summary className="menu__title">{title}</summary>
      <div className="menu__items">{children}</div>
    </details>
  );
}
