import { Callout } from "@/components/docs/doc-content";
import { Shell } from "@/components/docs/shell";
import { ArticleList, ArticleTable, InlineCode, TagRow } from "@/components/sections/article";
import type { Post } from "./types";

export const createPrisma: Post = {
  slug: "create-prisma",
  date: "2026-05-06",
  title: "Introducing Create-Prisma: Start a Prisma App With One Command",
  summary:
    "A new CLI that sets up an app with a starter schema, seed data and scripts, and Prisma Postgres if you want it.",
  tags: ["ORM"],
  authors: ["aman"],
  intro:
    "A schema, scripts, a seed file, a connection string, a client and a first migration. That used to be your first half hour with Prisma. Now it is one command.",
  opening: <Shell command="npm create prisma@stable" />,
  sections: [
    {
      title: "Pick your framework",
      body: (
        <>
          <p>
            Every framework wants the Prisma files somewhere else. The command knows where they go, with nine templates
            to choose from.
          </p>
          <TagRow
            tags={["Next.js", "Hono", "Nuxt", "SvelteKit", "Astro", "NestJS", "Elysia", "TanStack Start", "Turborepo"]}
          />
          <p>You can answer the questions one by one, or give all the answers at once.</p>
          <Shell
            command={`npm create prisma@stable -- --name my-api --template hono --provider postgresql
cd my-api
npm run dev`}
          />
        </>
      ),
    },
    {
      title: "What you get",
      body: (
        <ArticleList
          items={[
            <>
              A schema with a small <InlineCode>User</InlineCode> model, and data to fill it
            </>,
            "Scripts to generate, migrate and seed",
            <>
              A client that is ready to import, and an <InlineCode>.env</InlineCode> file
            </>,
            "An example query, so the first page shows real data",
          ]}
        />
      ),
    },
    {
      title: "It brings a database",
      body: (
        <>
          <p>
            No Postgres at hand? The command can create a Prisma Postgres database, save the connection string, run the
            first migration and add the sample data.
          </p>
          <Shell
            command={`npm create prisma@stable -- \\
  --name my-app \\
  --template next \\
  --provider postgresql \\
  --prisma-postgres`}
          />
          <Callout title="Yours for 72 hours">
            The database is temporary until you claim it. Claim it, and it moves to your account.
          </Callout>
        </>
      ),
    },
    {
      title: "Ready for your agent and editor",
      body: (
        <ArticleTable
          head={["Option", "What it adds"]}
          rows={[
            [<InlineCode>--skills</InlineCode>, "Prisma skills for coding agents"],
            [<InlineCode>--mcp</InlineCode>, "The Prisma MCP server"],
            [<InlineCode>--extension</InlineCode>, "The Prisma extension for your editor"],
          ]}
        />
      ),
    },
  ],
};
