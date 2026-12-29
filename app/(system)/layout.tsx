import type { ReactNode } from "react";
import { Document } from "@/components/layout/document";
import { MotionToggle } from "@/components/layout/preferences";
import { SearchPalette } from "@/components/system/search-palette";
import { SideNav } from "@/components/system/side-nav";
import { SystemBar } from "@/components/system/system-bar";
import { Icon } from "@/components/ui/icon";
import { MENU } from "@/content/design-system";

export { metadata, viewport } from "@/lib/metadata";

const NAV = MENU.map(({ title, icon, links }) => ({ title, icon: <Icon name={icon} />, links }));
const SEARCHABLE = MENU.flatMap(({ title, links }) => links.map((link) => ({ ...link, group: title })));

/** The design system has its own layout: a bar with search, every page in the side menu, and the content. */
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <Document>
      <SearchPalette items={SEARCHABLE} searchIcon={<Icon name="magnifying-glass" />}>
        <SystemBar />
        <div className="system">
          <SideNav overviewIcon={<Icon name="squares-four" />} groups={NAV}>
            <MotionToggle pause={<Icon name="pause" />} play={<Icon name="play" />} />
          </SideNav>
          <main className="system__main" id="main">
            {children}
          </main>
        </div>
      </SearchPalette>
    </Document>
  );
}
