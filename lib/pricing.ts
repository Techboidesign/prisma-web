// Plans and the maths of the estimate. Prices, limits and rates follow prisma.io/pricing and its calculator,
// December 2026. Safe to import in the browser.

export type Plan = {
  id: string;
  name: string;
  /** US dollars per month. */
  price: number;
  text: string;
  action: string;
  popular?: boolean;
  /** Included per month: millions of requests, millions of operations, GB of storage. */
  included: { requests: number; operations: number; storage: number };
  /** Price of going over. Without it the plan stops at its limits. */
  extra?: { perMillionOperations: number; perGb: number };
};

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    text: "Free forever for production apps within its limits. No credit card.",
    action: "Start for free",
    included: { requests: 1, operations: 0.2, storage: 2 },
  },
  {
    id: "starter",
    name: "Starter",
    price: 10,
    text: "For apps that need daily backups or outgrow Free.",
    action: "Get Starter",
    popular: true,
    included: { requests: 5, operations: 1, storage: 10 },
    extra: { perMillionOperations: 8, perGb: 2 },
  },
  {
    id: "pro",
    name: "Pro",
    price: 49,
    text: "For apps with real traffic.",
    action: "Get Pro",
    included: { requests: 20, operations: 10, storage: 50 },
    extra: { perMillionOperations: 2, perGb: 1.5 },
  },
  {
    id: "business",
    name: "Business",
    price: 129,
    text: "For teams with compliance needs.",
    action: "Get Business",
    included: { requests: 100, operations: 50, storage: 100 },
    extra: { perMillionOperations: 1, perGb: 1 },
  },
];

/** What one request costs: seconds it runs at 1 GB, seconds of CPU, GB it sends. */
export const APPS = {
  web: {
    label: "Web app",
    seconds: 0.3,
    cpuSeconds: 0.06,
    gbSent: 0.000025,
    hint: "A request runs 0.3 s at 1 GB, uses 60 ms of CPU and sends 25 KB.",
  },
  agent: {
    label: "AI agent",
    seconds: 30,
    cpuSeconds: 3,
    gbSent: 0.0005,
    hint: "A task runs 30 s at 1 GB, uses 3 s of CPU and sends 0.5 MB.",
  },
  files: {
    label: "Files",
    seconds: 0.3,
    cpuSeconds: 0.03,
    gbSent: 0.004,
    hint: "A request runs 0.3 s at 1 GB, uses 30 ms of CPU and sends 4 MB.",
  },
  none: {
    label: "Database",
    seconds: 0,
    cpuSeconds: 0,
    gbSent: 0,
    hint: "Only Prisma Postgres. Host your app where you like.",
  },
};
export type AppKind = keyof typeof APPS;

const FREE_COMPUTE = { memoryGbHours: 360, cpuHours: 4, bandwidthGb: 10 };
const RATES = { memoryGbHour: 0.006, cpuHour: 0.064, bandwidthGb: 0.025, millionRequests: 1 };

const twoDigits = (value: number) => Number(value.toPrecision(2));

/** The sliders run from 0 to 100 on a logarithmic scale. */
export const scale = {
  requests: (position: number) => twoDigits(0.01 * 20000 ** (position / 100)), // 10K to 200M, in millions
  operations: (position: number) => twoDigits(0.05 * 4000 ** (position / 100)), // 50K to 200M, in millions
  storage: (position: number) => twoDigits(500 ** (position / 100)), // 1 GB to 500 GB
};

type Usage = { app: AppKind; requests: number; operations: number; storage: number };

/** Monthly bill on one plan. The total is Infinity when the plan can't carry the usage. */
function bill({ price, included, extra }: Plan, { app, requests, operations, storage }: Usage) {
  const perRequest = APPS[app];
  const used = app === "none" ? 0 : requests;
  const memory = (used * 1e6 * perRequest.seconds) / 3600;
  const cpu = (used * 1e6 * perRequest.cpuSeconds) / 3600;
  const bandwidth = used * 1e6 * perRequest.gbSent;
  const moreRequests = Math.max(0, used - included.requests);
  const moreOperations = Math.max(0, operations - included.operations);
  const moreStorage = Math.max(0, storage - included.storage);

  if (!extra) {
    const over =
      moreOperations > 0 ||
      moreStorage > 0 ||
      moreRequests > 0 ||
      memory > FREE_COMPUTE.memoryGbHours ||
      cpu > FREE_COMPUTE.cpuHours ||
      bandwidth > FREE_COMPUTE.bandwidthGb;
    return { total: over ? Infinity : 0, compute: 0, postgres: 0 };
  }
  const compute =
    moreRequests * RATES.millionRequests +
    memory * RATES.memoryGbHour +
    cpu * RATES.cpuHour +
    bandwidth * RATES.bandwidthGb;
  const postgres = moreOperations * extra.perMillionOperations + moreStorage * extra.perGb;
  return { total: price + compute + postgres, compute, postgres };
}

/** The bill on every plan, and which one is cheapest. */
export function estimate(usage: Usage) {
  const bills = PLANS.map((plan) => bill(plan, usage));
  const best = bills.reduce((low, { total }, i) => (total < bills[low].total ? i : low), 0);
  return { bills, best };
}
