import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { Feed, FeedItem, feedOptions, FeedSection, itemEntry, type FeedItemProps } from "@/components/sections/feed";
import { posts } from "@/content/posts";
import { vars } from "@/lib/cx";
import { day } from "@/lib/dates";
import { featured } from "./_components/featured";
import { authorNames, BlogClosing, Byline, LeadCard, leadEntry } from "./_components/post-card";

export const metadata: Metadata = {
  title: "Blog | Prisma",
  description: "How we build Prisma, what we ship, and how to get more out of your database.",
};

const leadEntries = featured.map((post, i) => leadEntry(post, i === 0));
const items: FeedItemProps[] = posts
  .filter((post) => !featured.includes(post))
  .map(({ slug, date, title, summary, tags, authors }) => ({
    date,
    title,
    to: `/blog/${slug}`,
    text: summary,
    tags,
    keywords: authorNames(authors),
    foot: <Byline authors={authors} />,
  }));
const itemEntries = items.map(itemEntry);
const entries = [...leadEntries, ...itemEntries];
const options = feedOptions("All posts", ["ORM", "AI", "Education", "Prisma Postgres"], entries);

export default function Blog() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="grid" />
        <div className="hero__body hero__body--start">
          <h1 className="display">Blog</h1>
          <p className="subtitle" style={vars({ i: 1 })}>
            How we build Prisma, what we ship, and how to get more out of your database.
          </p>
          <p className="small" style={vars({ i: 2 })}>
            Latest post <strong>{day(posts[0].date)}</strong>
          </p>
        </div>
      </section>
      <section className="section section--flush" aria-label="Posts">
        <Feed search="Search the blog" groups={[{ legend: "Topic", name: "topic", options }]} entries={entries}>
          <FeedSection entries={leadEntries}>
            <h2 className="feed__title">Featured</h2>
            <div className="leads">
              {featured.map((post, i) => (
                <LeadCard post={post} wide={i === 0} key={post.slug} />
              ))}
            </div>
          </FeedSection>
          <FeedSection entries={itemEntries}>
            <h2 className="feed__title">More from May 2026</h2>
            {items.map((item) => (
              <FeedItem {...item} key={item.title} />
            ))}
          </FeedSection>
        </Feed>
      </section>
      <BlogClosing second={{ label: "Read the docs", to: "docs", icon: "book-open" }} />
    </>
  );
}
