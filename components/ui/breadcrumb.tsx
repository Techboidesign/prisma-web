import type { LinkTarget } from "@/lib/links";
import { SiteLink } from "./site-link";

export type Crumb = { to: LinkTarget; label: string };

/** Where a page sits. The last item is the page you are on. */
export function Breadcrumb({ items, label = "Breadcrumb" }: { items: Crumb[]; label?: string }) {
  return (
    <nav aria-label={label}>
      <ol className="breadcrumb">
        {items.map((item, i) => (
          <li className="breadcrumb__item" key={item.label}>
            <SiteLink
              className="breadcrumb__link"
              to={item.to}
              aria-current={i === items.length - 1 ? "page" : undefined}
            >
              {item.label}
            </SiteLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}
