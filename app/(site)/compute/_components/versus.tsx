import type { ReactNode } from "react";
import { Rows } from "@/components/illustrations/frame";
import { Icon } from "@/components/ui/icon";
import { Ticks } from "@/components/ui/ticks";
import { cx, vars } from "@/lib/cx";

// Most platforms bill each surface on its own, Compute is one machine
const SERVICES: [icon: string, name: string, cost?: string][] = [
  ["snowflake", "cold start"],
  ["cpu", "compute", "$$"],
  ["timer", "timeout"],
  ["globe", "edge", "$$"],
  ["image", "images", "$$"],
  ["arrows-left-right", "bandwidth", "$$"],
  ["plugs", "conn cap"],
  ["lightning", "cache", "$$"],
  ["plus", "more", "$$"],
];
const LIMITS = ["Each surface has its own limits, its own price", "Cold starts and timeouts break long work"];
const INSIDE = [
  ["api, long-lived process", "live"],
  ["static and image optimization", "in-process"],
  ["cache headers, your rules", "in-process"],
  ["background workers", "in-process"],
];

type SideProps = { title: string; note: string; children: ReactNode; lit?: boolean };

const Side = ({ title, note, children, lit }: SideProps) => (
  <article className={cx("versus__side", lit && "versus__side--lit", "reveal")}>
    <header className="versus__head">
      <h3 className="heading">{title}</h3>
      <p className="note">{note}</p>
    </header>
    {children}
  </article>
);

export function Versus() {
  const rows = INSIDE.map(([name, where]) => (
    <>
      <span className="status">
        <span className="status__dot" />
      </span>
      <span className="rows__main">{name}</span>
      <span className="t-ok">{where}</span>
    </>
  ));
  return (
    <div className="versus">
      <Side title="Most TypeScript platforms" note="Serverless, fragmented">
        <div className="versus__grid" data-live="">
          {SERVICES.map(([icon, name, cost], i) => (
            <div className="versus__chip row-in" style={vars({ i })} key={name}>
              <Icon name={icon} />
              <span>{name}</span>
              <span className="t-dim">{cost}</span>
            </div>
          ))}
        </div>
        <p className="versus__total">
          <span>Total cost</span>
          <span className="tag tag--error">9 services</span>
          <span className="tag tag--error">4 bills</span>
        </p>
        <ul className="ticks ticks--small ticks--no">
          {LIMITS.map((limit) => (
            <li className="ticks__item" key={limit}>
              <Icon name="x" />
              <span>{limit}</span>
            </li>
          ))}
        </ul>
      </Side>
      <Side title="Prisma Compute" note="Long-lived, unified" lit>
        <div className="versus__one" data-live="">
          <Rows rows={rows} />
        </div>
        <p className="versus__total">
          <span>Total cost</span>
          <span className="tag">1 VM</span>
          <span className="tag">1 bill</span>
        </p>
        <Ticks
          items={["No cold starts, no timeouts, no connection limits", "Self-hosting, without the painful parts"]}
          className="ticks--small"
        />
      </Side>
    </div>
  );
}
