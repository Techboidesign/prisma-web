import type { ReactNode } from "react";
import { cx, vars } from "@/lib/cx";
import { LogoMark } from "../layout/logo";
import { BrandIcon } from "../ui/icon";

type Rival = { name: string; logo: ReactNode; from: number; to: number };

/** Monthly price ranges of Prisma and three other platforms. */
export const RIVALS: Rival[] = [
  { name: "Prisma Pro", logo: <LogoMark />, from: 72, to: 90 },
  { name: "Railway Pro", logo: <BrandIcon name="Railway" />, from: 70, to: 125 },
  { name: "Supabase Pro", logo: <BrandIcon name="Supabase" />, from: 95, to: 145 },
  { name: "Netlify Pro", logo: <BrandIcon name="Netlify" />, from: 130, to: 240 },
];

const TOP = 250; // the shared scale runs from $0 to here
const TICKS = [0, 50, 100, 150, 200, 250];
const percent = (dollars: number) => `${(dollars / TOP) * 100}%`;

/** The ranges as bars on one scale. */
export function PriceSpread() {
  return (
    <div className="spread reveal" data-live="">
      <ul className="spread__list">
        {RIVALS.map(({ name, logo, from, to }, i) => (
          <li className={cx("spread__row", i === 0 && "spread__row--lit")} style={vars({ i: i * 3 })} key={name}>
            <span className="spread__name">
              {logo}
              {name}
            </span>
            <span className="spread__track" aria-hidden="true">
              <span className="spread__bar" style={vars({ from: percent(from), to: percent(to) })} />
            </span>
            <span className="spread__value">
              ${from} to ${to}
            </span>
          </li>
        ))}
      </ul>
      <p className="spread__axis" aria-hidden="true">
        {TICKS.map((tick) => (
          <span key={tick}>${tick}</span>
        ))}
      </p>
    </div>
  );
}
