import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { day } from "@/lib/dates";
import type { LinkTarget } from "@/lib/links";
import { slug } from "@/lib/slug";
import { Icon } from "../ui/icon";
import { SiteLink } from "../ui/site-link";
import { FeedFilter, Filterable, type FeedEntry, type FeedFilterProps, type FeedGroup } from "./feed-filter";

// A list people can filter and search: Blog, Changelog and Ecosystem share it
export { FeedCount, FeedSection, Filterable } from "./feed-filter";
export type { FeedEntry, FeedGroup };

export function Feed(props: FeedFilterProps) {
  return <FeedFilter {...props} searchIcon={<Icon name="magnifying-glass" />} />;
}

/** The search entry of an item: its tags and every word it shows. */
export const feedEntry = (tags: string[], ...words: string[]): FeedEntry => ({
  tags: tags.map(slug),
  text: [...words, ...tags].join(" "),
});

/** Options with a count for each tag. The first one shows everything. */
export const feedOptions = (allLabel: string, tags: string[], entries: FeedEntry[]): FeedGroup["options"] => [
  ["all", allLabel, entries.length],
  ...tags.map((tag): FeedGroup["options"][number] => [
    slug(tag),
    tag,
    entries.filter((entry) => entry.tags.includes(slug(tag))).length,
  ]),
];

export type FeedItemProps = {
  /** 2026-05-06 */
  date: string;
  title: string;
  to: LinkTarget;
  text: string;
  tags: string[];
  foot?: ReactNode;
  lit?: boolean;
  /** Shown in place of the full date, when a title above already says the year. */
  dateLabel?: string;
  /** Words the search also finds, for what is in the foot. */
  keywords?: string[];
};

/** The search entry of a FeedItem, for the lists that Feed and FeedSection need. */
export const itemEntry = ({ date, dateLabel = day(date), title, text, tags, keywords = [] }: FeedItemProps) =>
  feedEntry(tags, dateLabel, title, text, ...keywords);

export function FeedItem(props: FeedItemProps) {
  const { date, dateLabel = day(date), title, to, text, tags, foot, lit } = props;
  return (
    <Filterable entry={itemEntry(props)} className={cx("feed__item", lit && "feed__item--lit")}>
      <time className="feed__date" dateTime={date}>
        {dateLabel}
      </time>
      <div className="feed__body">
        <h3 className="heading">
          <SiteLink className="feed__link" to={to}>
            {title}
          </SiteLink>
        </h3>
        <p className="copy">{text}</p>
        <div className="feed__foot">
          {tags.map((tag) => (
            <span className="tag tag--neutral" key={tag}>
              {tag}
            </span>
          ))}
          {foot}
        </div>
      </div>
    </Filterable>
  );
}
