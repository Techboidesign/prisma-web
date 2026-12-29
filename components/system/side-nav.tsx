"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { LINKS } from "@/lib/links";
import { slug } from "@/lib/slug";

const KEY = "system-nav";

export type NavGroup = { title: string; icon: ReactNode; links: { name: string; href: string }[] };

type SideNavProps = { overviewIcon: ReactNode; groups: NavGroup[]; children: ReactNode };

/** Every page of the design system. It keeps its scroll place between pages, which CSS can't do. */
export function SideNav({ overviewIcon, groups, children }: SideNavProps) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  useEffect(() => {
    const menu = nav.current!;
    // Back to where you were, and never with the current page out of view
    const place = () => {
      const saved = sessionStorage.getItem(KEY);
      if (saved) menu.scrollTop = Number(saved);
      const link = menu.querySelector(".system-nav__link[aria-current]");
      if (!link) return;
      const box = menu.getBoundingClientRect();
      const row = link.getBoundingClientRect();
      if (row.top < box.top || row.bottom > box.bottom) menu.scrollTop += row.top - box.top - box.height / 2;
    };
    place();
    menu.addEventListener("toggle", place);
    return () => menu.removeEventListener("toggle", place);
  }, [pathname]);

  const onClick = ({ target }: MouseEvent) => {
    const menu = nav.current!;
    if (!(target as Element).closest("a")) return;
    sessionStorage.setItem(KEY, String(menu.scrollTop));
    if (menu.matches(":popover-open")) menu.hidePopover(); // a link to a heading on this page would leave it open
  };

  return (
    <nav className="system-nav" id="system-nav" popover="auto" aria-label="Design system" ref={nav} onClick={onClick}>
      <Link className="system-nav__home" href={LINKS.system} aria-current={current(LINKS.system)}>
        {overviewIcon}Overview
      </Link>
      {groups.map(({ title, icon, links }) => (
        <div className="system-nav__group" key={title}>
          <Link className="system-nav__title" href={`${LINKS.system}#${slug(title)}`}>
            {icon}
            {title}
            <span className="system-nav__count">{links.length}</span>
          </Link>
          <ul>
            {links.map(({ name, href }) => (
              <li key={name}>
                <Link className="system-nav__link" href={href} aria-current={current(href)}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="system-nav__foot">{children}</div>
    </nav>
  );
}
