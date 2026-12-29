import type { ReactNode } from "react";
import { Frame, Live, Rows } from "@/components/illustrations/frame";
import { Migrations, StudioTable } from "@/components/illustrations/product-demos";
import { Feature } from "@/components/sections/feature";
import { Icon } from "@/components/ui/icon";
import { Tabs } from "@/components/ui/tabs";
import { PromptToCopy } from "./composer";
import { Signups } from "./signups";

/** A result of "ok" reads as done, anything else is shown as it is. */
type Task = [icon: string, name: string, result: string];

function TaskWindow({ title, icon, meta, tasks }: { title: string; icon: string; meta: string; tasks: Task[] }) {
  const rows = tasks.map(([rowIcon, name, result]) => (
    <>
      <span className="rows__check">
        <Icon name={rowIcon} />
      </span>
      <span className="rows__main">{name}</span>
      <span className={result === "ok" ? "t-ok" : "rows__side"}>{result === "ok" ? "done" : result}</span>
    </>
  ));
  return (
    <Live>
      <Frame title={title} icon={icon} meta={meta}>
        <Rows rows={rows} />
      </Frame>
    </Live>
  );
}

const SETUP: Task[] = [
  ["check-circle", "Create project", "ok"],
  ["check-circle", "Provision database", "ok"],
  ["map-pin", "Region", "us-east-1"],
  ["key", "Connection string", "in .env"],
  ["plugs-connected", "Pooling", "built in"],
  ["clock-clockwise", "Backups", "daily"],
];

const BACKUPS: Task[] = [
  ["clock-clockwise", "Today, 04:00", "2.1 GB"],
  ["clock-clockwise", "Yesterday, 04:00", "2.0 GB"],
  ["clock-clockwise", "Friday, 04:00", "2.0 GB"],
  ["clock-clockwise", "Thursday, 04:00", "1.9 GB"],
  ["database", "Create product-db-copy", "ok"],
  ["check-circle", "Restore today’s backup into it", "ok"],
];

type UseCase = { label: string; icon: string; title: string; text: string; prompt: string; picture: ReactNode };

const USE_CASES: UseCase[] = [
  {
    label: "Manage",
    icon: "database",
    title: "Database management",
    text: "Create projects and databases, or clean them up, in plain language.",
    prompt: "Set up this project with a new database in us-east-1",
    picture: <TaskWindow title="my-app" icon="database" meta="ready" tasks={SETUP} />,
  },
  {
    label: "Analyze",
    icon: "chart-bar",
    title: "Data analysis",
    text: "Get insights, run reports, and find patterns in your database without writing SQL.",
    prompt: "Show me all users who signed up this week and their activity levels within the platform",
    picture: <Signups />,
  },
  {
    label: "Migrate",
    icon: "git-branch",
    title: "Schema operations",
    text: "Manage migrations and database structure changes.",
    prompt: "Check my migration status and create a new user preferences table",
    picture: <Migrations />,
  },
  {
    label: "Administer",
    icon: "shield-check",
    title: "Database administration",
    text: "Handle backups, connection strings, and multi-database workflows.",
    prompt: "Create a new database from the most recent backup to my product db",
    picture: <TaskWindow title="Backups" icon="cloud-arrow-down" meta="daily" tasks={BACKUPS} />,
  },
  {
    label: "Develop",
    icon: "code",
    title: "Development workflow",
    text: "Bring database operations into the way you already code.",
    prompt: "Open Prisma Studio and show me the data in my users table",
    picture: <StudioTable />,
  },
];

/** What to ask: the prompt on the left, what comes back on the right. */
export function UseCases() {
  const tabs = USE_CASES.map(({ label, icon, title, text, prompt, picture }) => ({
    label,
    icon,
    body: (
      <Feature title={title} text={text} more={<PromptToCopy prompt={prompt} />} className="feature--match">
        {picture}
      </Feature>
    ),
  }));
  return <Tabs name="uses" tabs={tabs} className="tabs--feature reveal" />;
}
