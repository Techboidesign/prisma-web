import { Callout } from "@/components/docs/doc-content";
import { Shell } from "@/components/docs/shell";
import { ArticleList, ArticleTable } from "@/components/sections/article";
import type { Post } from "./types";

export const aprilMilestone: Post = {
  slug: "april-milestone",
  date: "2026-05-11",
  title: "Prisma 8: April Milestone Complete, the Extension API Is Open",
  summary:
    "The first four extensions shipped: pgvector, arktype-json, ParadeDB and CipherStash. Outside authors can start too.",
  tags: ["ORM"],
  authors: ["will"],
  intro:
    "April was about one goal: an extension API that people outside our team can build on. It is open now, and four extensions already use it.",
  sections: [
    {
      title: "The first four extensions",
      body: (
        <>
          <ArticleTable
            head={["Extension", "What it adds"]}
            rows={[
              ["pgvector", "Vector columns and similarity search"],
              ["arktype-json", "JSON columns with a checked shape"],
              ["ParadeDB", "Full-text search indexes"],
              ["CipherStash", "Encrypted data you can still search"],
            ]}
          />
          <p>
            An extension can bring its own data types, query operations and migration steps. CipherStash was built by
            the CipherStash team.
          </p>
        </>
      ),
    },
    {
      title: "What else landed",
      body: (
        <>
          <p>More than 2,000 commits went into the repository in April.</p>
          <ArticleList
            items={[
              <>
                <strong>Migrations</strong> can be written in TypeScript, including steps that move data.
              </>,
              <>
                <strong>Contracts</strong> can be written in Prisma’s own language or in TypeScript, with the same
                result.
              </>,
              <>
                <strong>Transactions</strong> work on Postgres, also for the SQL query builder.
              </>,
              <>
                <strong>React Server Components</strong> share one connection pool and cache their queries.
              </>,
              <>
                <strong>MongoDB</strong> has typed queries, real migrations and an aggregation builder.
              </>,
              <>
                <strong>SQLite</strong> runs as a first proof that new databases can be added.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      title: "What did not make it",
      body: (
        <p>
          Streaming subscriptions moved to May. They need more work on cancelling, cleaning up, and passing changes
          through middleware. Supabase support depends on them.
        </p>
      ),
    },
    {
      title: "Next: an easier start",
      body: (
        <>
          <p>
            May is about the first hour with Prisma 8: setting up a project, updating the database, and error messages
            that say what to do.
          </p>
          <Shell
            command={`npx prisma@latest orm init
npx prisma@latest migration plan`}
          />
          <Callout title="Expect changes">
            The API still moves, and updates may break things. Prisma 7 stays the choice for production.
          </Callout>
        </>
      ),
    },
  ],
};
