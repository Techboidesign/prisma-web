import Link from "next/link";
import type { LinkName, LinkTarget } from "@/lib/links";
import { BrandIcon, Icon } from "../ui/icon";
import { SiteLink } from "../ui/site-link";
import { Logo } from "./logo";
import { NavLink } from "./nav-link";
import { MotionToggle, ThemeSwitch } from "./preferences";

type FooterLink = [to: LinkTarget, name: string, away?: boolean];

const COLUMNS: [title: string, links: FooterLink[]][] = [
  [
    "Products",
    [
      ["orm", "ORM"],
      ["postgres", "Postgres"],
      ["compute", "Compute"],
      ["mcp", "MCP Server"],
      ["pricing", "Pricing"],
      ["studio", "Studio"],
      ["changelog", "Changelog"],
      ["status", "Platform status", true],
    ],
  ],
  [
    "Resources",
    [
      ["docs", "Docs"],
      ["system", "Design system"],
      ["stack", "Next.js"],
      ["playground", "Playground", true],
      ["benchmarks", "Benchmarks", true],
      ["customers", "Customer stories"],
      [null, "Data guide"],
      ["ecosystem", "Ecosystem"],
    ],
  ],
  [
    "Contact",
    [
      ["support", "Support"],
      [null, "Community"],
      ["partners", "Partners"],
      [null, "Enterprise"],
      [null, "OSS friends"],
    ],
  ],
  [
    "Company",
    [
      ["about", "About"],
      ["careers", "Careers"],
      ["blog", "Blog"],
      [null, "Data DX"],
      [null, "Legal"],
    ],
  ],
];
const SOCIAL: [to: LinkName, brand: string, name: string][] = [
  ["x", "X", "X"],
  ["youtube", "Youtube", "YouTube"],
  ["discord", "Discord", "Discord"],
  ["github", "Github", "GitHub"],
];
const BADGES = ["GDPR", "HIPAA", "ISO 27001", "SOC 2 Type II"];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div className="site-footer__brand">
          <Link className="site-footer__logo" href="/" aria-label="Prisma home">
            <Logo />
          </Link>
          <div className="site-footer__social">
            {SOCIAL.map(([to, brand, name]) => (
              <SiteLink className="site-footer__social-link" to={to} aria-label={name} key={to}>
                <BrandIcon name={brand} />
              </SiteLink>
            ))}
          </div>
        </div>
        <nav className="site-footer__cols" aria-label="Footer">
          {COLUMNS.map(([title, links]) => (
            <div key={title}>
              <h2 className="site-footer__title">{title}</h2>
              <ul>
                {links.map(([to, name, away]) => (
                  <li key={name}>
                    <NavLink className="site-footer__link" to={to}>
                      {name}
                      {away && <Icon name="arrow-up-right" />}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="site-footer__bottom">
        <SiteLink className="status" to="status">
          <span className="status__dot" />
          All systems operational
        </SiteLink>
        <div className="site-footer__badges">
          {BADGES.map((badge) => (
            <span className="site-footer__badge" key={badge}>
              <Icon name="shield-check" />
              {badge}
            </span>
          ))}
        </div>
        <div className="site-footer__controls">
          <MotionToggle pause={<Icon name="pause" />} play={<Icon name="play" />} />
          <ThemeSwitch
            icons={{ system: <Icon name="desktop" />, light: <Icon name="sun" />, dark: <Icon name="moon" /> }}
          />
        </div>
      </div>
    </footer>
  );
}
