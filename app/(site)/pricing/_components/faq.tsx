import type { ReactNode } from "react";
import { SiteLink } from "@/components/ui/site-link";

const Code = ({ children }: { children: ReactNode }) => <code className="inline-code">{children}</code>;

export const FAQ: [question: string, answer: ReactNode][] = [
  [
    "What counts as an operation?",
    <>
      One SQL statement sent to your database: a create, read, update or delete. A simple write and a query with several
      joins each count as one. <Code>BEGIN</Code>, <Code>COMMIT</Code> and <Code>ROLLBACK</Code> count too, so a
      transaction with three inserts is five operations.
    </>,
  ],
  [
    "What happens when I go over my plan?",
    "On paid plans the extra rate of your plan applies. With a spend limit, database queries stop once the limit is reached. Free has no extra charges: your databases stop accepting queries until the next month or an upgrade.",
  ],
  [
    "Can I run production on the Free plan?",
    "Yes, within its limits and without a credit card. If you use all 200K operations you get one grace period of 24 hours, and no data is deleted. Free has no daily backups, and point-in-time recovery reaches back 12 hours.",
  ],
  [
    "Is usage-based pricing cheaper for a small app?",
    "You never pay for idle time. A typical web app with about 570,000 requests a month comes to about $11.25 on Starter: the $10 plan plus about $1.25 of Compute usage.",
  ],
  [
    "What is Prisma Compute?",
    <>
      Hosting for TypeScript apps, next to your Prisma Postgres database. It is billed on requests, memory, active CPU
      and outbound bandwidth, and an idle app costs nothing.{" "}
      <SiteLink to="compute" className="link">
        More about Compute
      </SiteLink>
    </>,
  ],
  [
    "Can I stop an AI agent from running up a bill?",
    "Yes. Set a spend limit on any paid plan. It counts the usage of your apps and databases, not the plan fee.",
  ],
  [
    "Do preview deployments cost anything?",
    "Deploying and creating preview branches are free. A preview only costs money while it does work, and an idle one scales to zero.",
  ],
  [
    "Which plans include point-in-time recovery?",
    "All of them: 12 hours on Free, 24 hours on Starter, 7 days on Pro and 30 days on Business. A restore creates a new database, so the original stays untouched.",
  ],
  [
    "Are connection limits per database?",
    "Yes. Every database gets the full limits of your plan. Operations, storage and the number of databases are counted per workspace.",
  ],
  [
    "Are there egress fees?",
    "Not for your database, data transfer is unlimited on all plans. Compute includes 10 GB of outbound bandwidth on Free, and paid plans pay $0.025 per GB.",
  ],
  [
    "Can I try it without signing up?",
    <>
      Run <Code>npx create-db</Code> for a temporary Prisma Postgres database. It is deleted after 72 hours unless you
      claim it.
    </>,
  ],
  ["Can I change plans later?", "Yes, you can upgrade or downgrade at any time."],
];
