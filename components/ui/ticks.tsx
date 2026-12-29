import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

type TicksProps = { items: ReactNode[]; className?: string; style?: CSSProperties };

/** A list with check marks. */
export function Ticks({ items, className, style }: TicksProps) {
  return (
    <ul className={cx("ticks", className)} style={style}>
      {items.map((item, i) => (
        <li className="ticks__item" key={i}>
          <Icon name="check" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
