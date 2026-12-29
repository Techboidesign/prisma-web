/** The shape of a heading and two lines of text that are on their way. */
export function Skeleton() {
  return (
    <div className="skeleton" aria-hidden="true">
      <span className="skeleton__line skeleton__line--short" />
      <span className="skeleton__line" />
      <span className="skeleton__line" />
    </div>
  );
}
