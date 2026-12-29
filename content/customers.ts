import type { LinkTarget } from "@/lib/links";

export type CustomerStory = {
  company: string;
  /** What stands out. */
  fact: string;
  icon: string;
  title: string;
  summary: string;
  to: LinkTarget;
};

const post = (slug: string): LinkTarget => `https://www.prisma.io/blog/${slug}`;

// Stories on prisma.io/customers, summaries shortened
export const customerStories: CustomerStory[] = [
  {
    company: "Bucket",
    fact: "8 people, one schema",
    icon: "rocket-launch",
    title: "How Bucket uses Prisma ORM to make shipping feature releases faster",
    summary: "A small team keeps complex relations simple, and spends its time on features.",
    to: "/customers/bucket",
  },
  {
    company: "Amplication",
    fact: "Open source",
    icon: "git-branch",
    title: "How Prisma helps Amplication revolutionize backend development",
    summary: "Generates Node.js applications, so developers skip the repetitive part.",
    to: post("amplication-customer-story-nmlkBNlLlxnN"),
  },
  {
    company: "Formbricks",
    fact: "Room for growth",
    icon: "chart-line-up",
    title: "Formbricks and Prisma Accelerate: solving scalability together",
    summary: "An open-source survey platform that stays fast while its audience grows.",
    to: post("formbricks-and-prisma-accelerate-solving-scalability-together"),
  },
  {
    company: "Solin",
    fact: "2.5M queries a day",
    icon: "lightning",
    title: "How Solin uses Accelerate to serve 2.5M database queries per day",
    summary: "A connection pool and a global cache take the pressure off the database.",
    to: post("how-solin-uses-prisma-accelerate-to-serve-2-5m-database-queries-per"),
  },
  {
    company: "Elsevier",
    fact: "A new way to publish",
    icon: "book-open",
    title: "How Elsevier piloted an innovative publication process with Prisma",
    summary: "A leader in scientific publishing modernises how papers come out.",
    to: post("elsevier-customer-story-SsAASKagMHtN"),
  },
  {
    company: "Tryg",
    fact: "Billions of records",
    icon: "database",
    title: "How Tryg has leveraged Prisma to democratize data",
    summary: "One data platform, without setting up environments by hand.",
    to: post("tryg-customer-story-pdmdrRhTupvd"),
  },
  {
    company: "Panther",
    fact: "Payroll in one click",
    icon: "globe",
    title: "How Panther champions talent over geography with Prisma",
    summary: "Pays remote teams around the world, compliance included.",
    to: post("panther-customer-story-pdmdrrhtupsl"),
  },
  {
    company: "Rapha",
    fact: "One API for every app",
    icon: "device-mobile",
    title: "How Prisma helps Rapha manage their mobile application data",
    summary: "Consistent data for cyclists, across teams and platforms.",
    to: post("helping-rapha-access-data-across-platforms-n3jfhtyu6rgn"),
  },
  {
    company: "Grover",
    fact: "Many teams, one tool",
    icon: "users-three",
    title: "How Grover moves faster with Prisma",
    summary: "Tech by subscription. Several teams adopted Prisma and sped up.",
    to: post("grover-customer-success-story-nxkWGcGNuvFd"),
  },
  {
    company: "Invisible",
    fact: "From Sequelize to Prisma",
    icon: "arrows-left-right",
    title: "How migrating from Sequelize to Prisma allowed Invisible to scale",
    summary: "A stack that keeps up with a growing company.",
    to: post("how-migrating-from-Sequelize-to-Prisma-allowed-Invisible-to-scale-i4pz2mwu6q"),
  },
  {
    company: "Pearly",
    fact: "A very small team",
    icon: "heartbeat",
    title: "How Prisma allowed Pearly to scale quickly with an ultra-lean team",
    summary: "Care plans for dentists, built by a handful of people.",
    to: post("pearly-plan-customer-success-pdmdrRhTupve"),
  },
  {
    company: "Poppy",
    fact: "1.5M rides",
    icon: "car",
    title: "How Poppy uses Prisma Client to ship confidently",
    summary: "Shared rides of every kind, in one app that ships often.",
    to: post("poppy-customer-success-story-swnWQcGRRvpd"),
  },
  {
    company: "iopool",
    fact: "Under 6 months",
    icon: "clock",
    title: "How iopool refactored their app in less than 6 months with Prisma",
    summary: "From an architecture that slowed them down to Lambda and PostgreSQL.",
    to: post("iopool-customer-success-story-uLsCWvaqzXoa"),
  },
];
