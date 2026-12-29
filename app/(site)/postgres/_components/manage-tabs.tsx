import type { ReactNode } from "react";
import {
  AgentChat,
  Migrations,
  QueryInsights,
  StudioTable,
  TypeErrorDemo,
} from "@/components/illustrations/product-demos";
import { Feature } from "@/components/sections/feature";
import { Tabs } from "@/components/ui/tabs";

type Topic = { label: string; icon: string; title: string; text: string; picture: ReactNode };

const TOPICS: Topic[] = [
  {
    label: "Manage Postgres",
    icon: "chart-line-up",
    title: "Understand why your queries are slow",
    text: "Query Insights shows how your database queries behave in production. Spot slow queries, see key performance metrics, and get an AI prompt to fix them in your favorite AI editor. It is included in Prisma Postgres at no extra cost.",
    picture: <QueryInsights />,
  },
  {
    label: "Typesafe",
    icon: "code",
    title: "Write readable, type-safe code",
    text: "Your editor autocompletes field names and knows column types as you write queries. Type safety with Prisma ORM catches errors before runtime, so you can build faster.",
    picture: <TypeErrorDemo />,
  },
  {
    label: "Create DB",
    icon: "database",
    title: "Create databases instantly",
    text: "Use the API to create databases whenever you need them. Get a preview database for each PR that your team can actually query and test against.",
    picture: <Migrations />,
  },
  {
    label: "AI Tools",
    icon: "robot",
    title: "Optimized for AI coding",
    text: "Your tools, Cursor, Claude Code, Warp, understand your database straight away and already speak Prisma. The MCP server and the declarative Prisma Schema help your AI agent write migrations, generate queries, and manage your databases.",
    picture: <AgentChat />,
  },
  {
    label: "Console",
    icon: "table",
    title: "Manage databases with your team",
    text: "Explore and edit data visually with Prisma Studio, built into the Console or running locally. Your team can access databases, monitor usage, and manage all projects and settings from one interface.",
    picture: <StudioTable />,
  },
];

export function ManageTabs() {
  const tabs = TOPICS.map(({ label, icon, title, text, picture }) => ({
    label,
    icon,
    body: (
      <Feature title={title} text={text}>
        {picture}
      </Feature>
    ),
  }));
  return <Tabs name="postgres" tabs={tabs} className="tabs--feature reveal" />;
}
