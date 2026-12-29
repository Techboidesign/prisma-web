import type { ReactNode } from "react";
import { vars } from "@/lib/cx";
import type { LinkTarget } from "@/lib/links";
import { IconTile } from "../ui/icon";
import { SiteLink } from "../ui/site-link";

// The building blocks of a long read: blog posts and customer stories

/** The path back to the list. The last item is the page itself. */
export function Breadcrumb({ items }: { items: [label: string, to: LinkTarget][] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="breadcrumb">
        {items.map(([label, to], i) => (
          <li className="breadcrumb__item" key={label}>
            <SiteLink className="breadcrumb__link" to={to} aria-current={i === items.length - 1 ? "page" : undefined}>
              {label}
            </SiteLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** "On this page", for the side of an article. */
export function ArticleToc({ entries }: { entries: [id: string, title: string][] }) {
  return (
    <nav className="toc toc--article" aria-label="On this page">
      <ul className="toc__list">
        {entries.map(([id, title]) => (
          <li key={id}>
            <a className="toc__link" href={`#${id}`}>
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export const InlineCode = ({ children }: { children: ReactNode }) => <code className="inline-code">{children}</code>;

export function ArticleList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="article__list">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

/** A comparison. The first cell of each row names it, an empty column title stays an empty cell. */
export function ArticleTable({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="table-wrap" tabIndex={0}>
      <table className="table">
        <thead className="table__head">
          <tr>
            {head.map((title, i) =>
              title ? (
                <th className="table__cell" scope="col" key={i}>
                  {title}
                </th>
              ) : (
                <td className="table__cell" key={i} />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], i) => (
            <tr className="table__row" key={i}>
              <th className="table__cell table__cell--name" scope="row">
                {name}
              </th>
              {cells.map((cell, j) => (
                <td className="table__cell" key={j}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A few steps next to each other, each with an icon. */
export function ArticleSteps({ steps }: { steps: [icon: string, label: string][] }) {
  return (
    <ol className="article__steps" data-live="">
      {steps.map(([icon, label], i) => (
        <li className="article__step pop" style={vars({ i: i * 2 })} key={label}>
          <IconTile icon={icon} />
          <span>{label}</span>
        </li>
      ))}
    </ol>
  );
}

export function TagRow({ tags }: { tags: string[] }) {
  return (
    <p className="tag-row">
      {tags.map((tag) => (
        <span className="tag tag--neutral" key={tag}>
          {tag}
        </span>
      ))}
    </p>
  );
}
