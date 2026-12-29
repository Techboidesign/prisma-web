import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { Button } from "@/components/ui/button";
import { Icon, IconTile } from "@/components/ui/icon";
import { CallToAction } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { cx, vars } from "@/lib/cx";
import type { LinkTarget } from "@/lib/links";

export const metadata: Metadata = {
  title: "Support | Prisma",
  description: "How can we help? Docs, community channels and support tickets in one place.",
};

/** `away` adds the arrow that says the link leaves this site. */
type HelpLink = { to: LinkTarget; label: string; icon: string; away?: boolean };

type Help = { icon: string; title: string; text: string; links: HelpLink[]; wide?: boolean };

const ISSUES = "https://github.com/prisma/prisma/issues/new/choose";

const WAYS: Help[] = [
  {
    icon: "gear-six",
    title: "Issues and feature requests",
    text: "Found a bug, or want to request something new? Let us know.",
    links: [
      { to: ISSUES, label: "Report a bug", icon: "bug", away: true },
      { to: ISSUES, label: "Request a new feature", icon: "plus-circle", away: true },
    ],
  },
  {
    icon: "chats-circle",
    title: "Starter plan",
    text: "Support for customers on our Starter plan is provided through our community channels.",
    links: [{ to: "discord", label: "Join our Discord channel", icon: "discord-logo", away: true }],
  },
  {
    icon: "headset",
    title: "Prisma support",
    text: "Support for customers on our Pro or Business plan is provided through the Platform Console.",
    links: [{ to: "console", label: "Submit a ticket", icon: "ticket", away: true }],
  },
  {
    icon: "question",
    title: "Still need help?",
    text: "We're here to help. Response times depend on your subscription level and the volume of requests we're receiving.",
    links: [{ to: "mailto:support@prisma.io", label: "Write to support@prisma.io", icon: "envelope-simple" }],
    wide: true,
  },
  {
    icon: "book-open",
    title: "Learn on your own",
    text: "Guides, examples and the fine print.",
    links: [
      { to: "docs", label: "Documentation", icon: "book-open" },
      { to: "examples", label: "Prisma examples", icon: "squares-four", away: true },
      { to: null, label: "Support policy", icon: "file-text" },
    ],
  },
];

function HelpCard({ icon, title, text, links, wide }: Help) {
  return (
    <article className={cx("card reveal", wide && "card--wide-8")}>
      <div className="card__head">
        <IconTile icon={icon} />
        <h2 className="heading">{title}</h2>
      </div>
      <p className="copy">{text}</p>
      <ul className="link-list card__foot">
        {links.map((link) => (
          <li key={link.label}>
            <SiteLink to={link.to} className="link">
              <Icon name={link.icon} />
              {link.label}
              {link.away && <Icon name="arrow-up-right" />}
            </SiteLink>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Support() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="dots" />
        <div className="hero__body">
          <h1 className="display">How can we help?</h1>
          <form
            className="search"
            style={vars({ i: 1 })}
            role="search"
            action="https://www.prisma.io/docs/search"
            target="_blank"
          >
            <label className="visually-hidden" htmlFor="ask">
              Search the docs
            </label>
            <input className="search__input" id="ask" type="search" name="q" placeholder="Ask anything" />
            <button className="search__button" type="submit" aria-label="Search">
              <Icon name="magnifying-glass" />
            </button>
          </form>
          <SiteLink to="status" className="status status--link" style={vars({ i: 2 })}>
            <span className="status__dot" />
            <span className="status__label">Platform status:</span> All systems operational
          </SiteLink>
        </div>
      </section>
      <section className="section section--flush" aria-label="Ways to get help">
        <div className="cards">
          {WAYS.map((help) => (
            <HelpCard {...help} key={help.title} />
          ))}
        </div>
      </section>
      <CallToAction
        title="Need enterprise support for our ORM?"
        text="Direct help from the people who build Prisma ORM, with agreed response times."
      >
        <Button to="enterprise" icon="arrow-up-right">
          Discover enterprise support
        </Button>
      </CallToAction>
    </>
  );
}
