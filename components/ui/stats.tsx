import type { CSSProperties, ReactNode } from "react";

export type Stat = [value: ReactNode, label: string];

/** A few numbers worth remembering, and what they count. */
export function Stats({ items, style }: { items: Stat[]; style?: CSSProperties }) {
  return (
    <div className="stats" style={style}>
      {items.map(([value, label]) => (
        <p className="stat" key={label}>
          <span className="stat__value">{value}</span>
          <span className="stat__label">{label}</span>
        </p>
      ))}
    </div>
  );
}
