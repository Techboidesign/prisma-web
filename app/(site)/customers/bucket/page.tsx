import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FieldCanvas } from "@/components/effects/canvas";
import { Frame, Lines, Live, Token } from "@/components/illustrations/frame";
import { Logo } from "@/components/layout/logo";
import { ArticleToc, Breadcrumb, InlineCode } from "@/components/sections/article";
import { Story } from "@/components/sections/stories";
import { Button } from "@/components/ui/button";
import { CompanyLogo } from "@/components/ui/company-logo";
import { Icon, IconTile } from "@/components/ui/icon";
import { Closing, Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { customerStories } from "@/content/customers";
import { vars } from "@/lib/cx";

export const metadata: Metadata = {
  title: "Bucket | Customer stories | Prisma",
  description: "How a team of eight ships features faster with Prisma ORM.",
};

// The text is a shortened version of the post on prisma.io/blog
const FACTS: [term: string, value: ReactNode][] = [
  ["Product", "Feature management"],
  ["Founded in", "Copenhagen"],
  ["Team", "8 people"],
  ["Stack", "Node.js, PostgreSQL"],
  [
    "Uses",
    <SiteLink className="link" to="orm" key="orm">
      Prisma ORM
    </SiteLink>,
  ],
];

const PARTS: [id: string, title: string][] = [
  ["about", "The company"],
  ["challenge", "The challenge"],
  ["why", "Why Prisma"],
  ["change", "What changed"],
  ["next", "What comes next"],
];

const SCHEMA: ReactNode[] = [
  <>
    <Token>model</Token> User {"{"}
  </>,
  <>
    {"  id        String         "}
    <Token kind="fn">@id</Token>
  </>,
  "  accounts  OAuthAccount[]",
  "}",
  "",
  <Token kind="ok">{"+ model OAuthAccount {"}</Token>,
  <Token kind="ok">{"+   id        String  @id"}</Token>,
  <Token kind="ok">{"+   provider  String"}</Token>,
  <Token kind="ok">{"+   user      User    @relation(fields: [userId], references: [id])"}</Token>,
  <Token kind="ok">{"+   userId    String"}</Token>,
  <Token kind="ok">{"+ }"}</Token>,
];

const GAINS: { icon: string; title: string; text: ReactNode }[] = [
  {
    icon: "rocket-launch",
    title: "Faster development",
    text: "New database structures are quick to try, because nobody adjusts tables by hand.",
  },
  {
    icon: "tree-structure",
    title: "Simpler relations",
    text: (
      <>
        <InlineCode>include</InlineCode> and <InlineCode>select</InlineCode> cover the complex queries, with types all
        the way.
      </>
    ),
  },
  {
    icon: "users-three",
    title: "One shared picture",
    text: "Everyone reads the same schema, so there are fewer mistakes and less confusion.",
  },
];

const PartHeading = ({ part }: { part: number }) => (
  <h2 className="heading heading--lg" id={PARTS[part][0]}>
    {PARTS[part][1]}
  </h2>
);

export default function BucketStory() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="streaks" />
        <div className="hero__body">
          <Breadcrumb
            items={[
              ["Customers", "customers"],
              ["Bucket", "/customers/bucket"],
            ]}
          />
          <h1 className="display display--story" style={vars({ i: 1 })}>
            How Bucket uses Prisma ORM to make shipping feature releases faster
          </h1>
          <p className="byline" style={vars({ i: 2 })}>
            <img className="avatar avatar--sm" src="/img/author-aidan.webp" alt="" width={28} height={28} />
            Aidan McAlister<span aria-hidden="true">|</span>
            <time dateTime="2025-06-18">18 Jun 2025</time>
          </p>
          <div className="lockup" style={vars({ i: 3 })}>
            <CompanyLogo name="Bucket" scale={0.62} />
            <span className="lockup__line" aria-hidden="true" />
            <span className="lockup__prisma" role="img" aria-label="Prisma">
              <Logo />
            </span>
          </div>
        </div>
      </section>
      <section className="section section--flush" aria-label="Story">
        <div className="article">
          <aside className="article__side">
            <dl className="article__facts">
              {FACTS.map(([term, value]) => (
                <div className="article__fact" key={term}>
                  <dt>{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ArticleToc entries={PARTS} />
          </aside>
          <div className="article__text">
            <p className="article__intro">
              Eight people, a fast-growing product and a database with many relations. Bucket needed a way to move
              quickly without giving up quality.
            </p>
            <PartHeading part={0} />
            <p>
              <SiteLink className="link" to="https://bucket.co">
                Bucket
              </SiteLink>{" "}
              is feature management for product teams. It brings feature flags, user feedback and adoption numbers
              together, so a team can see how a feature does and improve it sooner.
            </p>
            <PartHeading part={1} />
            <p>
              Relational data was the hard part. The team wanted queries across many tables that are easy to write, stay
              type-safe, and don’t hold up a release.
            </p>
            <PartHeading part={2} />
            <p>
              Bucket’s Node.js services talk to PostgreSQL on Google Cloud. With Prisma ORM, the client is generated
              from the schema, types are always right, and migrations come with it.
            </p>
            <figure className="pull">
              <blockquote className="pull__text">Prisma makes database management incredibly easy.</blockquote>
              <figcaption className="byline">
                <span className="avatar avatar--sm" aria-hidden="true">
                  RC
                </span>
                Ron Cohen, Co-founder &amp; CTO at Bucket
              </figcaption>
            </figure>
            <p>
              OAuth is a good example. It needed several new tables. The team described them in the schema, ran one
              migration, and was done.
            </p>
            <figure className="article__figure">
              <Live>
                <Frame title="schema.prisma" icon="file-code" meta="1 migration">
                  <Lines lines={SCHEMA} />
                </Frame>
              </Live>
              <figcaption className="note">An example of such a change, not Bucket’s own code.</figcaption>
            </figure>
            <PartHeading part={3} />
            <ul className="benefits benefits--stack">
              {GAINS.map(({ icon, title, text }) => (
                <li className="benefits__item" key={title}>
                  <IconTile icon={icon} />
                  <div>
                    <h3 className="heading heading--sm">{title}</h3>
                    <p className="small">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <PartHeading part={4} />
            <p>
              Bucket looks forward to the client that is generated fully in TypeScript, and to better performance on
              serverless and at the edge. The team stays small, and the quality bar stays high.
            </p>
            <p>
              <SiteLink className="link" to="https://www.prisma.io/blog/how-bucket-uses-prisma-orm">
                Read the full post on the blog <Icon name="arrow-up-right" />
              </SiteLink>
            </p>
          </div>
        </div>
      </section>
      <Section className="section--flush" head={<h2 className="title">More stories</h2>}>
        <div className="stories">
          {customerStories.slice(1, 4).map((story) => (
            <Story story={story} key={story.company} />
          ))}
        </div>
      </Section>
      <Closing title="Ship like Bucket" text="Try Prisma ORM with your own database." note="Free and open source.">
        <Button to="orm">Explore Prisma ORM</Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
    </>
  );
}
