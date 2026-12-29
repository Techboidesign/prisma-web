import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Icon } from "./icon";

/** A list with check marks. */
export function Ticks({ items, className }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={cx("ticks", className)}>
      {items.map((item, i) => (
        <li className="ticks__item" key={i}>
          <Icon name="check" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
