import Link from "next/link";
import { LINKS } from "@/lib/links";
import { Logo } from "../layout/logo";
import { ThemeButton } from "../layout/preferences";
import { Icon } from "../ui/icon";
import { SearchButton } from "./search-palette";

const SECTIONS = [
  { name: "Components", id: "actions" },
  { name: "Tokens", id: "tokens" },
  { name: "Pages", id: "pages" },
];

/** The bar of the design system: menu, search, the main sections and the theme. */
export function SystemBar() {
  return (
    <header className="system-bar">
      <button
        className="system-bar__button system-bar__menu"
        type="button"
        popoverTarget="system-nav"
        aria-label="All components"
      >
        <Icon name="list" />
      </button>
      <Link className="system-bar__logo" href={LINKS.system} aria-label="Prisma design system">
        <Logo />
        <span className="system-bar__name">/ Eclipse</span>
      </Link>
      <SearchButton>
        <Icon name="magnifying-glass" />
        <span className="system-bar__hint">Search components…</span>
        <kbd className="system-bar__key">⌘K</kbd>
      </SearchButton>
      <nav className="system-bar__links" aria-label="Sections">
        {SECTIONS.map(({ name, id }) => (
          <Link className="system-bar__link" href={`${LINKS.system}#${id}`} key={id}>
            {name}
          </Link>
        ))}
        <Link className="system-bar__link" href={LINKS.home}>
          Website
          <Icon name="arrow-up-right" />
        </Link>
      </nav>
      <ThemeButton className="system-bar__button">
        <span className="system-bar__sun">
          <Icon name="sun" />
        </span>
        <span className="system-bar__moon">
          <Icon name="moon" />
        </span>
      </ThemeButton>
    </header>
  );
}
