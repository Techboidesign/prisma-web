import { Frame, Lines, Live, Token } from "@/components/illustrations/frame";
import { Icon } from "@/components/ui/icon";
import { cx, vars } from "@/lib/cx";

// Latency per database: Prisma ORM is the second bar of each group
const RUNS = [
  [62, 34, 88],
  [40, 22, 71],
  [55, 30, 64],
  [36, 28, 90],
  [70, 41, 79],
  [48, 26, 58],
  [66, 38, 84],
  [44, 24, 73],
  [58, 33, 67],
];
const FACTS = [
  ["Total queries", "660k"],
  ["Cacheable", "200"],
  ["Cache hit ratio", "55.7%"],
];

export function BenchmarkPanel() {
  return (
    <div className="panel" data-live="">
      <div className="bench">
        <dl className="bench__facts">
          {FACTS.map(([label, value]) => (
            <div className="bench__fact" key={label}>
              <dt className="bench__label">{label}</dt>
              <dd className="bench__value">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="bars" aria-hidden="true">
          <div className="bars__plot">
            {RUNS.map((group, i) => (
              <div className="bars__group" key={i}>
                {group.map((value, j) => (
                  <span
                    className={cx("bars__bar", j === 1 && "bars__bar--lit")}
                    style={vars({ v: value, i: i + j })}
                    key={j}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="bars__legend">
            <span className="bars__key bars__key--lit">Prisma ORM</span>
            <span className="bars__key">Other ORMs</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const SUGGESTIONS = ["contains", "endsWith", "equals", "gt", "gte"];

/** A query half typed, with the editor offering the filters that fit. */
export function ClientDemo() {
  const lines = [
    <>
      <Token>await</Token> prisma.user
    </>,
    <>
      {"  ."}
      <Token kind="fn">findUnique</Token>
      {"({"}
    </>,
    <>
      {"    where: { email: "}
      <Token kind="str">&#39;alice@prisma.io&#39;</Token>
      {" }"}
    </>,
    "  })",
    <>
      {"  ."}
      <Token kind="fn">posts</Token>
      {"({"}
    </>,
    "    where: {",
    <>
      {"      title: { "}
      <span className="caret caret--text">|</span>
    </>,
  ];
  return (
    <Live>
      <Frame title="index.tsx">
        <Lines lines={lines} />
        <div className="suggest pop" style={vars({ i: 9 })}>
          {SUGGESTIONS.map((name, i) => (
            <span
              className={cx("suggest__item row-in", i === 0 && "suggest__item--on")}
              style={vars({ i: i + 10 })}
              key={name}
            >
              <Icon name="cube" />
              {name}
            </span>
          ))}
        </div>
      </Frame>
    </Live>
  );
}
