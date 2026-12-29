import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FieldCanvas } from "@/components/effects/canvas";
import { QueryInsights } from "@/components/illustrations/product-demos";
import { Feature } from "@/components/sections/feature";
import { Button, ButtonRow } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { Icon, IconTile } from "@/components/ui/icon";
import { Closing, Section, Split } from "@/components/ui/section";
import { Tabs } from "@/components/ui/tabs";
import { vars } from "@/lib/cx";
import { CompareClients } from "./_components/compare-clients";
import { Filtering, MigrationDiff, Relations, SqlEditor, Visualizer } from "./_components/feature-pictures";
import { Questions } from "./_components/questions";
import { TableTabs } from "./_components/table-tabs";

// Texts and facts come from prisma.io/studio, the pictures are drawn again in our own style
export const metadata: Metadata = {
  title: "Prisma Studio | See and edit your database",
  description:
    "A PostgreSQL GUI that opens in your browser. Browse, edit and query your Postgres data in one place, with or without Prisma ORM.",
};

type StudioFeature = { label: string; icon: string; title: string; text: string; picture: ReactNode };

const FEATURES: StudioFeature[] = [
  {
    label: "Relations",
    icon: "tree-structure",
    title: "Navigate complex relationships",
    // \u2011 is a hyphen that does not break the line
    text: "Explore data relationships with clickable, model\u2011aware navigation. Follow any record to the rows it links to.",
    picture: <Relations />,
  },
  {
    label: "Filtering",
    icon: "funnel",
    title: "Find exactly the rows you need",
    text: "Browse with filters and search, no SQL required. Filter on any column, or write a raw SQL WHERE clause when point-and-click isn’t enough.",
    picture: <Filtering />,
  },
  {
    label: "Visualizer",
    icon: "graph",
    title: "See your whole schema at a glance",
    text: "The schema visualizer lays out every table, column and relation on one canvas. Primary keys, foreign keys and nullable fields are marked.",
    picture: <Visualizer />,
  },
  {
    label: "SQL editor",
    icon: "terminal-window",
    title: "Drop into SQL when you need it",
    text: "Write a query and run it with Cmd or Ctrl and Enter, right next to your tables. The Console panel lists each statement it runs, with its parameters.",
    picture: <SqlEditor />,
  },
  {
    label: "Query insights",
    icon: "chart-line-up",
    title: "Find your slowest queries",
    text: "In Prisma Console, watch queries per second and average latency for your Prisma Postgres database. Each query shows its latency, executions and rows returned.",
    picture: <QueryInsights />,
  },
  {
    label: "Migrations",
    icon: "git-branch",
    title: "See what every migration changed",
    text: "Step through applied Prisma ORM 8 migrations on PostgreSQL and the SQL each one ran, with destructive changes flagged.",
    picture: <MigrationDiff />,
  },
];

const EMBED_USES: [icon: string, title: string, text: string][] = [
  ["gauge", "Admin dashboards", "A data editor inside the tools your team already uses."],
  ["buildings", "Apps with a database per customer", "Point the same component at each customer’s database."],
  ["users-three", "Data your users can edit", "A spreadsheet-like view of their records, in your branding."],
];

function Hero() {
  return (
    <section className="section hero hero--glow">
      <FieldCanvas kind="grid" />
      <div className="hero__body">
        <p className="eyebrow">
          <Icon name="table" />
          Prisma Studio
        </p>
        <h1 className="display" style={vars({ i: 1 })}>
          See and edit
          <br />
          your database
        </h1>
        <p className="subtitle" style={vars({ i: 2 })}>
          A PostgreSQL GUI that opens in your browser. Browse, edit and query your Postgres data in one place, with or
          without Prisma ORM.
        </p>
        <div style={vars({ i: 3 })}>
          <ButtonRow className="button-row--center hero__actions">
            <Button to="console" size="lg">
              Get started free
            </Button>
            <Button to="#run" size="lg" variant="secondary" icon="arrow-down">
              Run it locally
            </Button>
          </ButtonRow>
        </div>
      </div>
    </section>
  );
}

function QuickAccess() {
  return (
    <Section id="run" center head={<h2 className="title">Quick access to your database</h2>}>
      <div className="cards cards--two">
        <article className="card reveal">
          <div className="card__head">
            <IconTile icon="laptop" />
            <h3 className="heading">On your machine</h3>
          </div>
          <p className="small">
            Point Studio at any database with one command. It opens in your browser at localhost:5555.
          </p>
          <CodeBlock file="Terminal" code={'npx prisma studio --db "postgresql://..."'} icon="terminal-window" />
          <p className="note">In a Prisma ORM project, npx prisma studio is enough.</p>
        </article>
        <article className="card reveal">
          <div className="card__head">
            <IconTile icon="cloud" />
            <h3 className="heading">In Prisma Console</h3>
          </div>
          <p className="small">
            Studio is included with Prisma Postgres, right in Prisma Console. Skip the installation and go straight to
            your data.
          </p>
          <div className="card__foot">
            <ButtonRow>
              <Button to="console" icon="arrow-up-right">
                Open Prisma Console
              </Button>
              <Button to="vscode" variant="secondary" icon="arrow-up-right">
                Use it in VS Code
              </Button>
            </ButtonRow>
          </div>
        </article>
      </div>
    </Section>
  );
}

function Embed() {
  return (
    <Split
      eyebrow="Embed"
      title="Put Studio in your own app"
      text="One React component. It sends each query to an endpoint in your own backend, which runs it against your database. Free under Apache 2.0, and you can replace the Prisma branding."
      more={
        <ButtonRow>
          <Button to="https://www.prisma.io/docs/studio/integrations/embedding" icon="arrow-up-right">
            Read the guide
          </Button>
          <Button to="https://github.com/prisma/studio-core-demo" variant="secondary" icon="arrow-up-right">
            See the demo
          </Button>
        </ButtonRow>
      }
    >
      <div className="panel embed">
        <CodeBlock file="Terminal" code="npm install @prisma/studio-core" icon="terminal-window" />
        <ul className="embed__list">
          {EMBED_USES.map(([icon, title, text]) => (
            <li className="embed__item" key={title}>
              <IconTile icon={icon} className="icon-tile--sm" />
              <div>
                <h3 className="heading heading--sm">{title}</h3>
                <p className="small">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Split>
  );
}

export default function Studio() {
  const featureTabs = FEATURES.map(({ label, icon, title, text, picture }) => ({
    label,
    icon,
    body: (
      <Feature title={title} text={text}>
        {picture}
      </Feature>
    ),
  }));
  return (
    <>
      <Hero />
      <Section className="section--flush" label="Prisma Studio with three tables">
        <div className="reveal">
          <TableTabs />
        </div>
      </Section>
      <QuickAccess />
      <Section center head={<h2 className="title">Browse, query and change your data from one tab</h2>}>
        <Tabs name="studio-features" tabs={featureTabs} className="tabs--feature reveal" />
      </Section>
      <Embed />
      <Section
        center
        head={
          <>
            <h2 className="title">How Prisma Studio compares</h2>
            <p className="copy">
              Built for browsing and editing data. Most desktop clients do more database administration.
            </p>
          </>
        }
      >
        <CompareClients />
        <p className="note text-center">
          From prisma.io, checked November and December 2026 against each vendor’s site. Prices in US dollars.
        </p>
      </Section>
      <Section center head={<h2 className="title">Questions about Studio</h2>}>
        <Questions />
      </Section>
      <Closing
        title="See your own data"
        text="Create a Postgres database and open it in Studio."
        note="Studio is free on every plan."
      >
        <Button to="console">Get started free</Button>
        <Button to="#run" variant="secondary" icon="arrow-up">
          Run it locally
        </Button>
      </Closing>
    </>
  );
}
