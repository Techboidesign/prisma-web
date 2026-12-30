import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { DatabaseField, DatabaseTrio, Guardian } from "@/components/illustrations/postgres";
import { LookPanel, LookScript } from "@/components/looks/look-panel";
import { ProductArt } from "@/components/looks/product-art";
import { Timeline, type TimelineStep } from "@/components/sections/timeline";
import { Button, ButtonRow } from "@/components/ui/button";
import { Card, CardGrid } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Video } from "@/components/ui/media";
import { CallToAction, Closing, Section } from "@/components/ui/section";
import { vars } from "@/lib/cx";
import { ManageTabs } from "./_components/manage-tabs";
import { StackFit } from "./_components/stack-fit";

export const metadata: Metadata = {
  title: "Prisma Postgres | The fastest way to real Postgres",
  description: "Build, test and ship faster with zero infrastructure to manage.",
};

const STEPS: TimelineStep[] = [
  {
    icon: "database",
    title: "The database you already know",
    text: (
      <>
        This is the mature, proven, and production-tested PostgreSQL millions of developers already rely on. Standard
        SQL and wire protocol, Postgres extensions like pgvector, and data import with{" "}
        <code className="inline-code">pg_dump</code>.
      </>
    ),
    art: (
      <div data-live="">
        <DatabaseField />
      </div>
    ),
  },
  {
    icon: "rocket-launch",
    title: "Instant provisioning with zero configuration",
    text: "Handles connection pooling automatically, and runs on bare metal and unikernels for maximum performance.",
    art: (
      <div data-live="">
        <DatabaseTrio />
      </div>
    ),
  },
  {
    icon: "shield-check",
    title: "Production-ready from day one",
    text: "Automated backups, encryption at rest and in transit, full tenant isolation and enterprise-grade compliance. Everything you need to ship with confidence, managed automatically.",
    art: (
      <div data-live="">
        <Guardian />
      </div>
    ),
  },
];

const USES = [
  {
    icon: "flask",
    title: "Dev and test\u00a0environments",
    text: "First-class TypeScript support catches errors at compile time. Schema changes reflect instantly in your code.",
  },
  {
    icon: "magnifying-glass",
    title: "RAG pipelines",
    text: "Build RAG entirely in Postgres: embeddings, hybrid search, and context in relational tables. No external vector DB needed.",
  },
  {
    icon: "flow-arrow",
    title: "Agentic workflows",
    // \u2011 is a hyphen that does not break the line
    text: "Agents query data and store memory via MCP. Developers govern with Prisma schema. The database becomes a human\u2011AI collaboration\u00a0layer.",
  },
  {
    icon: "buildings",
    title: "Agent platforms and SaaS",
    text: "Give every agent persistent memory in isolated databases. Query with SQL, provision in milliseconds, pay for what you use.",
  },
];

function Hero() {
  return (
    <section className="section hero hero--glow">
      <FieldCanvas kind="grid" />
      <ProductArt product="postgres" />
      <div className="hero__body">
        <p className="eyebrow">
          <Icon name="database" />
          Prisma Postgres
        </p>
        <h1 className="display" style={vars({ i: 1 })}>
          The fastest way
          <br />
          to real Postgres
        </h1>
        <p className="subtitle" style={vars({ i: 2 })}>
          Build, test and ship faster with zero infrastructure to manage.
        </p>
        <div style={vars({ i: 3 })}>
          <ButtonRow className="button-row--center hero__actions">
            <Button to="console" size="lg" icon="database">
              Create database
            </Button>
            <Button to="docs" size="lg" variant="secondary" icon="book-open">
              Read the docs
            </Button>
          </ButtonRow>
        </div>
      </div>
    </section>
  );
}

function SeeItInAction() {
  return (
    <section className="section stage">
      <FieldCanvas kind="dots" edges />
      <header className="section__head section__head--center reveal" data-topic="Video">
        <h2 className="title">See Postgres in action</h2>
        <p className="copy">See how to get started in just a couple of minutes, with Prisma Postgres.</p>
        <Button to="console">Create your first database</Button>
      </header>
      <div className="stage__screen">
        <Video id="O1S0ax7GlL8" title="Create your first database with Prisma Postgres" poster="mcpvideo2.webp" />
      </div>
    </section>
  );
}

export default function Postgres() {
  return (
    <>
      <LookScript />
      <Hero />
      <Section className="section--flush" label="What you can do with Prisma Postgres">
        <ManageTabs />
      </Section>
      <StackFit />
      <Section center topic="Experience" head={<h2 className="title">Real Postgres. Better experience.</h2>}>
        <Timeline steps={STEPS} />
      </Section>
      <CallToAction
        title="Build anything. Deploy instantly."
        text="Give your users instant production-ready Postgres, spin up databases, add a built-in data browser, and make it feel part of your product."
      >
        <Button to="pricing">Explore Pricing</Button>
      </CallToAction>
      <Section
        center
        className="section--pale"
        topic="Use cases"
        head={<h2 className="title">Made for every kind of app</h2>}
      >
        <CardGrid className="cards--four">
          {USES.map(({ icon, title, text }) => (
            <Card icon={icon} title={title} key={title}>
              {text}
            </Card>
          ))}
        </CardGrid>
      </Section>
      <SeeItInAction />
      <Closing
        title="Try Prisma Postgres"
        text="Deploy a Postgres database instantly."
        note="Free to get started, no credit card needed."
      >
        <Button to="console">Create your first database</Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
      <LookPanel />
    </>
  );
}
