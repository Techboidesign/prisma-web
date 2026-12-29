import type { ReactNode } from "react";
import { cx, vars } from "@/lib/cx";

type MarqueeProps = {
  items: ReactNode[];
  reverse?: boolean;
  speed?: number;
  className?: string;
  /** What the row shows. With a label it can also be reached with the keyboard. */
  label?: string;
};

/** A row that never ends: the list stands there twice, the second copy is hidden from screen readers. */
export function Marquee({ items, reverse, speed = 1, className, label }: MarqueeProps) {
  return (
    <div
      className={cx("marquee", reverse && "marquee--reverse", className)}
      data-live=""
      style={vars({ speed })}
      {...(label && { role: "group", "aria-label": label, tabIndex: 0 })}
    >
      <div className="marquee__group">{items}</div>
      <div className="marquee__group" aria-hidden="true">
        {items}
      </div>
    </div>
  );
}

/** Repeats a short list, so the row is always wider than its box and the gap stays the same. */
export const fill = <T,>(list: T[], atLeast = 16): T[] =>
  Array.from({ length: Math.ceil(atLeast / list.length) }, () => list).flat();
