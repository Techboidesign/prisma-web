import type { ReactNode } from "react";
import { slug } from "@/lib/slug";
import type { LinkTarget } from "@/lib/links";
import { Icon, IconTile } from "../ui/icon";
import { SiteLink } from "../ui/site-link";

// The building blocks of an article. Headings get their id from their words, so the contents can link to them

export function DocHeading({ children, level = 2 }: { children: string; level?: 2 | 3 }) {
  const Heading = `h${level}` as const;
  return (
    <Heading
      className={level === 2 ? "heading heading--lg docs__heading" : "heading docs__heading"}
      id={slug(children)}
    >
      {children}
    </Heading>
  );
}

export const DocText = ({ children }: { children: ReactNode }) => <p className="docs__text">{children}</p>;

export function Callout({ title, children, icon = "info" }: { title: ReactNode; children: ReactNode; icon?: string }) {
  return (
    <aside className="callout">
      <Icon name={icon} />
      <div>
        <p className="callout__title">{title}</p>
        <p className="small">{children}</p>
      </div>
    </aside>
  );
}

/** Numbered steps, each with its own level 3 heading. */
export function DocSteps({ steps }: { steps: { title: string; body: ReactNode }[] }) {
  return (
    <ol className="doc-steps">
      {steps.map(({ title, body }) => (
        <li className="doc-steps__item" key={title}>
          <DocHeading level={3}>{title}</DocHeading>
          {body}
        </li>
      ))}
    </ol>
  );
}

export type DocCardData = [to: LinkTarget, icon: string, title: string, text: string];

/** The next pages to read, each with one line on what is in it. */
export function DocCards({ cards }: { cards: DocCardData[] }) {
  return (
    <div className="doc-cards">
      {cards.map(([to, icon, title, text]) => (
        <SiteLink to={to} className="doc-card" key={title}>
          <IconTile icon={icon} className="icon-tile--sm" />
          <span className="doc-card__text">
            <span className="doc-card__title">{title}</span>
            <span className="small">{text}</span>
          </span>
        </SiteLink>
      ))}
    </div>
  );
}
