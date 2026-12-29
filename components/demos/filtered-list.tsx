import { Feed, FeedItem, feedOptions, itemEntry, type FeedItemProps } from "@/components/sections/feed";

const posts: FeedItemProps[] = [
  {
    date: "2026-05-06",
    title: "Data Migrations in Prisma 8",
    text: "Backfill columns and move data in TypeScript.",
    tags: ["ORM"],
    to: "https://www.prisma.io/blog",
  },
  {
    date: "2026-05-20",
    title: "Agentic Engineering at Prisma",
    text: "How our agents work across repositories.",
    tags: ["AI"],
    to: "https://www.prisma.io/blog",
  },
];
const entries = posts.map(itemEntry);

export default function FilteredListDemo() {
  return (
    <div className="example__wide">
      <Feed
        search="Search posts"
        entries={entries}
        groups={[{ legend: "Topic", name: "sample-topic", options: feedOptions("All posts", ["ORM", "AI"], entries) }]}
      >
        {posts.map((post) => (
          <FeedItem {...post} key={post.title} />
        ))}
      </Feed>
    </div>
  );
}
