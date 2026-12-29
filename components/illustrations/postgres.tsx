import { useId } from "react";
import art from "@/lib/art/art.json";
import { cx, vars } from "@/lib/cx";
import { parseSvg, withOwnIds } from "@/lib/svg";
import { CopyButton } from "../ui/copy-button";
import { CopyIcons } from "../ui/code-block";
import { DrawingPart, Icon } from "../ui/icon";
import { Base, Database, Illustration, Shine } from "./database";

// A field of databases: solid discs, faded as one group so no line shows through another
const FIELD = [0, 1, 2].flatMap((row) =>
  [0, 1, 2, 3, 4, 5, 6]
    .filter((column) => !(row === 1 && column === 3)) // the lit one stands here
    .map((column) => ({ row, column })),
);

export function DatabaseField() {
  return (
    <Illustration width={520} height={330} label="One lit Postgres database in a field of databases">
      <g className="db-field">
        {FIELD.map(({ row, column }) => (
          <g className="twinkle" style={vars({ i: (row * 3 + column * 5) % 7 })} key={`${row}-${column}`}>
            <Database
              x={60 + column * 66}
              y={96 + row * 92}
              width={46}
              discs={3}
              discHeight={10}
              gap={12}
              from={(row + column) % 5}
              light={false}
              base={false}
            />
          </g>
        ))}
      </g>
      <Database x={258} y={196} width={66} discs={4} lit from={3} />
      <Shine x={258} y={112} size={34} step={9} />
    </Illustration>
  );
}

// Three databases, one after the other: the "instant provisioning" picture of the Postgres design.
// Under them runs a straight rail, one stop for each database: work moves from left to right
const RAIL = 294;
const TRIO = [
  { x: 118, discs: 2, from: 2, stepAt: 4 },
  { x: 258, discs: 3, from: 9, stepAt: 11 },
  { x: 398, discs: 4, from: 17, stepAt: 20 },
];

const Stop = ({ x, step, lit }: { x: number; step: number; lit?: boolean }) => (
  <circle
    className={cx("rail__stop", lit && "rail__stop--lit", "pop")}
    style={vars({ i: step })}
    cx={x}
    cy={RAIL}
    r="4"
  />
);

const Track = ({ x, step }: { x: number; step: number }) => (
  <g style={vars({ i: step })}>
    <path className="rail__line" pathLength="1" d={`M${x + 12} ${RAIL}h112`} />
    <path className="rail__head pop" style={vars({ i: step + 4 })} d={`M${x + 119} ${RAIL - 5}l5 5-5 5`} />
    <path className="rail__light" pathLength="100" d={`M${x + 12} ${RAIL}h112`} />
  </g>
);

type DatabaseTrioProps = {
  /** Size of the Postgres elephant above the last database. */
  logo?: number;
  steps?: [name: string, branch: string][];
};

export function DatabaseTrio({ logo, steps }: DatabaseTrioProps) {
  const label = `Three databases built one after the other${logo ? ", the last one carries the Postgres elephant" : ""}`;
  return (
    <div className="trio">
      <ConnectionString className="trio__url" />
      <Illustration width={516} height={232} viewBox="0 72 516 232" label={label}>
        {TRIO.map(({ x, discs, from }, i) => (
          <Database
            key={x}
            x={x}
            y={244}
            width={80}
            discs={discs}
            discHeight={15}
            gap={22.5}
            from={from}
            lit={i === 2}
          />
        ))}
        <Stop x={118} step={4} />
        <Track x={118} step={6} />
        <Stop x={258} step={11} />
        <Track x={258} step={14} />
        <Stop x={398} step={19} lit />
        {logo && <Shine x={398} y={logo} size={46} step={23} />}
      </Illustration>
      {steps && (
        <ol className="trio__steps">
          {steps.map(([name, branch], i) => (
            <li className="trio__step pop" style={vars({ i: TRIO[i].stepAt })} key={name}>
              <span className="trio__name">{name}</span>
              <code className="trio__branch">
                <Icon name="git-branch" />
                {branch}
              </code>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

const DB_URL = "postgres://12e5daa5:sk_HsEc9lH@db.prisma.io:5432/postgres";

/** A connection string people can take with them: the whole line is the button. */
export function ConnectionString({ className }: { className?: string }) {
  return (
    <CopyButton className={cx("console-url", className)} text={DB_URL} aria-label="Copy connection string">
      <span className="status__dot" />
      <span className="console-url__text">{DB_URL}</span>
      <CopyIcons />
    </CopyButton>
  );
}

// The Figma drawing of the gladiator, cut into its pieces so each one can arrive on its own.
// Its ring of faded lines is left out: the lit base under it does that job here
const gladiator = parseSvg(art.gladiator).inner.replace(
  /<g fill="var\(--(?:color-)?accent\)" opacity="\.4">[\s\S]*?<\/g>/,
  "",
);

function cutGladiator(inner: string) {
  const figure = inner.match(/<g clip-path[\s\S]*?<\/g>/)![0];
  const [before, after] = inner.split(figure);
  const [, defs] = before.match(/<defs>([\s\S]*)<\/defs>/)!;
  const paths = before.match(/<path [^>]*\/>/g)!.slice(1); // the first one belongs to the defs
  return { defs, figure, shield: paths.slice(0, 3).join(""), list: paths.slice(3).join(""), lock: after };
}

const Part = ({ markup, step, className }: { markup: string; step: number; className?: string }) => (
  <g className="pop" style={vars({ i: step })}>
    <DrawingPart markup={markup} className={cx("part", className)} />
  </g>
);

export function Guardian() {
  const { defs, figure, shield, list, lock } = cutGladiator(withOwnIds(gladiator, useId().replace(/\W/g, "")));
  return (
    <Illustration
      width={483}
      height={300}
      label="A guardian with a shield, a checklist and a lock, standing in front of the Postgres elephant"
    >
      <Base x={245} y={205} radius={118} lit />
      <g className="guardian">
        <DrawingPart as="defs" markup={defs} />
        <Part markup={shield} step={6} className="part--slow" />
        <Part markup={list} step={10} className="part--left" />
        <Part markup={figure} step={2} />
        <Part markup={lock} step={14} className="part--right" />
      </g>
    </Illustration>
  );
}
