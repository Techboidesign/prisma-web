import { Callout } from "@/components/docs/doc-content";
import { ArticleList } from "@/components/sections/article";
import { CodeBlock } from "@/components/ui/code-block";
import type { Post } from "./types";

export const notTheBottleneck: Post = {
  slug: "not-the-bottleneck",
  date: "2026-05-12",
  title: "Your Database Might Not Be the Bottleneck",
  summary:
    "Slow APIs often lose their time before Postgres is involved: in parsing, middleware and repeated work on objects.",
  tags: [],
  authors: ["mike"],
  intro:
    "A route takes 400 ms, so everyone looks for a missing index. Often the time is gone before the first query starts.",
  sections: [
    {
      title: "Two versions of one app",
      body: (
        <p>
          We built the same Hono app twice, with the same routes, database and ORM. One of them felt clearly slower
          under load. The difference was only in the work around the queries.
        </p>
      ),
    },
    {
      title: "What the slow one does",
      body: (
        <>
          <p>
            It takes every request apart, copies the pieces, and throws them away. This runs for every route, even for
            the health check.
          </p>
          <CodeBlock
            file="slow.ts"
            code={`app.use(async (c, next) => {
  const clonedRequest = {
    method: c.req.method,
    path: c.req.path,
    query: c.req.query(),
  };

  JSON.parse(JSON.stringify(clonedRequest));

  await next();
});`}
          />
        </>
      ),
    },
    {
      title: "What the fast one does",
      body: (
        <>
          <p>
            It reads what a route needs, once, in the route that needs it. Shared parsing sits in small helpers instead
            of middleware that runs for everything.
          </p>
          <CodeBlock
            file="fast.ts"
            code={`appRoutes.get("/app/static", (c) => {
  const view = c.req.query("view");
  const section = c.req.query("section");

  return c.json(getStaticData({ view, section }));
});`}
          />
        </>
      ),
    },
    {
      title: "Why it stays hidden",
      body: (
        <p>
          A dashboard that reads from several tables is slow for good reasons, so nobody looks further. Cheap routes are
          honest. A health check has no query to blame, so its time is what your app costs on every request.
        </p>
      ),
    },
    {
      title: "What to look for",
      body: (
        <ArticleList
          items={[
            "The same URL parsed more than once",
            "Objects copied just in case",
            "Data turned into JSON before the framework does it again",
            "Middleware on routes that don’t use it",
            "Logging that makes the request wait",
          ]}
        />
      ),
    },
    {
      title: "The database still matters",
      body: (
        <>
          <p>
            Missing indexes, huge joins and loading too much are real problems. If you need a count, don’t load every
            record. If you need five fields, don’t fetch the whole relation.
          </p>
          <Callout title="Start with the cheapest route">
            If your health check is slow, no index will help. Look at the app first, then at Postgres.
          </Callout>
        </>
      ),
    },
  ],
};
