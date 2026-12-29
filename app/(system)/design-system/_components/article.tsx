import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { MENU } from "@/content/design-system";
import { LINKS } from "@/lib/links";
import { slug } from "@/lib/slug";

// The order of the pager: guides, tokens, components. The website pages are not part of it
const ORDER = MENU.filter((group) => group.title !== "Pages").flatMap((group) => group.links);

function PagerLink({ page, label, next }: { page?: (typeof ORDER)[number]; label: string; next?: boolean }) {
  if (!page) return <span />;
  return (
    <Link className={next ? "pager__link pager__link--next" : "pager__link"} href={page.href}>
      <span className="note">{label}</span>
      <span className="heading heading--sm">{page.name}</span>
    </Link>
  );
}

type ArticleProps = {
  group: string;
  name: string;
  lead: ReactNode;
  /** Facts under the header. */
  meta?: ReactNode;
  /** The level 2 headings of the article, for "On this page". */
  toc: string[];
  children: ReactNode;
};

/** One page of the design system: where it is, what it is, the content and the pages around it. */
export function Article({ group, name, lead, meta, toc, children }: ArticleProps) {
  const index = ORDER.findIndex((page) => page.name === name);
  return (
    <div className="system__page">
      <article className="system__article">
        <Breadcrumb
          items={[
            { to: LINKS.system, label: "Overview" },
            { to: `${LINKS.system}#${slug(group)}`, label: group },
            { to: "#main", label: name },
          ]}
        />
        <header className="system__head system__head--page">
          <p className="eyebrow eyebrow--mono">{group}</p>
          <h1 className="title">{name}</h1>
          <p className="subtitle">{lead}</p>
          {meta}
        </header>
        {children}
        <nav className="pager" aria-label="Previous and next">
          <PagerLink page={ORDER[index - 1]} label="Previous" />
          <PagerLink page={ORDER[index + 1]} label="Next" next />
        </nav>
      </article>
      {toc.length > 0 && (
        <nav className="toc" aria-label="On this page">
          <p className="toc__title">On this page</p>
          <ol className="toc__list">
            {toc.map((title) => (
              <li key={title}>
                <a className="toc__link" href={`#${slug(title)}`}>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}
