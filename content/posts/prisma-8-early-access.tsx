import { Callout } from "@/components/docs/doc-content";
import { Shell } from "@/components/docs/shell";
import { CodeBlock } from "@/components/ui/code-block";
import type { Post } from "./types";

export const prisma8EarlyAccess: Post = {
  slug: "prisma-8-early-access",
  date: "2026-05-22",
  title: "Prisma 8 Early Access: Write Your Contract, Prompt Your Agent, Ship Your App",
  summary:
    "Describe your data layer as a contract. Migrations, type-safe queries and upgrades follow from it, so your agent can take them over.",
  tags: ["ORM"],
  authors: ["ankur", "will"],
  intro:
    "Prisma 8 is open for Early Access on Postgres and MongoDB. You describe your data once, and your agent takes care of the queries, migrations and upgrades that follow.",
  art: "contract",
  sections: [
    {
      title: "Start with one command",
      body: (
        <>
          <p>
            The command sets up a project and installs a set of skills, so your agent knows Prisma from the first
            prompt. You learn the framework by watching it work.
          </p>
          <Shell command="npm create prisma@latest" />
        </>
      ),
    },
    {
      title: "Write the contract",
      body: (
        <>
          <p>
            The contract is the one place that says what your data looks like. Queries are checked against it, and
            autocomplete reads from it.
          </p>
          <CodeBlock
            file="contract.prisma"
            code={`model Book {
  id       String   @id @default(uuid())
  title    String
  author   String
  addedAt  DateTime @default(now())
}`}
          />
        </>
      ),
    },
    {
      title: "Let the agent write the queries",
      body: (
        <p>
          Ask for the books of last week in plain words. The agent writes the query, reads the type errors, and corrects
          itself until it compiles. The feedback is quick because it comes from the contract, not from production.
        </p>
      ),
    },
    {
      title: "Migrations follow from the change",
      body: (
        <>
          <p>
            Change the contract and Prisma plans the way there. You get a migration in TypeScript that you can read and
            edit, and a list of the exact operations that will run.
          </p>
          <Shell command={'prisma-next migrate --db "$DATABASE_URL"'} />
          <p>
            On Postgres everything runs in one transaction, so a failed step undoes the rest. On MongoDB every step is
            safe to run again.
          </p>
        </>
      ),
    },
    {
      title: "Branches that don’t collide",
      body: (
        <p>
          Migration history works like git. When two branches start from the same point, the graph shows both paths, and
          an agent can move its own branch on top of the other.
        </p>
      ),
    },
    {
      title: "Try it",
      body: (
        <>
          <p>Already have a project? Add Prisma 8 to it with one command.</p>
          <Shell command="npx prisma@latest orm init" />
          <Callout title="Not for production yet">
            This is an early version. For production apps, Prisma 7 is the right choice today.
          </Callout>
        </>
      ),
    },
  ],
};
