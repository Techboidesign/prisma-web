import { Icon } from "./icon";

type PaginationProps = {
  /** Page numbers to show. null is a gap. */
  pages: (number | null)[];
  current: number;
  href: (page: number) => string;
  label?: string;
};

export function Pagination({ pages, current, href, label = "Pages" }: PaginationProps) {
  return (
    <nav className="pagination" aria-label={label}>
      <a className="pagination__link" href={href(current - 1)} aria-label="Previous">
        <Icon name="caret-left" />
      </a>
      {pages.map((page, i) =>
        page === null ? (
          <span className="pagination__link" key={`gap-${i}`}>
            …
          </span>
        ) : (
          <a
            className="pagination__link"
            href={href(page)}
            aria-current={page === current ? "page" : undefined}
            key={page}
          >
            {page}
          </a>
        ),
      )}
      <a className="pagination__link" href={href(current + 1)} aria-label="Next">
        <Icon name="caret-right" />
      </a>
    </nav>
  );
}
