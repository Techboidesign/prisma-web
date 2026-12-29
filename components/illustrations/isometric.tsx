import type { ReactNode } from "react";
import { cx, vars } from "@/lib/cx";
import { Glyph } from "./database";

// Isometric drawing. Everything in a picture stands on one floor plan seen from above:
// x runs to the lower right, y to the lower left, up is a negative z.
const COS30 = 0.866;
// How far the handles of a Bezier curve reach to draw a quarter circle in two pieces
const ARC_HANDLE = 0.26522;

type BoxProps = {
  x: number;
  y: number;
  halfX: number;
  halfY: number;
  /** Radius of the round corners. */
  radius: number;
  /** Height of the floor under the box. */
  z: number;
  height: number;
  /** The moment it arrives. */
  step: number;
  className?: string;
  /** What lies on the box or hangs on it. */
  children?: ReactNode;
};
type PlaneProps = { x: number; y: number; z: number; children: ReactNode };
type SignProps = { name: string; x: number; y: number; z: number; size: number };
type Point = [number, number];
type Curve = { start: Point; end: Point; startHandle: Point; endHandle: Point };

/** A floor whose middle sits at (centerX, centerY) in the drawing, with the shapes that stand on it. */
export function createFloor(centerX: number, centerY = 0) {
  const point = (x: number, y: number, z = 0): Point => [
    Number((centerX + COS30 * (x - y)).toFixed(1)),
    Number((centerY + (x + y) / 2 + z).toFixed(1)),
  ];
  const at = (x: number, y: number, z = 0) => point(x, y, z).join(" ");

  // The corners of a box on the floor plan, each made of two curves
  const outline = ({ x, y, halfX, halfY, radius }: BoxProps): Curve[] => {
    const handle = ARC_HANDLE * radius;
    const corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]]; // prettier-ignore
    return corners.flatMap(([signX, signY], corner) =>
      [0, 1].map((half) => {
        const from = [Math.PI, Math.PI * 0.75][half] - (corner * Math.PI) / 2;
        const to = from - Math.PI / 4;
        const onCircle = (angle: number): Point => [
          x + signX * (halfX - radius) + radius * Math.cos(angle),
          y + signY * (halfY - radius) + radius * Math.sin(angle),
        ];
        const tangent = (angle: number): Point => [handle * Math.sin(angle), -handle * Math.cos(angle)];
        const [start, end] = [onCircle(from), onCircle(to)];
        const [out, back] = [tangent(from), tangent(to)];
        return {
          start,
          end,
          startHandle: [start[0] + out[0], start[1] + out[1]],
          endHandle: [end[0] - back[0], end[1] - back[1]],
        };
      }),
    );
  };
  const run = (curves: Curve[], z: number) =>
    curves
      .map(
        ({ start, end, startHandle, endHandle }) =>
          `L${at(...start, z)}C${at(...startHandle, z)} ${at(...endHandle, z)} ${at(...end, z)}`,
      )
      .join("");

  /** A box with round corners: the outline of its sides and its top. The outline is one closed line,
      so nothing sticks out where two boxes meet. */
  function Box(props: BoxProps) {
    const { z, height, step, className, children } = props;
    const ring = outline(props);
    const lower = run(ring.slice(1, 5), z).slice(1);
    const side = `M${lower}${run([...ring.slice(5), ring[0]], z - height)}Z`;
    const top = `M${`${run(ring, z - height)}Z`.slice(1)}`;
    return (
      <g className={cx("iso__part", className)} style={vars({ i: step })}>
        <path className="iso__side" d={side} />
        <path className="iso__top" d={top} />
        {children}
      </g>
    );
  }

  /** Lies on the floor or on a top. */
  const Flat = ({ x, y, z, children }: PlaneProps) => (
    <g transform={`matrix(.866 .5 -.866 .5 ${at(x, y, z)})`}>{children}</g>
  );

  /** Hangs on the side that faces the lower left. */
  const Wall = ({ x, y, z, children }: PlaneProps) => (
    <g transform={`matrix(.866 .5 0 1 ${at(x, y, z)})`}>{children}</g>
  );

  /** An icon lying flat. */
  const Sign = ({ name, x, y, z, size }: SignProps) => (
    <Flat x={x} y={y} z={z}>
      <Glyph name={name} x={-size / 2} y={-size / 2} size={size} className="iso__sign" />
    </Flat>
  );

  return { at, point, Box, Flat, Wall, Sign };
}
