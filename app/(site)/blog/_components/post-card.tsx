import { feedEntry, Filterable } from "@/components/sections/feed";
import { Button } from "@/components/ui/button";
import { Photo } from "@/components/ui/quote";
import { SiteLink } from "@/components/ui/site-link";
import { Closing } from "@/components/ui/section";
import { AUTHORS, type AuthorId, type Post } from "@/content/posts";
import { cx } from "@/lib/cx";
import { day } from "@/lib/dates";
import type { LinkTarget } from "@/lib/links";
import { PostArt } from "./post-art";

export const authorNames = (authors: AuthorId[]) => authors.map((id) => AUTHORS[id]);

/** Faces and names. It goes inside an element with the class "byline". */
export function Authors({ authors }: { authors: AuthorId[] }) {
  return (
    <>
      <span className="avatar-stack">
        {authors.map((id) => (
          <Photo file={`author-${id}`} className="avatar avatar--sm" size={28} key={id} />
        ))}
      </span>
      {authorNames(authors).join(", ")}
    </>
  );
}

export const Byline = ({ authors }: { authors: AuthorId[] }) => (
  <span className="byline">
    <Authors authors={authors} />
  </span>
);

export const leadEntry = ({ tags, date, title, summary, authors }: Post, wide?: boolean) =>
  feedEntry(tags, day(date), title, wide ? summary : "", ...authorNames(authors));

/** A featured post with its picture. The wide one also shows the summary. */
export function LeadCard({ post, wide }: { post: Post; wide?: boolean }) {
  const { slug, date, title, summary, tags, authors, art } = post;
  return (
    <Filterable entry={leadEntry(post, wide)} className={cx("lead", wide && "lead--wide")}>
      <div className="lead__art" data-live="">
        {art && <PostArt art={art} />}
      </div>
      <div className="lead__body">
        <p className="lead__meta">
          <span className="tag">{tags[0]}</span>
          <time dateTime={date}>{day(date)}</time>
        </p>
        <h3 className={cx("heading", wide && "heading--lg")}>
          <SiteLink className="feed__link" to={`/blog/${slug}`}>
            {title}
          </SiteLink>
        </h3>
        {wide && <p className="copy">{summary}</p>}
        <Byline authors={authors} />
      </div>
    </Filterable>
  );
}

/** The end of the list and of every post. Only the second button differs. */
export function BlogClosing({ second }: { second: { label: string; to: LinkTarget; icon: string } }) {
  return (
    <Closing
      title="Build what you just read"
      text="Spin up a Postgres database and try it in minutes."
      note="Free to get started, no credit card needed."
    >
      <Button to="console">Create your first database</Button>
      <Button to={second.to} variant="secondary" icon={second.icon}>
        {second.label}
      </Button>
    </Closing>
  );
}
