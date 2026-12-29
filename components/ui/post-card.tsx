type PostCardProps = { image: string; tag: string; title: string; byline: string };

/** An article, a piece of news or a customer story. */
export function PostCard({ image, tag, title, byline }: PostCardProps) {
  return (
    <article className="post">
      <img className="post__image" src={`/img/${image}.webp`} alt="" width={480} height={270} loading="lazy" />
      <div className="post__body">
        <span className="tag">{tag}</span>
        <h3 className="heading">{title}</h3>
        <p className="note">{byline}</p>
      </div>
    </article>
  );
}
