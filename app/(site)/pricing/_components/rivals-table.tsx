import { RIVALS } from "@/components/sections/price-spread";
import { cx } from "@/lib/cx";

// One value for each of RIVALS, in the same order
const DETAILS: [name: string, ...values: string[]][] = [
  [
    "Billing",
    "One bill, one platform",
    "One bill for app and database, on the CPU, memory and disk used",
    "Platform subscription, Postgres compute and function usage",
    "One bill, app and database both paid in credits",
  ],
  [
    "Database transfer",
    "Included",
    "$0.05 per GB, app to database stays on the private network",
    "250 GB included, then $0.09 per GB",
    "20 credits per GB, about $0.13",
  ],
  [
    "Spend limits",
    "A hard cap you set, on every paid plan",
    "Email alerts and a hard limit you set, services go offline when it is hit",
    "On by default for covered usage, database compute excluded",
    "Sites pause when credits run out, unless auto recharge is on",
  ],
];

export function RivalsTable() {
  return (
    <table className="compare compare--ours">
      <thead className="compare__head">
        <tr>
          <td />
          {RIVALS.map(({ name, from, to }, i) => (
            <th scope="col" className="compare__plan" key={name}>
              <span className="compare__top">
                {name}
                <span className={cx("tag", i > 0 && "tag--neutral")}>
                  ${from} to ${to}
                </span>
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="compare__group">
        {DETAILS.map(([detail, ...values]) => (
          <tr className="compare__row" key={detail}>
            <th className="compare__name" scope="row">
              {detail}
            </th>
            {values.map((value, i) => {
              const { name, from, to } = RIVALS[i];
              return (
                <td
                  className={cx("compare__cell", i === 0 && "compare__cell--ours")}
                  data-label={`${name}, $${from} to $${to}`}
                  key={name}
                >
                  {value}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
