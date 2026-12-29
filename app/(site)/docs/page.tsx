import type { Metadata } from "next";
import { Callout, DocHeading, DocSteps, DocText } from "@/components/docs/doc-content";
import { DocsLayout, type TocEntry } from "@/components/docs/docs-layout";
import { Shell } from "@/components/docs/shell";
import { Accordion } from "@/components/ui/accordion";
import { Button, ButtonRow } from "@/components/ui/button";
import { CodeBlock } from "@/components/ui/code-block";
import { IconTile } from "@/components/ui/icon";
import { SiteLink } from "@/components/ui/site-link";
import type { LinkName } from "@/lib/links";

export const metadata: Metadata = {
  title: "Quick start | Prisma docs",
  description: "From an empty folder to a running app with a Postgres database.",
};

// Commands follow prisma.io/docs, TypeScript quickstart, as read on 27 December 2026
type DocCardData = [to: LinkName, icon: string, title: string, text: string];

const PRODUCTS: DocCardData[] = [
  ["orm", "tree-structure", "Prisma ORM", "Type-safe queries generated from your schema."],
  ["postgres", "database", "Prisma Postgres", "Managed Postgres with pooling included."],
  ["compute", "cpu", "Prisma Compute", "Hosting for long-lived TypeScript processes."],
  ["mcp", "plugs-connected", "MCP Server", "Your databases, from your AI agent."],
];
const MORE: DocCardData[] = [
  ["stack", "stack", "Use it with Next.js", "Server Components, actions and route handlers."],
  ["examples", "squares-four", "Examples", "Ready to run projects on GitHub."],
  ["system", "palette", "Design system", "How this site is built."],
  ["support", "lifebuoy", "Support", "Ask the community or the team."],
];

function DocCards({ cards }: { cards: DocCardData[] }) {
  return (
    <div className="doc-cards">
      {cards.map(([to, icon, title, text]) => (
        <SiteLink to={to} className="doc-card" key={title}>
          <IconTile icon={icon} className="icon-tile--sm" />
          <span className="doc-card__text">
            <span className="doc-card__title">{title}</span>
            <span className="small">{text}</span>
          </span>
        </SiteLink>
      ))}
    </div>
  );
}

const SCAFFOLD = {
  npm: "npm create prisma@latest",
  pnpm: "pnpm create prisma@latest",
  yarn: "yarn create prisma@latest",
  bun: "bun create prisma@latest",
};

const STEPS = [
  {
    title: "Scaffold the project",
    body: (
      <>
        <DocText>Choose PostgreSQL, and answer No to deploying right now.</DocText>
        <Shell name="create-app" commands={SCAFFOLD} />
      </>
    ),
  },
  {
    title: "Create a database",
    body: (
      <>
        <DocText>No account needed. The command prints a connection string and a claim URL.</DocText>
        <Shell command="npx create-db@latest" />
        <Callout title="Keep your database">
          A temporary database is deleted after 72 hours. Open the claim URL before then to move it into your account.
        </Callout>
      </>
    ),
  },
  {
    title: "Connect your app",
    body: (
      <>
        <DocText>Paste the connection string into your environment file.</DocText>
        <CodeBlock file=".env" code='DATABASE_URL="<the connection string create-db printed>"' icon="file-text" />
      </>
    ),
  },
  {
    title: "Set up the tables",
    body: (
      <>
        <DocText>This applies the starter schema to your new database.</DocText>
        <Shell command="npm run db:init" />
      </>
    ),
  },
  {
    title: "Run it",
    body: (
      <>
        <DocText>
          Open the URL from the terminal. Sample users are added the first time the app reads the database.
        </DocText>
        <Shell command="npm run dev" />
      </>
    ),
  },
];

const TOC: TocEntry[] = [
  { title: "Introduction" },
  { title: "Before you start" },
  { title: "Create your app" },
  ...STEPS.map(({ title }) => ({ title, level: 3 as const })),
  { title: "Common questions" },
  { title: "Learn more" },
];

export default function Docs() {
  return (
    <DocsLayout
      current="docs"
      title="Quick start"
      lead="From an empty folder to a running app with a Postgres database."
      toc={TOC}
      actions={
        <ButtonRow>
          <Button to="https://www.prisma.io/docs" variant="secondary" icon="arrow-up-right">
            Open in the real docs
          </Button>
        </ButtonRow>
      }
      next={{ to: "system", title: "Design system" }}
    >
      <DocHeading>Introduction</DocHeading>
      <DocText>
        Prisma gives TypeScript developers a schema-first way to work with data. The pieces work on their own and get
        better together.
      </DocText>
      <DocCards cards={PRODUCTS} />
      <DocHeading>Before you start</DocHeading>
      <DocText>
        You need Node.js 22.18 or newer. Node.js 24 is recommended. The npm that comes with it is enough.
      </DocText>
      <DocHeading>Create your app</DocHeading>
      <DocSteps steps={STEPS} />
      <DocHeading>Common questions</DocHeading>
      <Accordion
        name="docs-faq"
        items={[
          ["Do I need a Prisma account?", "Not to try it. A temporary database works for 72 hours without one."],
          [
            "Can I use my own Postgres?",
            <>
              Yes. Put its connection string in <code className="inline-code">DATABASE_URL</code> and continue from the
              third step.
            </>,
          ],
          [
            "How do I change the starter model?",
            "Edit the generated schema in your project, then apply the change with the migration scripts that came with it.",
          ],
        ]}
      />
      <DocHeading>Learn more</DocHeading>
      <DocCards cards={MORE} />
    </DocsLayout>
  );
}
