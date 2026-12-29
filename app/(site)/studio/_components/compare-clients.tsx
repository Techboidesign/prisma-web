import { Icon } from "@/components/ui/icon";
import { cx } from "@/lib/cx";

// From prisma.io, checked against each vendor's site. Studio is the first column.
const PRODUCTS = ["Prisma Studio", "pgAdmin", "DBeaver", "TablePlus", "Drizzle Studio"];
const YES = "Yes";
const NO = "Not offered";

const ROWS: [name: string, ...values: string[]][] = [
  [
    "Price",
    "Free",
    "Free, open source",
    "Community edition free; paid from $113 a year",
    "Free version; licences from $99",
    "Free for local use",
  ],
  [
    "How it runs",
    "In your browser, from one command, or inside Prisma Console",
    "Desktop app, or a self-hosted web server",
    "Desktop app",
    "Native desktop app, plus iOS",
    "In your browser, from drizzle-kit",
  ],
  [
    "Databases",
    "PostgreSQL, MySQL, SQLite",
    "PostgreSQL",
    "More than 100",
    "More than 20",
    "PostgreSQL, MySQL, SQLite and more",
  ],
  [
    "Setup",
    "A connection string",
    "Install the app",
    "Install the app",
    "Install the app",
    "drizzle-kit and a config file",
  ],
  ["Edit rows in a grid", YES, YES, YES, YES, YES],
  ["SQL editor", YES, YES, YES, YES, YES],
  [
    "Shared team access",
    "Prisma Console, on every plan",
    "Self-hosted server mode",
    "Paid editions",
    "No shared workspace",
    "Self-hosted Drizzle Gateway",
  ],
  ["Embed in your own app", "Free React component", NO, NO, NO, "Paid component"],
];

/** Yes and no show as a mark, with the word for screen readers. */
function Value({ value }: { value: string }) {
  if (value !== YES && value !== NO) return value;
  return (
    <span className={value === YES ? "compare__yes" : "compare__no"}>
      <Icon name={value === YES ? "check" : "minus"} />
      <span className="visually-hidden">{value}</span>
    </span>
  );
}

export function CompareClients() {
  return (
    <div className="compare-wrap">
      <table className="compare compare--ours">
        <thead className="compare__head">
          <tr>
            <td />
            {PRODUCTS.map((product) => (
              <th scope="col" className="compare__plan" key={product}>
                {product}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="compare__group">
          {ROWS.map(([name, ...values]) => (
            <tr className="compare__row" key={name}>
              <th className="compare__name" scope="row">
                {name}
              </th>
              {values.map((value, i) => (
                <td className={cx("compare__cell", i === 0 && "compare__cell--ours")} data-label={PRODUCTS[i]} key={i}>
                  <Value value={value} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
