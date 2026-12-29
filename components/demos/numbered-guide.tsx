const steps = [
  ["Create a database", "Run one command, no account needed."],
  ["Connect your app", "Paste the connection string."],
  ["Ship it", "Deploy from your repo."],
];

export default function NumberedGuideDemo() {
  return (
    <div className="example__wide">
      <ol className="doc-steps">
        {steps.map(([title, text]) => (
          <li className="doc-steps__item" key={title}>
            <h3 className="heading heading--sm">{title}</h3>
            <p className="docs__text">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
