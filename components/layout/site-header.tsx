import Link from "next/link";
import { vars } from "@/lib/cx";
import type { LinkName, LinkTarget } from "@/lib/links";
import { Button } from "../ui/button";
import { BrandIcon, Icon, IconTile } from "../ui/icon";
import { SiteLink } from "../ui/site-link";
import { Logo } from "./logo";
import { MenuGroup, NavLink } from "./nav-link";

type MenuItem = { to: LinkName; icon: string; name: string; text: string; away?: boolean };

const PRODUCTS: MenuItem[] = [
  { to: "orm", icon: "tree-structure", name: "Prisma ORM", text: "Type-safe queries from your schema" },
  { to: "postgres", icon: "database", name: "Prisma Postgres", text: "Managed Postgres for every workload" },
  { to: "compute", icon: "cpu", name: "Prisma Compute", text: "Deploy TypeScript to production" },
  { to: "mcp", icon: "plugs-connected", name: "MCP Server", text: "Manage databases from your AI agent" },
  { to: "studio", icon: "table", name: "Studio", text: "Explore and edit your data" },
];
const RESOURCES: MenuItem[] = [
  { to: "docs", icon: "book-open", name: "Docs", text: "Quick start and guides" },
  { to: "stack", icon: "stack", name: "Next.js", text: "Prisma in your stack" },
  { to: "system", icon: "palette", name: "Design system", text: "Components and tokens" },
  { to: "examples", icon: "folder-open", name: "Examples", text: "Ready to run projects", away: true },
  { to: "support", icon: "lifebuoy", name: "Support", text: "Get help from the team" },
  { to: "customers", icon: "users-three", name: "Customer stories", text: "How teams use Prisma" },
  { to: "ecosystem", icon: "globe", name: "Ecosystem", text: "Tools built on Prisma" },
  { to: "changelog", icon: "clock-counter-clockwise", name: "Changelog", text: "What shipped, week by week" },
];
const PLAIN: [LinkTarget, string][] = [
  ["pricing", "Pricing"],
  ["partners", "Partners"],
  ["blog", "Blog"],
];

const Away = ({ item }: { item: MenuItem }) => item.away && <Icon name="arrow-up-right" />;

function Social() {
  return (
    <>
      <SiteLink className="site-nav__social" to="github" aria-label="GitHub, 47.8K stars">
        <BrandIcon name="Github" />
        47.8K
      </SiteLink>
      <SiteLink className="site-nav__social" to="discord" aria-label="Discord">
        <BrandIcon name="Discord" />
      </SiteLink>
    </>
  );
}

function Panel({ title, items, wide }: { title: string; items: MenuItem[]; wide?: boolean }) {
  return (
    <div className="site-nav__group">
      <button className="site-nav__link" type="button">
        {title}
        <Icon name="caret-down" />
      </button>
      <div className={wide ? "site-nav__panel site-nav__panel--wide" : "site-nav__panel"}>
        {items.map((item) => (
          <NavLink className="site-nav__item" to={item.to} key={item.to}>
            <IconTile icon={item.icon} className="icon-tile--sm" />
            <span className="site-nav__text">
              <span className="site-nav__name">
                {item.name}
                <Away item={item} />
              </span>
              <span className="site-nav__desc">{item.text}</span>
            </span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}

const menuItems = (items: MenuItem[]) =>
  items.map((item) => (
    <NavLink className="menu__item" to={item.to} key={item.to}>
      <IconTile icon={item.icon} className="icon-tile--sm" />
      <span className="site-nav__name">
        {item.name}
        <Away item={item} />
      </span>
    </NavLink>
  ));

/** Phones and tablets get their own full screen menu: one group open at a time, two columns. */
function Menu() {
  const resources = RESOURCES.map((item) => item.to);
  const caret = <Icon name="caret-down" />;
  return (
    <div className="menu" id="menu" popover="auto" role="dialog" aria-label="Menu">
      <div className="menu__bar">
        <Link className="site-header__logo" href="/" aria-label="Prisma home">
          <Logo />
        </Link>
        <button
          className="menu__close"
          type="button"
          popoverTarget="menu"
          popoverTargetAction="hide"
          aria-label="Close menu"
        >
          <Icon name="x" />
        </button>
      </div>
      <MenuGroup title={<>Products{caret}</>} pages={resources} fallback step={1}>
        {menuItems(PRODUCTS)}
      </MenuGroup>
      <MenuGroup title={<>Resources{caret}</>} pages={resources} step={2}>
        {menuItems(RESOURCES)}
      </MenuGroup>
      <div className="menu__row" style={vars({ i: 3 })}>
        {PLAIN.map(([to, name]) => (
          <NavLink className="menu__link" to={to} key={name}>
            {name}
          </NavLink>
        ))}
      </div>
      <div className="menu__foot" style={vars({ i: 4 })}>
        <div className="menu__social">
          <Social />
        </div>
        <Button to="login" variant="secondary" icon={null} size="lg" block>
          Log in
        </Button>
        <Button to="console" icon={null} size="lg" block>
          Get started
        </Button>
      </div>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__bar">
          <Link className="site-header__logo" href="/" aria-label="Prisma home">
            <Logo />
          </Link>
          <button className="site-header__toggle" type="button" popoverTarget="menu" aria-label="Menu">
            <Icon name="list" />
          </button>
          <nav className="site-nav" aria-label="Main">
            <Panel title="Products" items={PRODUCTS} />
            <NavLink className="site-nav__link" to="pricing">
              Pricing
            </NavLink>
            <Panel title="Resources" items={RESOURCES} wide />
            <NavLink className="site-nav__link" to="partners">
              Partners
            </NavLink>
            <NavLink className="site-nav__link" to="blog">
              Blog
            </NavLink>
            <div className="site-nav__side">
              <Social />
              <Button to="login" variant="secondary" icon={null}>
                Log in
              </Button>
              <Button to="console" icon={null}>
                Get started
              </Button>
            </div>
          </nav>
        </div>
      </header>
      <Menu />
    </>
  );
}
