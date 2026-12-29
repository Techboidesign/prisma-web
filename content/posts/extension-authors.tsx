import { Callout } from "@/components/docs/doc-content";
import { ArticleList, ArticleTable, InlineCode } from "@/components/sections/article";
import { CodeBlock } from "@/components/ui/code-block";
import type { Post } from "./types";

export const extensionAuthors: Post = {
  slug: "extension-authors",
  date: "2026-05-07",
  title: "Prisma 8: A Call for Extension Authors",
  summary:
    "The core knows nothing about specific databases. Postgres and vector search are extensions, on the same API that is open to you.",
  tags: ["ORM"],
  authors: ["will", "ankur"],
  intro:
    "The core of Prisma 8 is small on purpose. It doesn’t know what Postgres is. Everything about a database lives in an extension, and you can write one too.",
  sections: [
    {
      title: "Postgres is an extension",
      body: (
        <p>
          The core understands contracts, plans and the life of a query. SQL, Postgres, vectors and typed JSON are all
          added from outside, through one public interface. Our team uses the same one as you.
        </p>
      ),
    },
    {
      title: "What an extension can contain",
      body: (
        <>
          <ArticleTable
            head={["Layer", "Example"]}
            rows={[
              ["Contract", "A new column type"],
              ["Query", "A new operator"],
              ["Runtime", "Turning stored values into JavaScript, and back"],
              ["Migration", "Steps that create an index"],
            ]}
          />
          <p>Use one layer or all four. The result is a normal npm package that people add with one line.</p>
          <CodeBlock file="prisma.config.ts" code="extensions: [pgvector]," />
        </>
      ),
    },
    {
      title: "Three to copy from",
      body: (
        <ArticleList
          items={[
            <>
              <strong>pgvector</strong> covers three layers: a vector column, two ways to compare vectors, and the
              conversion to numbers.
            </>,
            <>
              <strong>arktype-json</strong> connects a validation library, so JSON columns have a type.
            </>,
            <>
              <strong>ParadeDB</strong> starts with the contract only: search indexes with twelve tokenizers.
            </>,
          ]}
        />
      ),
    },
    {
      title: "Ideas we would love to see",
      body: (
        <ArticleList
          items={[
            "PostGIS, trigram search or partitioning",
            "JSON columns with zod or valibot",
            "Tracing with Sentry or OpenTelemetry",
            "A package with the rules of your own company",
          ]}
        />
      ),
    },
    {
      title: "What you get from us",
      body: (
        <p>
          If we would install it ourselves, we write about it on the blog, share it on our channels, and list it in the
          coming extensions directory.
        </p>
      ),
    },
    {
      title: "The fastest way to start",
      body: (
        <>
          <p>
            Clone <InlineCode>prisma/prisma</InlineCode> and point your coding agent at it. The architecture docs and
            the three examples give it enough to set up a package from a description.
          </p>
          <Callout title="Show us what you make">
            Share it in <InlineCode>#prisma-next</InlineCode> on our Discord.
          </Callout>
        </>
      ),
    },
  ],
};
