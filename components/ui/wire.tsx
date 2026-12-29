import { cx } from "@/lib/cx";

export type WireBox = [
  x: number,
  y: number,
  width: number,
  height: number,
  tone?: "lit" | "glow" | "",
  radius?: number,
];

/** A wireframe, for blocks that are as wide as the page and don't fit in an example. */
export function Wire({ height, boxes }: { height: number; boxes: WireBox[] }) {
  return (
    <svg className="wire" viewBox={`0 0 480 ${height}`} aria-hidden="true">
      {boxes.map(([x, y, width, boxHeight, tone, radius = 4], i) => (
        <rect
          className={cx("wire__box", tone && `wire__box--${tone}`)}
          x={x}
          y={y}
          width={width}
          height={boxHeight}
          rx={radius}
          key={i}
        />
      ))}
    </svg>
  );
}
