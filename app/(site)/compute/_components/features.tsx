import type { ReactNode } from "react";
import { GlobeCanvas } from "@/components/effects/canvas";
import { Frame, Lines, Live, Rows, Token } from "@/components/illustrations/frame";
import { Timeline, type TimelineStep } from "@/components/sections/timeline";
import { IconTile } from "@/components/ui/icon";
import { Ticks } from "@/components/ui/ticks";
import { vars } from "@/lib/cx";
import { Code } from "./inline-code";

const Step = ({ name, result }: { name: string; result: string }) => (
  <span className="lines__pair">
    <span>
      <Token kind="dim">›</Token> {name}
    </span>
    <Token kind="ok">{result}</Token>
  </span>
);

const Service = ({ name, url }: { name: string; url: string }) => (
  <>
    {`  ${name.padEnd(7)}`}
    <Token kind="str">{url}</Token>
  </>
);

function DeployLog() {
  const lines = [
    <>
      <Token kind="dim">$</Token> prisma deploy
    </>,
    <Step name="Detecting services" result="2 found" />,
    <Step name="Provisioning Postgres" result="done" />,
    <Step name="Building bun bundle" result="done" />,
    <Step name="Uploading artifacts" result="done" />,
    <Step name="Rolling out 3 replicas" result="done" />,
    <Token kind="ok">✓ Live in 4.2s</Token>,
    <Service name="api" url="https://api-h8a1.prisma.run" />,
    <Service name="agent" url="https://agent-h8a1.prisma.run" />,
    <span className="caret caret--inline" />,
  ];
  return (
    <Live>
      <Frame title="~/my-app" icon="terminal-window">
        <Lines lines={lines} className="lines--tall" />
      </Frame>
    </Live>
  );
}

// Load of the last hours, in percent
const LOAD = [
  52, 38, 61, 47, 70, 44, 58, 80, 63, 49, 72, 55, 90, 68, 57, 76, 62, 84, 71, 59, 66, 78, 54, 69, 88, 60, 73, 51,
];
const STATS = [
  ["WebSocket connections", "1,389 open"],
  ["In-process cache", "hot, 42 MB"],
  ["Last cold start", "never"],
  ["p50 latency", "42ms"],
];

function Monitor() {
  const rows = STATS.map(([name, value]) => (
    <>
      <span className="rows__main">{name}</span>
      <span className="t-ok">{value}</span>
    </>
  ));
  return (
    <Live>
      <Frame title="api.ts" icon="pulse" meta="up 4d 14h">
        <div className="monitor">
          <div className="monitor__bars">
            {LOAD.map((value, i) => (
              <span className="bars__bar bars__bar--lit monitor__bar" style={vars({ v: value, i })} key={i} />
            ))}
          </div>
          <Rows rows={rows} />
        </div>
      </Frame>
    </Live>
  );
}

const WORKLOADS: [icon: string, name: string, note: string][] = [
  ["paper-plane-tilt", "REST API", "http, edge-aware"],
  ["clock-clockwise", "Cron job", "retries, back-off"],
  ["graph", "GraphQL", "https, flexible"],
  ["plugs-connected", "WebSocket", "ws, real-time"],
  ["cloud", "SOAP", "http, structured"],
  ["lock-simple", "gRPC", "http2, efficient"],
];

const Workloads = () => (
  <div className="workloads" data-live="">
    {WORKLOADS.map(([icon, name, note], i) => (
      <div className="workloads__item row-in" style={vars({ i })} key={name}>
        <IconTile icon={icon} className="icon-tile--sm" />
        <div>
          <p className="workloads__name">{name}</p>
          <p className="note">{note}</p>
        </div>
      </div>
    ))}
  </div>
);

const GLOBE_FACTS = [
  ["Region", "us-east-1"],
  ["Compute to database", "< 1 ms"],
  ["Pooling", "built in"],
];

const Globe = () => (
  <div className="globe-card">
    <GlobeCanvas
      labels
      className="globe-card__canvas"
      role="img"
      aria-label="Globe with Prisma regions and the traffic between them"
    />
    <dl className="globe-card__facts">
      {GLOBE_FACTS.map(([term, value]) => (
        <div className="globe-card__fact" key={term}>
          <dt>{term}</dt>
          <dd className="t-ok">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

const points = (items: ReactNode[]) => <Ticks items={items} className="ticks--small" />;

const STEPS: TimelineStep[] = [
  {
    icon: "github-logo",
    title: "Deploy from your repo",
    text: "Connect a GitHub repo. Prisma Compute discovers your services and deploys them in seconds.",
    more: points([
      <>
        <Code>prisma deploy</Code> from the CLI, or push to a connected branch
      </>,
      "No CI/CD pipeline to configure",
      "No deployment scripts, no dashboard workflows",
      "What's in your repo is what runs in production",
    ]),
    art: <DeployLog />,
  },
  {
    icon: "chart-line-up",
    title: "Stateful execution",
    text: "Your code runs as a long-lived process. Connections stay open. In-process caches persist across requests.",
    more: points([
      "No cold starts",
      "No execution timeouts",
      "No connection limits",
      "WebSockets, streaming, long-running jobs without workarounds",
    ]),
    art: <Monitor />,
  },
  {
    icon: "file-ts",
    title: "Any TypeScript workload",
    text: "Standard TypeScript on Bun. No V8 isolate limits. No runtime constraints.",
    more: points([
      "Backend APIs and full-stack apps",
      "Background workers and data pipelines",
      "Scheduled and cron jobs",
      "Real-time and WebSocket servers",
      "AI agents, retrieval, LLM orchestration",
    ]),
    art: <Workloads />,
  },
  {
    icon: "map-pin",
    title: "Co-located database",
    text: "Pair with Prisma Postgres; compute and database run in the same region, connected automatically.",
    more: points([
      "No connection strings to copy",
      "No networking to configure",
      "Built-in connection pooling for long-lived processes",
      "Works with any database, no lock-in",
    ]),
    art: <Globe />,
  },
];

export const FeatureSteps = () => <Timeline steps={STEPS} />;
