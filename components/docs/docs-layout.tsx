import type { ReactNode } from "react";
import type { LinkTarget } from "@/lib/links";
import { slug } from "@/lib/slug";
import { Icon } from "../ui/icon";
import { SiteLink } from "../ui/site-link";

// Docs layout: contents on the left, the article, and "On this page" on the right
type NavLink = [to: LinkTarget, icon: string, name: string];
const NAV: [group: string, links: NavLink[]][] = [
  [
    "Get started",
    [
      ["docs", "rocket-launch", "Quick start"],
      [null, "question", "What is Prisma"],
      [null, "arrows-left-right", "Comparisons"],
    ],
  ],
  [
    "Products",
    [
      ["orm", "tree-structure", "Prisma ORM"],
      ["postgres", "database", "Prisma Postgres"],
      ["compute", "cpu", "Prisma Compute"],
      ["mcp", "plugs-connected", "MCP Server"],
    ],
  ],
  [
    "Reference",
    [
      [null, "terminal-window", "CLI"],
      [null, "code", "Client API"],
      [null, "file-code", "Schema"],
    ],
  ],
];

/** A heading of the article, as listed under "On this page". */
export type TocEntry = { title: string; level?: 2 | 3 };

type DocsLayoutProps = {
  /** The link of this page in the side menu. */
  current: LinkTarget;
  title: ReactNode;
  lead: ReactNode;
  children: ReactNode;
  toc: TocEntry[];
  actions?: ReactNode;
  next?: { to: LinkTarget; title: string };
};

export function DocsLayout({ current, title, lead, children, toc, actions, next }: DocsLayoutProps) {
  return (
    <div className="docs">
      <aside className="docs__side">
        <details className="docs-menu">
          <summary className="docs-menu__title">
            <Icon name="list" />
            Docs menu
            <Icon name="caret-down" />
          </summary>
          <nav className="docs-nav" aria-label="Docs">
            {NAV.map(([group, links]) => (
              <div className="docs-nav__group" key={group}>
                <p className="docs-nav__title">{group}</p>
                {links.map(([to, icon, name]) => (
                  <SiteLink
                    to={to}
                    className="docs-nav__link"
                    aria-current={to === current ? "page" : undefined}
                    key={name}
                  >
                    <Icon name={icon} />
                    {name}
                  </SiteLink>
                ))}
              </div>
            ))}
          </nav>
        </details>
      </aside>
      <article className="docs__body">
        <header className="docs__head">
          <h1 className="title">{title}</h1>
          <p className="copy">{lead}</p>
          {actions}
        </header>
        {children}
        {next && (
          <nav className="docs__next" aria-label="Next page">
            <SiteLink to={next.to} className="docs__next-link">
              <span className="note">Next</span>
              <span className="heading heading--sm">
                {next.title}
                <Icon name="arrow-right" />
              </span>
            </SiteLink>
          </nav>
        )}
      </article>
      <nav className="toc" aria-label="On this page">
        <p className="toc__title">
          <Icon name="text-align-left" />
          On this page
        </p>
        <ol className="toc__list">
          {toc.map(({ title, level = 2 }) => (
            <li key={title}>
              <a className={level === 3 ? "toc__link toc__link--sub" : "toc__link"} href={`#${slug(title)}`}>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
