import { Shell } from "@/components/docs/shell";
import { ArticleList, ArticleSteps, InlineCode } from "@/components/sections/article";
import { CodeBlock } from "@/components/ui/code-block";
import type { Post } from "./types";

export const dataMigrations: Post = {
  slug: "data-migrations",
  date: "2026-05-06",
  title: "Data Migrations in Prisma 8",
  summary: "Backfill columns and move data in TypeScript, next to the schema change that needs it.",
  tags: ["ORM"],
  authors: ["will", "ankur"],
  intro:
    "Adding a required column to a full table takes more than a schema change. Somebody has to fill in the old rows. In Prisma 8, that step is part of the migration.",
  sections: [
    {
      title: "The two ways until now",
      body: (
        <ArticleList
          items={[
            "Write the update by hand in SQL. It is in the right place, but nothing checks it.",
            "Write a separate script. It has types, but it lives outside the migration history and breaks when a column gets a new name.",
          ]}
        />
      ),
    },
    {
      title: "One migration, three steps",
      body: (
        <>
          <p>
            Say every user needs a display name. Add the column, fill the empty rows, then make it required. The middle
            step is a <InlineCode>dataTransform</InlineCode> with two parts.
          </p>
          <ArticleSteps
            steps={[
              ["plus", "Add the column"],
              ["arrows-clockwise", "Fill old rows"],
              ["lock-simple", "Make it required"],
            ]}
          />
          <ArticleList
            items={[
              <>
                <InlineCode>check</InlineCode> finds out whether there is still something to do.
              </>,
              <>
                <InlineCode>run</InlineCode> makes the change, with the same typed queries as in your app.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      title: "What the database runs",
      body: (
        <>
          <p>
            The file compiles to <InlineCode>ops.json</InlineCode>, a plain list of operations. Each one has a test
            before, the change itself, and a test after. This is the middle step.
          </p>
          <CodeBlock
            file="What happens"
            code={`-- before: is there a user without a name?
SELECT "id" FROM "user" WHERE "displayName" IS NULL LIMIT 1;

-- change
UPDATE "user" SET "displayName" = 'Anonymous'
  WHERE "displayName" IS NULL;

-- after: nobody is left
SELECT NOT EXISTS (
  SELECT 1 FROM "user" WHERE "displayName" IS NULL
);`}
          />
        </>
      ),
    },
    {
      title: "Easy to review",
      body: (
        <p>
          Both files are committed, so a reviewer sees the intent and the exact SQL. The runner reads only the list and
          never runs your TypeScript again. A typo in a column name doesn’t compile, for you or for your agent.
        </p>
      ),
    },
    {
      title: "Every migration knows its own schema",
      body: (
        <p>
          A migration carries a snapshot of the contract before and after. An old one keeps working when the schema
          moves on, and the runner checks that the database matches both ends.
        </p>
      ),
    },
    {
      title: "MongoDB too",
      body: (
        <>
          <p>The same step works for documents, for example to give every product a status where it is missing.</p>
          <Shell command="npx prisma@latest orm init" />
        </>
      ),
    },
  ],
};
