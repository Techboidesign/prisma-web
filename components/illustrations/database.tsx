import type { ReactNode } from "react";
import art from "@/lib/art/art.json";
import { cx, vars } from "@/lib/cx";
import { Drawing, Icon } from "../ui/icon";

// Isometric databases: solid discs on a glowing base, drawn with 1px strokes. x and y are the centre of the bottom.
// The CSS variable --i is the moment a part arrives, --n the height of a disc in its stack.
const round = (value: number, digits = 1) => Number(value.toFixed(digits));

type IllustrationProps = {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
  /** What the picture shows. Without a label it is decoration and hidden from screen readers. */
  label?: string;
  viewBox?: string;
};

export function Illustration({ width, height, children, className, label, viewBox }: IllustrationProps) {
  return (
    <svg
      className={cx("illo", className)}
      viewBox={viewBox ?? `0 0 ${width} ${height}`}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      {children}
    </svg>
  );
}

type DiscProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  step: number;
  level: number;
  /** A soft light between this disc and the one below. */
  lit?: boolean;
  gap?: number;
};

export function Disc({ x, y, width, height, step, level, lit, gap = 0 }: DiscProps) {
  const rx = width / 2;
  const ry = round(width * 0.19);
  return (
    <g className="disc" style={vars({ i: step, n: level })}>
      {lit && (
        <ellipse
          className="disc__light"
          cx={x}
          cy={round(y + (gap - height) * 0.62)}
          rx={round(rx * 0.94)}
          ry={round(ry * 0.94)}
        />
      )}
      <path d={`M${x - rx} ${y - height}v${height}a${rx} ${ry} 0 0 0 ${width} 0v${-height}`} />
      <ellipse cx={x} cy={y - height} rx={rx} ry={ry} />
    </g>
  );
}

type BaseProps = { x: number; y: number; radius: number; step?: number; ratio?: number; lit?: boolean };

/** The round plate something stands on, with light around it. */
export function Base({ x, y, radius, step = 0, ratio = 0.38, lit }: BaseProps) {
  return (
    <g className={cx("base", lit && "base--lit")} style={vars({ i: step })}>
      <ellipse className="base__glow" cx={x} cy={y} rx={round(radius * 1.7)} ry={round(radius * ratio * 1.9)} />
      <ellipse className="base__disc" cx={x} cy={y} rx={radius} ry={round(radius * ratio)} />
    </g>
  );
}

type DatabaseProps = {
  x: number;
  y: number;
  width?: number;
  discs?: number;
  discHeight?: number;
  gap?: number;
  /** The moment the first part arrives. */
  from?: number;
  base?: boolean;
  lit?: boolean;
  /** Light between the discs. */
  light?: boolean;
  className?: string;
};

export function Database({
  x,
  y,
  width = 64,
  discs = 3,
  discHeight = width * 0.2,
  gap = width * 0.28,
  from = 0,
  base = true,
  lit,
  light = true,
  className,
}: DatabaseProps) {
  return (
    <g className={cx("db", className)}>
      {lit && (
        <path
          className="db__beam"
          style={vars({ i: from + discs + 1 })}
          d={`M${x - width * 0.66} ${y}v${-width * 1.4}h${width * 1.32}v${width * 1.4}z`}
        />
      )}
      {base && <Base x={x} y={y} radius={width * 0.67} step={from} lit={lit} />}
      {Array.from({ length: discs }, (_, i) => (
        <Disc
          key={i}
          x={x}
          y={round(y - i * gap)}
          width={width}
          height={discHeight}
          step={from + 1 + i}
          level={i}
          lit={light && i > 0}
          gap={gap}
        />
      ))}
    </g>
  );
}

type PlacedProps = { x: number; y: number; size: number; className?: string };

/** The Postgres elephant inside another drawing. */
export const Elephant = ({ x, y, size, className }: PlacedProps) => (
  <Drawing source={art.elephant} className={className} x={x} y={y} width={size} height={size} aria-hidden={undefined} />
);

/** A Phosphor icon inside another drawing. */
export const Glyph = ({ name, x, y, size, className }: PlacedProps & { name: string }) => (
  <Icon name={name} className={className} x={x} y={y} width={size} height={size} />
);

/** The elephant, hovering in its own light. x and y are its centre. */
export const Shine = ({ x, y, size, step }: { x: number; y: number; size: number; step: number }) => (
  <g className="pop" style={vars({ i: step })}>
    <ellipse className="shine" cx={x} cy={y} rx={size * 1.25} ry={size * 1.25} />
    <g className="float">
      <Elephant x={x - size / 2} y={y - size / 2} size={size} className="token__icon" />
    </g>
  </g>
);
