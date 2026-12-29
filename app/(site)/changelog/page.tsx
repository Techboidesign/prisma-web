import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import {
  Feed,
  FeedCount,
  FeedItem,
  feedOptions,
  FeedSection,
  itemEntry,
  type FeedItemProps,
} from "@/components/sections/feed";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Closing } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { releases } from "@/content/releases";
import { vars } from "@/lib/cx";
import { day, month } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Changelog | Prisma",
  description: "New features, improvements and fixes across Prisma Compute, Postgres, ORM and Studio.",
};

const items: FeedItemProps[] = releases.map(({ date, title, products, text }, i) => ({
  date,
  dateLabel: day(date).replace(/ \d{4}$/, ""), // the month heading says the year
  title,
  to: `https://www.prisma.io/changelog/${date}`,
  text,
  tags: products,
  lit: i === 0,
}));
const months = [...new Set(items.map(({ date }) => month(date)))].map((name) => {
  const released = items.filter(({ date }) => month(date) === name);
  return { name, released, entries: released.map(itemEntry) };
});
const entries = months.flatMap((group) => group.entries);
const options = feedOptions("All releases", ["Compute", "Postgres", "ORM", "Studio"], entries);

export default function Changelog() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="grid" />
        <div className="hero__body hero__body--start">
          <h1 className="display">Changelog</h1>
          <p className="subtitle" style={vars({ i: 1 })}>
            New features, improvements and fixes across Compute, Postgres, ORM and Studio. A new release most weeks.
          </p>
          <p className="small" style={vars({ i: 2 })}>
            Latest release <strong>{day(releases[0].date)}</strong>
          </p>
        </div>
      </section>
      <section className="section section--flush" aria-label="Releases">
        <Feed search="Search releases" groups={[{ legend: "Product", name: "product", options }]} entries={entries}>
          {months.map(({ name, released, entries }) => (
            <FeedSection className="feed__month" entries={entries} key={name}>
              <h2 className="feed__title">
                {name}
                <span className="tag feed__badge">
                  <FeedCount entries={entries} />
                  <span className="visually-hidden"> listed</span>
                </span>
              </h2>
              <div className="feed__line">
                {released.map((item) => (
                  <FeedItem {...item} key={item.title} />
                ))}
              </div>
            </FeedSection>
          ))}
          <p className="feed__more">
            <SiteLink className="link" to="https://www.prisma.io/changelog">
              Releases before 2026 <Icon name="arrow-up-right" />
            </SiteLink>
          </p>
        </Feed>
      </section>
      <Closing
        title="Try the latest release"
        text="Everything on this page is ready to use today."
        note="Free to get started, no credit card needed."
      >
        <Button to="console">Get started free</Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
    </>
  );
}
