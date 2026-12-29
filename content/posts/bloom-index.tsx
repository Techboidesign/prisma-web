import { Callout } from "@/components/docs/doc-content";
import { ArticleList, ArticleTable, InlineCode } from "@/components/sections/article";
import { CodeBlock } from "@/components/ui/code-block";
import type { Post } from "./types";

export const bloomIndex: Post = {
  slug: "bloom-index",
  date: "2026-05-28",
  title: "Bloom Filters in Postgres: The Index Type Most Developers Overlook",
  summary:
    "One bloom index can replace a stack of B-trees on a wide table. The concept, the extension, and a benchmark to run yourself.",
  tags: ["Prisma Postgres"],
  authors: ["ankur"],
  intro:
    "A table with many columns and unpredictable filters usually ends up with one index per column. Postgres has had a smaller answer since version 9.6.",
  art: "bloom",
  sections: [
    {
      title: "What a bloom filter is",
      body: (
        <>
          <p>
            A bloom filter remembers which items it has seen without storing them. It is a row of bits that all start at
            zero. Adding an item switches a few of them on, and bits are never switched off again.
          </p>
          <p>
            That makes the answers lopsided. “No” is always right. “Yes” means “probably”, because other items may have
            switched on the same bits.
          </p>
        </>
      ),
    },
    {
      title: "How the hashing works",
      body: (
        <p>
          Each item goes through several hash functions, three in our example. Every result points to one position in
          the row of bits. Inserting sets those positions, and a lookup checks whether all of them are set.
        </p>
      ),
    },
    {
      title: "From filter to index",
      body: (
        <>
          <p>
            A bloom index keeps one small signature per table row, built from all the columns you index. A query hashes
            the values it filters on, scans the signatures, and checks the matching rows in the table itself.
          </p>
          <CodeBlock
            file="cache.sql"
            code={`CREATE EXTENSION IF NOT EXISTS bloom;

CREATE INDEX cache_bloom_idx ON cache_entries
  USING bloom (
    tenant_id, user_id, endpoint,
    locale, region, api_version
  );`}
          />
        </>
      ),
    },
    {
      title: "Compared with a stack of B-trees",
      body: (
        <>
          <p>
            We filled a cache table with 10,000 rows and ran the same lookups twice: once with six B-trees, once with a
            single bloom index on the same six columns.
          </p>
          <ArticleTable
            head={["", "Six B-trees", "One bloom index"]}
            rows={[
              ["Size", "2.5x", "1x"],
              ["Indexes updated per write", "6", "1"],
              ["Lookups", "Fastest", "Slightly slower, rows are rechecked"],
              ["Ranges and sorting", "Yes", "No"],
            ]}
          />
        </>
      ),
    },
    {
      title: "When to use it",
      body: (
        <ArticleList
          items={[
            "The table is wide, and people filter on any mix of its columns.",
            "The filters ask for exact values.",
            "Many B-trees cost too much space or slow down writes.",
          ]}
        />
      ),
    },
    {
      title: "When to skip it",
      body: (
        <>
          <ArticleList
            items={[
              "You filter on one or two known columns. A B-tree is better.",
              <>
                You need ranges, prefixes, sorting or <InlineCode>LIKE</InlineCode>.
              </>,
              "The table is small enough to scan.",
            ]}
          />
          <Callout title="Available on Prisma Postgres">
            The extension is part of Postgres itself. One statement turns it on.
          </Callout>
        </>
      ),
    },
  ],
};
