import { planSummary, PriceBoard, type BoardGroup } from "@/components/sections/price-board";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

const YES = "yes";
const NO = "No usage billing";
const every = (value: string) => Array<string>(4).fill(value);
const paid = (free: string, rate: string) => [free, rate, rate, rate];

const OPERATIONS = ["200K", "1M", "10M", "50M"];
const EXTRA_OPERATIONS = [NO, "$8 per million", "$2 per million", "$1 per million"];
const STORAGE = ["2 GB", "10 GB", "50 GB", "100 GB"];
const EXTRA_STORAGE = [NO, "$2 per GB", "$1.50 per GB", "$1 per GB"];
const REQUESTS = ["1M", "5M", "20M", "100M"];
const DATABASES = ["50", "1,000", "1,000", "1,000"];
const BACKUPS = ["None", "Kept 7 days", "Kept 7 days", "Kept 30 days"];
const RECOVERY = ["12 hours", "24 hours", "7 days", "30 days"];
const SPEND_LIMITS = ["Fixed at $0", YES, YES, YES];

const USAGE_RATES = [
  { icon: "arrows-left-right", name: "Extra requests", value: "$1 per million" },
  { icon: "memory", name: "Memory", value: "$0.006 per GB\u2011hour" },
  { icon: "cpu", name: "Active CPU", value: "$0.064 per vCPU\u2011hour" },
  { icon: "upload-simple", name: "Outbound bandwidth", value: "$0.025 per GB" },
];

// Free has its allowance, the three paid plans share one cell with the rates
const rates = (
  <>
    <td className="board__cell" data-plan="free">
      360 GB&#8209;hours of memory, 4 vCPU&#8209;hours and 10 GB of bandwidth included
    </td>
    <td className="board__cell" colSpan={3} data-plan="starter pro business">
      <dl className="rates">
        {USAGE_RATES.map(({ icon, name, value }) => (
          <div className="rates__item" key={name}>
            <dt className="rates__name">
              <Icon name={icon} />
              {name}
            </dt>
            <dd className="rates__value">{value}</dd>
          </div>
        ))}
      </dl>
    </td>
  </>
);

const OVERVIEW: BoardGroup[] = [
  [
    "Prisma Compute",
    [
      ["Requests included", REQUESTS],
      ["Usage rates", rates, "The same on every paid plan"],
    ],
  ],
  [
    "Prisma Postgres",
    [
      ["Operations included", OPERATIONS],
      ["Extra operations", EXTRA_OPERATIONS],
      ["Storage included", STORAGE],
      ["Extra storage", EXTRA_STORAGE],
      ["Databases", DATABASES],
      ["Daily backups", BACKUPS],
      ["Point\u2011in\u2011time recovery", RECOVERY],
    ],
  ],
  [
    "Platform",
    [
      ["Spend limits", SPEND_LIMITS],
      ["Compliance", ["GDPR", "GDPR", "GDPR", "GDPR, HIPAA with a BAA, SOC 2, ISO 27001"]],
    ],
  ],
];

const EVERYTHING: BoardGroup[] = [
  [
    "Prisma Compute",
    [
      ["Requests included", REQUESTS],
      ["Extra requests", paid(NO, "$1 per million")],
      ["Memory", paid("360 GB\u2011hours", "$0.006 per GB\u2011hour")],
      ["Active CPU", paid("4 vCPU\u2011hours", "$0.064 per vCPU\u2011hour")],
      ["Outbound bandwidth", paid("10 GB", "$0.025 per GB")],
      ["Scale to zero when idle", every(YES)],
    ],
  ],
  [
    "Prisma Postgres",
    [
      ["Operations included", OPERATIONS],
      ["Extra operations", EXTRA_OPERATIONS],
      ["Storage included", STORAGE],
      ["Extra storage", EXTRA_STORAGE],
      ["Databases", DATABASES],
      ["Data transfer", every("Unlimited")],
      ["Spend limits", SPEND_LIMITS],
    ],
  ],
  [
    "Managed connection pool",
    [
      ["Pooled connections", ["500", "1,000", "5,000", "10,000"], "Per database"],
      ["Direct connections", ["45", "45", "245", "495"], "Per database, shared with the pooler"],
      ["Idle timeout", every("60 minutes")],
      ["Pool mode", every("Transaction")],
      ["Response size", every("Unlimited")],
      ["Query duration", every("10 minutes pooled, unlimited direct")],
      ["Interactive transactions", every("Unlimited")],
    ],
  ],
  [
    "Data",
    [
      ["Query insights", every(YES)],
      ["View and edit your data", every(YES)],
      ["Daily backups", BACKUPS],
      ["Point\u2011in\u2011time recovery", RECOVERY, "Restores into a new database"],
    ],
  ],
  [
    "Accelerate cache",
    [
      ["Operations included", every("60K"), "Existing Accelerate connections only"],
      ["Extra operations", [NO, "$0.018 per 1,000", "$0.008 per 1,000", "$0.006 per 1,000"]],
      ["Egress included", ["1 KiB per query", "1 KiB per query", "1 KiB per query", "2 KiB per query"]],
      ["Extra egress", [NO, "$0.09 per GiB", "$0.09 per GiB", "$0.08 per GiB"]],
      ["Cache tag invalidations", ["Not available", "Not available", "$0.002 per 1,000", "$0.001 per 1,000"]],
      ["Cache purges", ["5 per hour", "5 per hour", "10 per hour", "20 per hour"]],
    ],
  ],
  [
    "Platform",
    [
      ["Prisma ORM", every("Free")],
      ["Support", ["Community", "Community", "Standard", "Premium"]],
      ["Compliance", ["GDPR", "GDPR", "GDPR", "GDPR, HIPAA, SOC 2, ISO 27001"]],
    ],
  ],
];

/** The board under the headline: prices, buttons and the main limits. */
export function PlanBoard() {
  return (
    <PriceBoard
      name="plan"
      corner={<span className="board__hint">Limits are per workspace and month. Prices in US&nbsp;dollars.</span>}
      head={(plan) => (
        <>
          <span className="board__top">
            <span className="eyebrow eyebrow--plain">{plan.name}</span>
            {plan.popular && <span className="tag tag--solid">Popular</span>}
          </span>
          <span className="plan__price">
            <span className="plan__amount">${plan.price}</span> <span className="plan__unit">/month</span>
          </span>
          <Button to="console" block icon={null} variant={plan.popular ? "primary" : "secondary"}>
            {plan.action}
          </Button>
          <span className="board__text">{plan.text}</span>
        </>
      )}
      groups={OVERVIEW}
    />
  );
}

export function FullComparison() {
  return <PriceBoard name="compare-plan" head={planSummary} groups={EVERYTHING} className="board--full" />;
}
