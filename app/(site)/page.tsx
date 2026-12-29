import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PrismCanvas } from "@/components/effects/canvas";
import { DefineScene, DeployScene, IterateScene } from "@/components/illustrations/steps";
import { BlueprintArt, LookPanel, LookScript } from "@/components/looks/look-panel";
import { Duel } from "@/components/sections/duel";
import { Launch } from "@/components/sections/launch";
import { Button, ButtonRow } from "@/components/ui/button";
import { Card, CardGrid } from "@/components/ui/card";
import { BrandIcon, Drawing, Icon, IconTile } from "@/components/ui/icon";
import { Marquee } from "@/components/ui/marquee";
import { QuoteWall } from "@/components/ui/quote";
import { Closing, Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { homeTestimonials } from "@/content/testimonials";
import art from "@/lib/art/art.json";
import { vars } from "@/lib/cx";
import { HomeStack } from "./_components/home-stack";

export const metadata: Metadata = {
  title: "Prisma | Your TypeScript app, from prompt to production",
  description: "A type-safe ORM, managed Postgres and app hosting that work together, built for your coding agent.",
};

type StepCardProps = { icon: string; title: string; art: ReactNode; children: ReactNode };

function StepCard({ icon, title, art, children }: StepCardProps) {
  return (
    <article className="card card--step reveal">
      {art}
      <div className="card__head">
        <IconTile icon={icon} />
        <h3 className="heading">{title}</h3>
      </div>
      <p className="small">{children}</p>
    </article>
  );
}

const Code = ({ children }: { children: ReactNode }) => <code className="inline-code">{children}</code>;

const CardLink = ({ to, children }: { to: "studio" | "docs"; children: ReactNode }) => (
  <SiteLink to={to} className="link">
    {children} <Icon name="arrow-right" />
  </SiteLink>
);

function Hero() {
  return (
    <section className="section hero hero--home">
      <BlueprintArt />
      <div className="hero__body">
        <PrismCanvas beam glass={0.4} />
        <h1 className="display">
          Your TypeScript app,
          <br className="wide-only" /> from prompt to&nbsp;production
        </h1>
        <p className="subtitle" style={vars({ i: 1 })}>
          A type-safe ORM, managed Postgres and app hosting that your coding agent can run on its own.
        </p>
        <ButtonRow className="button-row--center hero__actions" style={vars({ i: 2 })}>
          <Button to="console" size="lg">
            Get started free
          </Button>
          <Button to="pricing" size="lg" variant="secondary" icon="currency-circle-dollar">
            See pricing
          </Button>
        </ButtonRow>
        <Launch />
        <p className="hero__proof small" style={vars({ i: 4 })}>
          <span>
            Trusted by <strong>500,000+</strong> developers
          </span>
          <span aria-hidden="true">|</span>
          <SiteLink to="github" className="hero__stars">
            <BrandIcon name="Github" />
            <span>
              <strong>47.8K</strong> stars
            </span>
          </SiteLink>
        </p>
      </div>
    </section>
  );
}

function CompanyRoll() {
  const logos = Object.entries(art.companies).map(([name, source]) => (
    <Drawing
      source={source}
      className={`logo-roll__logo logo-roll__logo--${name.toLowerCase()}`}
      role="img"
      aria-label={name}
      key={name}
    />
  ));
  return (
    <section className="logo-roll" aria-label="Companies that use Prisma">
      <Marquee items={logos} className="marquee--wide marquee--names" speed={0.7} label="Company logos" />
    </section>
  );
}

function ThreeSteps() {
  const title = (
    <h2 className="title" data-live="">
      Ship a production TypeScript app
      <br />
      in{" "}
      <span className="mark mark--circle mark--inside">
        three steps
        <svg className="mark__art wipe" aria-hidden="true" viewBox="0 0 300 76" preserveAspectRatio="none">
          <path d="M196 6C110-2 8 8 5 38s96 36 170 33 124-20 119-42S196 2 92 11" />
        </svg>
      </span>
    </h2>
  );
  return (
    <Section center className="home-steps" head={title}>
      <div className="cards">
        <StepCard icon="pencil-simple-line" title="Define" art={<DefineScene />}>
          Write your data model once in <Code>contract.prisma</Code>, or let your agent write it. The ORM, the
          migrations and the data layer all follow from it.
        </StepCard>
        <StepCard icon="rocket-launch" title="Deploy" art={<DeployScene />}>
          Add Prisma Postgres and Compute when you are ready to ship. App and database go live together, in one project
          and one region.
        </StepCard>
        <StepCard icon="arrows-clockwise" title="Iterate" art={<IterateScene />}>
          Your agent reads the logs, fixes what broke and deploys again, all through one CLI. The loop runs for as long
          as you need it.
        </StepCard>
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <LookScript />
      <Hero />
      <CompanyRoll />
      <ThreeSteps />
      <Section
        center
        head={
          <>
            <h2 className="title">
              Two vendors to wire,
              <br />
              or one command to&nbsp;run
            </h2>
            <p className="copy">
              Your agent can ship a preview of a feature branch either way.
              <br />
              Only one of them has it carry a secret from one vendor to the&nbsp;other.
            </p>
          </>
        }
      >
        <Duel className="reveal" />
      </Section>
      <HomeStack />
      <Section className="section--flush" label="Working across the stack">
        <CardGrid className="cards--two">
          <Card icon="table" title="Prisma Studio" footer={<CardLink to="studio">Explore Studio</CardLink>}>
            See what your agent did to your database. Browse, edit and share your data without writing SQL.
          </Card>
          <Card
            icon="terminal-window"
            title="CLI and Management API"
            footer={<CardLink to="docs">Read the docs</CardLink>}
          >
            Structured output and a <Code>--json</Code> mode everywhere. Anything your agent can run, it can also call
            from code.
          </Card>
        </CardGrid>
      </Section>
      <section className="section">
        <header className="section__head section__head--center reveal">
          <h2 className="eyebrow eyebrow--plain">
            Trusted by more than&nbsp;<span className="person__company">500K</span> monthly active developers
          </h2>
        </header>
        <QuoteWall quotes={homeTestimonials} />
      </section>
      <Closing
        title="Ready to try Prisma?"
        text="Deploy a Postgres database instantly."
        note="Free to get started, no credit card needed."
      >
        <Button to="console">Create your first database</Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
      {/* Fixed to the bottom of the screen, so its place in the page does not matter */}
      <LookPanel />
    </>
  );
}
