import type { Metadata } from "next";
import { GlobeCanvas } from "@/components/effects/canvas";
import { LookPanel, LookScript } from "@/components/looks/look-panel";
import { ProductArt } from "@/components/looks/product-art";
import { Button, ButtonRow } from "@/components/ui/button";
import { Card, CardGrid } from "@/components/ui/card";
import { Icon, IconTile } from "@/components/ui/icon";
import { Closing, Section } from "@/components/ui/section";
import { vars } from "@/lib/cx";
import { FeatureSteps } from "./_components/features";
import { HowItWorks } from "./_components/how-it-works";
import { Starters } from "./_components/starters";
import { Versus } from "./_components/versus";

export const metadata: Metadata = {
  title: "Prisma Compute | Deploy TypeScript to production",
  description: "Push code. It runs. Long-running processes, background jobs, APIs, AI agents.",
};

type Point = { icon: string; title: string; text: string };

const REASONS: Point[] = [
  {
    icon: "rocket-launch",
    title: "Push code, it runs",
    text: "From GitHub to live in seconds. No build pipelines to configure.",
  },
  { icon: "infinity", title: "No cold starts", text: "No timeouts, no connection limits. Long-lived processes only." },
  {
    icon: "stack",
    title: "Any TS workload",
    text: "APIs, background workers, scheduled jobs, WebSockets, AI agents, sandboxes.",
  },
  {
    icon: "brackets-curly",
    title: "Static assets included",
    text: "Your app serves them. No separate CDN service. No separate bill.",
  },
  {
    icon: "database",
    title: "DB connected by default",
    text: "Co-located with Prisma Postgres for ultra-low latency. Works with any database.",
  },
  {
    icon: "shield-check",
    title: "Reliable by design",
    text: "Automatic scaling, automatic recovery, automatic handling of OOM conditions.",
  },
];

const QUESTIONS: Point[] = [
  {
    icon: "browser",
    title: "Deploying Next.js today?",
    text: "Connect your repo and deploy. Your assets are served by your app the way they are when self-hosting Next, with cache headers under control.",
  },
  {
    icon: "paper-plane-tilt",
    title: "Running a Hono, Express, or Fastify API?",
    text: "Long-lived processes are the default. No workarounds for WebSockets or streaming. Sockets stay open. Streams flow uninterrupted.",
  },
  {
    icon: "clock-clockwise",
    title: "Running background jobs or workers?",
    text: "They run as long-lived processes alongside your API. Same repo, same runtime, same bill, no separate worker tier to pay for.",
  },
  {
    icon: "sparkle",
    title: "Building an AI agent?",
    text: "Per-session sandboxes, long-lived runtimes, co-located memory. Everything an agent needs, next to your data.",
  },
  {
    icon: "database",
    title: "Bringing your own database?",
    text: "Pair with Prisma Postgres for zero-config provisioning, or connect to anything else. Either way, no lock-in.",
  },
  {
    icon: "receipt",
    title: "Tired of the serverless tax?",
    text: "If your bill is split across compute, edge, image opt, and bandwidth, Compute collapses it into one. One service, one rate, one invoice.",
  },
];

const head = (label: string, title: string) => ({
  topic: label,
  head: (
    <>
      <p className="eyebrow eyebrow--mono">{label}</p>
      <h2 className="title">{title}</h2>
    </>
  ),
});

function Hero() {
  return (
    <section className="section hero hero--glow hero--globe">
      <GlobeCanvas className="hero__globe" aria-hidden="true" />
      <ProductArt product="compute" />
      <div className="hero__body">
        <p className="eyebrow">
          <Icon name="cpu" />
          Prisma Compute
        </p>
        <h1 className="display" style={vars({ i: 1 })}>
          Deploy TypeScript
          <br />
          to production
        </h1>
        <p className="subtitle" style={vars({ i: 2 })}>
          <strong>Push code. It runs.</strong> Long-running processes, background jobs, APIs, AI agents.
        </p>
        <p className="note" style={vars({ i: 2 })}>
          $1 per million requests. Volume discounts apply.
        </p>
        <div style={vars({ i: 3 })}>
          <ButtonRow className="button-row--center hero__actions">
            <Button to="#starters" size="lg" icon="arrow-down">
              Deploy a template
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

export default function Compute() {
  return (
    <>
      <LookScript />
      <Hero />
      <Section {...head("Why Prisma Compute", "Built for the way TypeScript actually runs.")}>
        <CardGrid>
          {REASONS.map(({ icon, title, text }) => (
            <Card icon={icon} title={title} key={title}>
              {text}
            </Card>
          ))}
        </CardGrid>
      </Section>
      <Section {...head("Features", "Everything runs in one place.")}>
        <FeatureSteps />
      </Section>
      <Section className="section--pale" {...head("Why use Compute", "Does it work for me?")}>
        <div className="cards">
          {QUESTIONS.map(({ icon, title, text }) => (
            <article className="card reveal" key={title}>
              <IconTile icon={icon} />
              <h3 className="heading heading--sm">{title}</h3>
              <p className="small">{text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section {...head("What makes it unique", "Compute keeps it all together.")}>
        <Versus />
      </Section>
      <Starters />
      <Section {...head("Core technical overview", "How it works")}>
        <HowItWorks />
      </Section>
      <Closing
        title="Why we built Prisma Compute"
        text="We wanted a deployment platform that felt as good as the code we were writing. Push a repo, get a URL, and stop thinking about infrastructure."
        note="Free to get started, no credit card needed."
      >
        <Button to={null}>Read the launch post</Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
      <LookPanel />
    </>
  );
}
