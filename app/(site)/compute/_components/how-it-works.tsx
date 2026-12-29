import { Frame, Lines, Live, Rows, Token } from "@/components/illustrations/frame";
import { Base, Database, Illustration } from "@/components/illustrations/database";
import { Feature } from "@/components/sections/feature";
import { CodeBlock } from "@/components/ui/code-block";
import { Icon } from "@/components/ui/icon";
import { Tabs, type Tab } from "@/components/ui/tabs";
import { Ticks } from "@/components/ui/ticks";
import { vars } from "@/lib/cx";
import { Code } from "./inline-code";

const COMPILED = ["layout.tsx", "nav.tsx", "dashboard/kpis.tsx", "dashboard/chart.tsx", "dashboard/orders.tsx"];

function Terminal() {
  const lines = [
    <>
      <Token kind="dim">$</Token> prisma deploy
    </>,
    <Token kind="dim">→ detected prisma.config.ts, commit a7f3c11</Token>,
    <Token kind="dim">→ bundling ./src, 48 modules</Token>,
    ...COMPILED.map((file) => (
      <>
        <Token kind="ok">✓</Token> compiled {file}
      </>
    )),
    <>
      <Token kind="ok">✓</Token> api <Token kind="str">https://your-app.prisma.run</Token>
    </>,
    <Token kind="ok">● deployed in 4.8s, app is live</Token>,
  ];
  return (
    <Live>
      <Frame title="~/my-app" icon="terminal-window" meta="main">
        <Lines lines={lines} className="lines--tall" />
      </Frame>
    </Live>
  );
}

const CONFIG = `import { defineConfig } from "prisma/config"

export default defineConfig({
  services: {
    api:    { entry: "./src/api.ts", region: "us-east-1" },
    worker: { entry: "./src/worker.ts", schedule: "*/5 * * * *" },
  },
  database: { provider: "prisma-postgres" },
})`;

const PROCESSES: [icon: string, kind: string, task: string, state: string][] = [
  ["plugs-connected", "WebSocket", "chat.stream", "384 open"],
  ["arrows-left-right", "HTTP", "POST /api/invoice", "42ms"],
  ["queue", "Queue", "email.send", "12 in flight"],
  ["clock", "Cron", "digest.daily", "in 4 min"],
  ["gear-six", "Background", "embeddings.sync", "running"],
];

function Runtime() {
  const rows = PROCESSES.map(([icon, kind, task, state]) => (
    <>
      <span className="rows__check">
        <Icon name={icon} />
      </span>
      <span className="rows__main">
        <strong>{kind}</strong> <span className="t-dim">{task}</span>
      </span>
      <span className="t-ok">{state}</span>
    </>
  ));
  return (
    <Live>
      <Frame title="process" icon="cpu" meta="bun">
        <Rows rows={rows} />
      </Frame>
    </Live>
  );
}

/** Compute and Postgres side by side, with the short way between them. */
const Region = () => (
  <div className="panel region" data-live="">
    <Illustration
      width={520}
      height={260}
      label="Compute and Postgres in the same region, less than one millisecond apart"
    >
      <rect className="illo__box region__box" x="20" y="24" width="480" height="212" rx="16" />
      <text className="illo__text" x="66" y="48">
        us-east-1
      </text>
      <Base x={130} y={180} radius={66} ratio={0.5} />
      <Database x={390} y={184} width={76} discs={4} lit />
      <g>
        {[0, 1, 2, 3].map((i) => (
          <path
            className={i ? "chip__slab" : "chip__slab chip__slab--lit"}
            style={vars({ i })}
            d={`M130 ${196 - i * 14}l56-28-56-28-56 28z`}
            key={i}
          />
        ))}
      </g>
      <line className="illo__line illo__line--dash flow" x1="196" y1="150" x2="344" y2="150" />
      <g className="pop" style={vars({ i: 8 })}>
        <rect className="token" x="238" y="136" width="64" height="28" rx="14" />
        <text className="illo__text illo__text--lit" x="270" y="154">
          {"< 1 ms"}
        </text>
      </g>
      <text className="illo__text" x="130" y="224">
        Compute
      </text>
      <text className="illo__text" x="390" y="224">
        Postgres
      </text>
    </Illustration>
  </div>
);

const TABS: Tab[] = [
  {
    label: "Deploy",
    icon: "rocket-launch",
    body: (
      <Feature
        title="Push code, it runs"
        text={
          <>
            Connect a repo and run <Code>prisma deploy</Code>. Prisma Compute builds your application, discovers your
            services, and brings them live with URLs attached.
          </>
        }
        more={
          <p className="copy">
            No build pipeline to configure. No deployment scripts to maintain. No dashboard state that drifts from
            what&apos;s in your repo.
          </p>
        }
      >
        <Terminal />
      </Feature>
    ),
  },
  {
    label: "Config",
    icon: "file-ts",
    body: (
      <Feature
        title="Code-first infrastructure"
        text={
          <>
            Your project is defined in two files that live in your repo: <Code>prisma.schema</Code> defines your data
            model and <Code>prisma.config.ts</Code> defines your infrastructure.
          </>
        }
        more={
          <p className="copy">
            Because it&apos;s TypeScript, you get imports, functions, conditionals, and type checking. Infrastructure
            changes go through the same PR review as your application code.
          </p>
        }
      >
        <CodeBlock file="prisma.config.ts" code={CONFIG} />
      </Feature>
    ),
  },
  {
    label: "Runtime",
    icon: "cpu",
    body: (
      <Feature
        title="TypeScript on Bun, no constraints"
        text="Anything that runs locally on Bun runs in production on Compute. No isolate limits. No packaging workarounds."
        more={
          <Ticks
            className="ticks--small"
            items={[
              "Long-lived processes with automatic scaling",
              "Automatic recovery on failure",
              "Persistent connections and process-local state",
              "Full standard library and npm compatibility",
            ]}
          />
        }
      >
        <Runtime />
      </Feature>
    ),
  },
  {
    label: "Co-located",
    icon: "database",
    body: (
      <Feature
        title="Co-located with Prisma Postgres"
        text="Your database is provisioned and connected automatically. Compute and database live in the same region, so requests skip the cross-region hop that usually dominates database latency."
        more={
          <Ticks
            className="ticks--small"
            items={[
              <>
                Zero connection config, <Code>DATABASE_URL</Code> injected at runtime
              </>,
              "Built-in connection pooling for long-lived processes",
              "Bring your own database anytime, no lock-in",
            ]}
          />
        }
      >
        <Region />
      </Feature>
    ),
  },
];

export const HowItWorks = () => <Tabs name="how" tabs={TABS} className="tabs--feature reveal" />;
