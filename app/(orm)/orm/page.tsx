import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FieldCanvas } from "@/components/effects/canvas";
import { DatabaseTree, SchemaCode, StudioTable, TypeErrorDemo } from "@/components/illustrations/product-demos";
import { LookPanel, LookScript } from "@/components/looks/look-panel";
import { ProductArt } from "@/components/looks/product-art";
import { Button, ButtonRow } from "@/components/ui/button";
import { BrandIcon, Icon, IconTile } from "@/components/ui/icon";
import { LogoWall } from "@/components/ui/logo-wall";
import { Video } from "@/components/ui/media";
import { QuoteWall } from "@/components/ui/quote";
import { CallToAction, Closing, Section, Split } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { ormTestimonials } from "@/content/testimonials";
import { vars } from "@/lib/cx";
import { BenchmarkPanel, ClientDemo } from "./_components/demos";

export const metadata: Metadata = {
  title: "Prisma ORM | Next-generation Node.js and TypeScript ORM",
  description:
    "Prisma ORM elevates developer experience with intuitive data modeling, automated migrations, and type-safety.",
};

const COMMUNITY_LANGUAGES = ["Python", "Dart", "Go", "Rust"];

function ToolCard({ icon, title, text, children }: { icon: string; title: string; text: string; children: ReactNode }) {
  return (
    <article className="card card--half reveal">
      <IconTile icon={icon} />
      <h3 className="heading">{title}</h3>
      <p className="copy">{text}</p>
      <div className="card__foot">{children}</div>
    </article>
  );
}

function ShowCard({ icon, title, text, children }: { icon: string; title: string; text: string; children: ReactNode }) {
  return (
    <article className="card card--half reveal">
      <div className="card__head">
        <IconTile icon={icon} />
        <div>
          <h3 className="heading heading--sm">{title}</h3>
          <p className="small">{text}</p>
        </div>
      </div>
      <div className="card__art card__art--fill">{children}</div>
    </article>
  );
}

function Hero() {
  return (
    <section className="section hero hero--glow">
      <FieldCanvas kind="grid" />
      <ProductArt product="orm" />
      <div className="hero__body">
        <h1 className="display">Next-generation Node.js and&nbsp;TypeScript&nbsp;ORM</h1>
        <p className="subtitle" style={vars({ i: 1 })}>
          Prisma ORM elevates developer experience with intuitive data modeling, automated migrations, and type-safety.
        </p>
        <ButtonRow className="button-row--center hero__actions">
          <Button to="console" size="lg" icon="database">
            Create database
          </Button>
          <Button to="playground" size="lg" variant="secondary" icon="arrow-up-right">
            Playground
          </Button>
        </ButtonRow>
        <div className="stats" style={vars({ i: 4 })}>
          <p className="stat">
            <span className="stat__value">
              <BrandIcon name="Github" />
              45k+
            </span>
            <span className="stat__label">Stars on GitHub</span>
          </p>
          <p className="stat">
            <span className="stat__value">
              <Icon name="rocket-launch" />
              250k+
            </span>
            <span className="stat__label">Active developers</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Orm() {
  return (
    <>
      <LookScript />
      <Hero />
      <Split
        eyebrow="Why Prisma ORM"
        title="Delightful DB workflows"
        text="Database workflows can feel brittle and error-prone. Prisma ORM increases productivity and confidence when working with databases and makes workflows like data modeling, migrations and querying easy."
      >
        <Video id="O1S0ax7GlL8" title="Prisma ORM and Prisma Postgres, 5 minute quickstart" poster="ormvideo.webp" />
      </Split>
      <section className="section section--flush" aria-label="Languages">
        <div className="languages">
          <p className="tag-row">
            <span className="tag-row__label">Supported languages</span>
            <span className="tag">JavaScript</span>
            <span className="tag">TypeScript</span>
          </p>
          <p className="tag-row">
            <span className="tag-row__label">Community-supported</span>
            {COMMUNITY_LANGUAGES.map((language) => (
              <span className="tag tag--neutral" key={language}>
                {language}
              </span>
            ))}
          </p>
        </div>
      </section>
      <Split
        title="Works with your favorite databases and frameworks"
        text="Prisma's compatibility with popular tools ensures no stack lock-in, lower integration costs, and smooth transitions."
        more={
          <SiteLink to="docs" className="link">
            Learn more <Icon name="arrow-right" />
          </SiteLink>
        }
      >
        <LogoWall />
      </Split>
      <Split
        eyebrow="Prisma benchmarks"
        title="Prisma vs other ORMs"
        text="A meaningful comparison of database query latencies across database providers and ORM libraries in the Node.js and TypeScript ecosystem."
        flip
        className="section--pale"
        more={
          <Button to="benchmarks" icon="arrow-up-right">
            Explore benchmarks
          </Button>
        }
      >
        <BenchmarkPanel />
      </Split>
      <Split
        eyebrow="Prisma Client"
        title="Type-safe database client"
        text="Prisma Client is a query builder that’s tailored to your schema. We designed its API to be intuitive, both for SQL veterans and developers brand new to databases. The auto-completion helps you figure out your query without the need for documentation."
        more={
          <ButtonRow>
            <Button to="docs" icon={null}>
              Learn more
            </Button>
            <Button to="playground" variant="secondary" icon="arrow-up-right">
              Playground
            </Button>
          </ButtonRow>
        }
      >
        <ClientDemo />
      </Split>
      <Section className="section--flush" label="Editor support">
        <div className="cards">
          <ToolCard
            icon="code"
            title="Extra ergonomy in VS Code"
            text="Auto-completion, linting, formatting and more help Prisma developers in VS Code stay confident and productive."
          >
            <Button to="vscode" variant="secondary" icon="arrow-up-right">
              Download the VS Code extension
            </Button>
          </ToolCard>
          <ToolCard
            icon="file-ts"
            title="Make fewer errors with TypeScript"
            text="Generated types follow your schema, so a renamed field shows up as an error in your editor and not in production."
          >
            <Button
              to="https://www.prisma.io/docs/orm/more/comparisons/prisma-and-typeorm"
              variant="secondary"
              icon="arrow-up-right"
            >
              Compare with TypeORM
            </Button>
          </ToolCard>
        </div>
      </Section>
      <CallToAction
        title="Streamline your development workflow"
        text="Integrate Prisma into your development ecosystem and focus on your team’s core competencies."
      >
        <Button to="enterprise" icon="arrow-up-right">
          Explore Enterprise
        </Button>
      </CallToAction>
      <Section
        center
        topic="Features"
        head={<h2 className="title">Explore our feature-rich and customizable&nbsp;ORM</h2>}
      >
        <div className="cards">
          <ShowCard icon="wrench" title="Manage databases" text="Created directly in your IDE">
            <DatabaseTree />
          </ShowCard>
          <ShowCard icon="shield-check" title="Type-safety" text="Code safer and faster with auto-complete">
            <TypeErrorDemo />
          </ShowCard>
          <ShowCard icon="code" title="Data model you can read" text="The Prisma schema is intuitive and easy to use">
            <SchemaCode />
          </ShowCard>
          <ShowCard
            icon="magnifying-glass"
            title="Browse your data"
            text="Explore, filter, and edit your data with an interface"
          >
            <StudioTable />
          </ShowCard>
        </div>
      </Section>
      <section className="section section--quotes section--pale">
        <header className="section__head section__head--center reveal">
          <h2 className="eyebrow eyebrow--plain">
            Trusted by more than <span className="person__company">500K</span> monthly active developers
          </h2>
        </header>
        <QuoteWall quotes={ormTestimonials} />
      </section>
      <Closing
        title="Ready to get started?"
        text="Start from scratch, add Prisma ORM to your existing project, or explore how to build an app using your favorite framework."
        note="Free and open source."
      >
        <Button to="docs">Try Prisma ORM</Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
      <LookPanel />
    </>
  );
}
