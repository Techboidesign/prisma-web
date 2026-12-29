import { Fragment, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import type { Post } from "@/content/posts";
import { cx, vars } from "@/lib/cx";

// One picture per story: the contract and what follows from it, one agent for many repositories, one index for many columns

function Illustration({ size, label, children }: { size: [number, number]; label: string; children: ReactNode }) {
  return (
    <svg className="illo" viewBox={`0 0 ${size[0]} ${size[1]}`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

const Line = ({ d, order }: { d: string; order: number }) => (
  <path className="illo__line wipe-line" pathLength={1} style={vars({ i: order })} d={d} />
);

type BoxProps = { x: number; y: number; width: number; label: string; order: number; lit?: boolean };

function Box({ x, y, width, label, order, lit }: BoxProps) {
  return (
    <g className="pop" style={vars({ i: order })}>
      <rect className={cx("illo__box", lit && "illo__box--lit")} x={x} y={y} width={width} height={30} rx={6} />
      <text className={cx("illo__text", lit && "illo__text--lit")} x={x + width / 2} y={y + 19}>
        {label}
      </text>
    </g>
  );
}

const OUTCOMES: [y: number, label: string][] = [
  [54, "Migrations"],
  [115, "Type-safe queries"],
  [176, "Upgrades"],
];

function Contract() {
  return (
    <Illustration size={[520, 260]} label="A contract that leads to migrations, type-safe queries and upgrades">
      <Box x={36} y={115} width={150} label="contract.prisma" order={1} lit />
      {OUTCOMES.map(([y, label], i) => (
        <Fragment key={label}>
          <Line d={`M186 130C250 130 250 ${y + 15} 314 ${y + 15}`} order={3 + i * 2} />
          <Box x={314} y={y} width={150} label={label} order={5 + i * 2} />
        </Fragment>
      ))}
    </Illustration>
  );
}

const REPOSITORIES: [x: number, name: string][] = [
  [70, "prisma"],
  [200, "studio"],
  [330, "docs"],
];

function Agents() {
  return (
    <Illustration size={[400, 200]} label="One agent that works in three repositories">
      {REPOSITORIES.map(([x, name], i) => (
        <Fragment key={name}>
          <Line d={`M200 74C200 110 ${x} 100 ${x} 140`} order={3 + i} />
          <Box x={x - 46} y={140} width={92} label={name} order={5 + i * 2} />
        </Fragment>
      ))}
      <g className="pop" style={vars({ i: 1 })}>
        <circle className="token" cx={200} cy={50} r={27} />
        <Icon name="robot" className="token__icon" x={185} y={35} width={30} height={30} />
      </g>
    </Illustration>
  );
}

// each column sets two bits of the same row
const COLUMNS: { x: number; name: string; bits: [number, number] }[] = [
  { x: 92, name: "status", bits: [0, 5] },
  { x: 200, name: "city", bits: [3, 8] },
  { x: 308, name: "plan", bits: [5, 10] },
];
const BITS = [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0];

function Bloom() {
  return (
    <Illustration size={[400, 200]} label="Three columns that set bits in one bloom index">
      {COLUMNS.map(({ x, name, bits }, i) => (
        <Fragment key={name}>
          <Box x={x - 42} y={26} width={84} label={name} order={1 + i} />
          {bits.map((at, k) => (
            <Line d={`M${x} 56C${x} 100 ${53 + at * 27} 96 ${53 + at * 27} 136`} order={4 + i * 2 + k} key={at} />
          ))}
        </Fragment>
      ))}
      {BITS.map((set, i) => (
        <rect
          className={cx("illo__box", set === 1 && "illo__box--lit", "pop")}
          style={vars({ i: set ? 9 + i : 1 })}
          x={42 + i * 27}
          y={137}
          width={22}
          height={22}
          rx={4}
          key={i}
        />
      ))}
      <text
        className="illo__text illo__text--lit pop"
        style={{ ...vars({ i: 20 }), textAnchor: "middle" }}
        x={200}
        y={184}
      >
        one index, any mix of filters
      </text>
    </Illustration>
  );
}

const ART = { contract: <Contract />, agents: <Agents />, bloom: <Bloom /> };

export const PostArt = ({ art }: { art: NonNullable<Post["art"]> }) => ART[art];
