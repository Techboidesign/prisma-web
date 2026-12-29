import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { GROUPS } from "@/content/catalog";
import { COMPONENTS, GUIDE_PAGES, SITE_PAGES, systemHref, TOKEN_PAGES } from "@/content/design-system";
import { LINKS } from "@/lib/links";
import { slug } from "@/lib/slug";
import { ComponentPreview, PagePreview, TEXT_PREVIEWS } from "./_components/previews";
import { brief } from "./_lib/text";

export const metadata: Metadata = {
  title: "Components overview | Prisma design system",
  description: "Every component, token and page of the Prisma website, live, with when to use it and its React code.",
};

type TileData = { name: string; href: string; text: string; preview: ReactNode };

const textTiles = (pages: typeof GUIDE_PAGES | typeof TOKEN_PAGES): TileData[] =>
  pages.map((page) => ({
    name: page.name,
    href: systemHref(page.name),
    text: page.text,
    preview: TEXT_PREVIEWS[page.slug],
  }));

const SECTIONS: { title: string; tiles: TileData[] }[] = [
  { title: "Guides", tiles: textTiles(GUIDE_PAGES) },
  { title: "Tokens", tiles: textTiles(TOKEN_PAGES) },
  ...GROUPS.map(({ title, components }) => ({
    title,
    tiles: components.map((entry) => ({
      name: entry.name,
      href: systemHref(entry.name),
      text: entry.lead,
      preview: <ComponentPreview entry={entry} />,
    })),
  })),
  {
    title: "Pages",
    tiles: SITE_PAGES.map(({ name, id, text }) => ({
      name,
      href: LINKS[id],
      text,
      preview: <PagePreview id={id} />,
    })),
  },
];

function Tile({ name, href, text, preview }: TileData) {
  return (
    <article className="tile">
      {preview}
      <div className="tile__text">
        <h3 className="tile__name">
          <Link className="tile__link" href={href}>
            {name}
          </Link>
          <Icon name="arrow-right" />
        </h3>
        <p className="tile__desc">{brief(text)}</p>
      </div>
    </article>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="system__inner">
      <header className="system__head">
        <p className="eyebrow eyebrow--mono">Design system</p>
        <h1 className="title">Components overview</h1>
        <p className="copy">
          Every part of the Prisma website, live, made from the same Eclipse tokens. Dark by default, ready for light,
          with one page for each.
        </p>
        <p className="system__count">
          {`${COMPONENTS.length} components, ${TOKEN_PAGES.length} token groups, ${SITE_PAGES.length} pages`}
        </p>
      </header>
      {SECTIONS.map(({ title, tiles }) => (
        <section className="system__section" aria-labelledby={slug(title)} key={title}>
          <header className="system__bar">
            <h2 className="system__title" id={slug(title)}>
              {title}
            </h2>
            <span className="system__total">{tiles.length}</span>
          </header>
          <div className="system__grid">
            {tiles.map((tile) => (
              <Tile {...tile} key={tile.name} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
