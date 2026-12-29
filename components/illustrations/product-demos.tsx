import type { ReactNode } from "react";
import { vars } from "@/lib/cx";
import { highlight } from "../ui/code-block";
import { Icon } from "../ui/icon";
import { Frame, Lines, Live, Rows, Token } from "./frame";

// Product pictures drawn in HTML: small, readable versions of the real tools

const QUERIES: [latency: string, query: string, runs: number][] = [
  ["15ms", "SELECT p.id, p.title, p.content FROM Post p INNER JOIN User u ON p.authorId = u.id", 7],
  ["12ms", "post.findMany({ where: { published: true }, include: { author: true } })", 18],
  ["18ms", "SELECT p.id, p.title, p.createdAt FROM Post p WHERE p.published = true", 7],
  ["20ms", 'post.findMany({ orderBy: { createdAt: "desc" }, take: 10 })', 18],
  ["16ms", "SELECT u.id, u.name, u.email FROM User u ORDER BY u.createdAt DESC LIMIT 10", 7],
];
const SPARKLINE =
  "0,34 12,30 24,32 36,18 48,29 60,24 72,31 84,12 96,27 108,20 120,30 132,25 144,8 156,26 168,22 180,29 192,15 204,24 216,19 228,28 240,11";

export function QueryInsights() {
  const header = (
    <>
      <span>Latency</span>
      <span>Query</span>
      <span>Runs</span>
    </>
  );
  const queries = QUERIES.map(([latency, query, runs]) => (
    <>
      <span className="t-ok">{latency}</span>
      <code className="rows__code">{highlight(query)}</code>
      <span className="pill">{runs}</span>
    </>
  ));
  return (
    <Live>
      <div className="insight">
        <div className="insight__head">
          <div>
            <p className="insight__label">Queries per second</p>
            <p className="insight__value">132.5</p>
          </div>
          <svg className="insight__chart illo wipe" viewBox="0 0 240 40" preserveAspectRatio="none">
            <polyline className="illo__line" points={SPARKLINE} />
          </svg>
        </div>
        <Rows rows={[header, ...queries]} className="rows--insight" />
      </div>
    </Live>
  );
}

export function TypeErrorDemo() {
  const lines = [
    <>
      &lt;<Token>h2</Token>&gt;{"{post.title}"}&lt;/<Token>h2</Token>&gt;
    </>,
    <>
      &lt;<Token>p</Token> className=<Token kind="str">&quot;postDate&quot;</Token>&gt;
    </>,
    <>
      {"  Published: {post."}
      <span className="squiggle">published</span>
      {"}"}
    </>,
    <>
      &lt;/<Token>p</Token>&gt;
    </>,
    <>
      &lt;<Token>p</Token>&gt;Views: {"{post.views}"}&lt;/<Token>p</Token>&gt;
    </>,
  ];
  return (
    <Live>
      <div className="ts-error">
        <Lines lines={lines} className="lines--dim" />
        <div className="ts-error__tip pop" style={vars({ i: 6 })}>
          <p>
            Property <strong>&#39;published&#39;</strong> does not exist on type Post.{" "}
            <Token kind="dim">ts(2339)</Token>
          </p>
          <p className="ts-error__fix">
            Did you mean <strong className="t-ok">publishedAt</strong>?
          </p>
        </div>
      </div>
    </Live>
  );
}

const MIGRATIONS: [name: string, when: string][] = [
  ["Initialize database", "5 days ago"],
  ["Add user table", "5 days ago"],
  ["Add index on email in user", "4 days ago"],
  ["Split name into first and last", "2 days ago"],
  ["Add email validation", "2 days ago"],
  ["Password strength checker", "applied just now"],
];

export function Migrations() {
  const rows = MIGRATIONS.map(([name, when]) => (
    <>
      <span className="rows__check">
        <Icon name="check-circle" />
      </span>
      <span className="rows__main">{name}</span>
      <span className="rows__side">{when}</span>
    </>
  ));
  return (
    <Live>
      <Frame title="Migrations" icon="git-branch" meta={<span className="tag">preview-42</span>}>
        <Rows rows={rows} />
      </Frame>
    </Live>
  );
}

const TASKS: [icon: string, task: string][] = [
  ["check-circle", "Create project"],
  ["check-circle", "Provision database in us-east-1"],
  ["check-circle", "Write DATABASE_URL to .env"],
  ["circle-dashed", "Run first migration"],
];

export function AgentChat() {
  const rows = TASKS.map(([icon, task]) => (
    <>
      <span className="rows__check">
        <Icon name={icon} />
      </span>
      <span className="rows__main">{task}</span>
    </>
  ));
  return (
    <Live>
      <Frame title="Agent" icon="robot" meta="To-dos 4">
        <div className="chat">
          <p className="chat__me pop" style={vars({ i: 1 })}>
            Set up a Prisma Postgres database
          </p>
          <p className="chat__bot pop" style={vars({ i: 5 })}>
            I&apos;ll set up the Prisma environment and a managed Postgres database.
          </p>
          <Rows rows={rows} className="rows--late" />
          <p className="chat__input">
            <Icon name="sparkle" />
            Reject, suggest, follow up
            <span className="caret" />
          </p>
        </div>
      </Frame>
    </Live>
  );
}

const POSTS: [title: string, url: string, published: boolean][] = [
  ["Read the Prisma docs", "pris.ly/docs", true],
  ["Check the latest news", "pris.ly/changelog", true],
  ["Join us on Discord", "pris.ly/discord", true],
  ["Prisma on YouTube", "pris.ly/youtube", false],
  ["Follow Prisma on X", "pris.ly/x", false],
  ["Attend our webinars", "pris.ly/events", false],
];

export function StudioTable() {
  const table = [
    ["id", "title", "content", "published"],
    ...POSTS.map(([title, url, published], i) => [String(i + 1), title, url, String(published)]),
  ];
  return (
    <Live>
      <Frame title="Studio" icon="table" meta="Schema: public">
        <div className="studio">
          {table.map((row, i) => (
            <div className="studio__row row-in" style={vars({ i })} key={row[0]}>
              {row.map((cell, column) => (
                <span
                  className={i > 0 && column === 3 ? `t-${cell === "true" ? "ok" : "dim"}` : undefined}
                  key={column}
                >
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Frame>
    </Live>
  );
}

// The fields are the real ones of `create-db --json`, the values are made up
const CREATED: [field: string, value: ReactNode][] = [
  ["success", <Token key="v">true</Token>],
  [
    "projectId",
    <Token kind="str" key="v">
      &quot;proj_7q2k9x&quot;
    </Token>,
  ],
  ["ready", <Token key="v">true</Token>],
  [
    "connectionString",
    <Token kind="str" key="v">
      &quot;postgres://db.prisma.io:5432/postgres&quot;
    </Token>,
  ],
];

export function CommandLine() {
  const lines = [
    <>
      <Token kind="ok">$</Token> npx create-db --json
    </>,
    "{",
    ...CREATED.map(([field, value], i) => (
      <>
        {`  "${field}": `}
        {value}
        {i < CREATED.length - 1 && ","}
      </>
    )),
    "}",
  ];
  return (
    <Live>
      <Frame title="Terminal" icon="terminal-window">
        <Lines lines={lines} />
      </Frame>
    </Live>
  );
}

type TreeRow = { icon: string; name: string; running?: boolean; nested?: boolean };
const TREE: TreeRow[] = [
  { icon: "caret-down", name: "Remote" },
  { icon: "database", name: "project-x", running: true, nested: true },
  { icon: "database", name: "staging", running: true, nested: true },
  { icon: "database", name: "dev", nested: true },
  { icon: "caret-down", name: "Local" },
  { icon: "database", name: "check-migrations", nested: true },
  { icon: "database", name: "local-dev", running: true, nested: true },
];

export function DatabaseTree() {
  const rows = TREE.map(({ icon, name, running, nested }) => (
    <>
      <span className={running ? "rows__check" : "rows__check rows__check--idle"}>
        <Icon name={icon} />
      </span>
      <span className={nested ? "rows__main rows__main--sub" : "rows__main"}>{name}</span>
      {running && (
        <span className="status">
          <span className="status__dot" />
        </span>
      )}
    </>
  ));
  return (
    <Live>
      <Frame title="Prisma" icon="tree-structure" meta="VS Code">
        <Rows rows={rows} />
      </Frame>
    </Live>
  );
}

export function SchemaCode() {
  const lines = [
    <>
      <Token>model</Token> User {"{"}
    </>,
    <>
      {"  id     Int     "}
      <Token kind="fn">@id @default(autoincrement())</Token>
    </>,
    <>
      {"  email  String  "}
      <Token kind="fn">@unique</Token>
    </>,
    "  name   String?",
    <>
      {"  role   Role    "}
      <Token kind="fn">@default(USER)</Token>
    </>,
    "  posts  Post[]",
    "}",
  ];
  return (
    <Live>
      <div className="ts-error">
        <Lines lines={lines} />
      </div>
    </Live>
  );
}
