import { Callout } from "@/components/docs/doc-content";
import { Shell } from "@/components/docs/shell";
import { ArticleList, ArticleSteps, InlineCode } from "@/components/sections/article";
import { CodeBlock } from "@/components/ui/code-block";
import type { Post } from "./types";

export const postgresPubSub: Post = {
  slug: "postgres-pub-sub",
  date: "2026-05-04",
  title: "You Don’t Need Redis, Postgres Already Has Pub/Sub",
  summary: "LISTEN and NOTIFY are built in. Make a small real-time app with Bun, pg and Prisma Postgres.",
  tags: ["Education"],
  authors: ["ankur"],
  intro:
    "You want one part of your app to know when something happens in another. Before you add Redis for that, look at two commands your database already has.",
  sections: [
    {
      title: "What pub/sub means",
      body: (
        <p>
          One part publishes an event, others subscribe to it. Someone signs up, and the welcome email and the dashboard
          react on their own, without holding up the signup.
        </p>
      ),
    },
    {
      title: "LISTEN and NOTIFY",
      body: (
        <>
          <p>
            <InlineCode>LISTEN</InlineCode> subscribes a connection to a channel. <InlineCode>NOTIFY</InlineCode> sends
            a message to everyone who listens. A channel is only a name.
          </p>
          <ArticleSteps
            steps={[
              ["broadcast", "Publish"],
              ["database", "Postgres channel"],
              ["bell-ringing", "Everyone listening"],
            ]}
          />
          <CodeBlock
            file="events.sql"
            code={`LISTEN app_events;

SELECT pg_notify('app_events', 'user.created');`}
          />
        </>
      ),
    },
    {
      title: "Try it with Bun",
      body: (
        <>
          <p>
            Make a project, add <InlineCode>pg</InlineCode>, and open two connections in one script. The first listens,
            the second sends. The message arrives right away.
          </p>
          <Shell
            command={`mkdir postgres-pubsub-demo
cd postgres-pubsub-demo
bun init -y
bun add pg
bun add -d @types/pg`}
          />
        </>
      ),
    },
    {
      title: "Where it fits",
      body: (
        <ArticleList
          items={[
            "Refresh a dashboard when data changes",
            "Tell a worker that there are new rows",
            "Clear a cache in memory",
            "Try out events before you run another service",
          ]}
        />
      ),
    },
    {
      title: "Where it doesn’t",
      body: (
        <>
          <p>
            Messages are not saved. If nobody listens, they are gone. So it is no replacement for a job queue, for
            retries, or for a history of events.
          </p>
          <Callout title="For work you can’t lose">
            Write the event to a table first and send only its id. The worker reads the row, and nothing is lost if it
            was asleep.
          </Callout>
        </>
      ),
    },
  ],
};
