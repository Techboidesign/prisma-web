/** Every address on the site, by short name. Pages live here, the rest opens in a new tab. */
export const LINKS = {
  home: "/",
  orm: "/orm",
  postgres: "/postgres",
  compute: "/compute",
  mcp: "/mcp",
  studio: "/studio",
  pricing: "/pricing",
  stack: "/stack",
  support: "/support",
  about: "/about",
  careers: "/careers",
  docs: "/docs",
  system: "/design-system",
  blog: "/blog",
  partners: "/partners",
  customers: "/customers",
  ecosystem: "/ecosystem",
  changelog: "/changelog",
  console: "https://console.prisma.io",
  login: "https://console.prisma.io/login",
  github: "https://github.com/prisma/prisma",
  discord: "https://pris.ly/discord",
  x: "https://pris.ly/x",
  youtube: "https://pris.ly/youtube",
  enterprise: "https://www.prisma.io/enterprise",
  status: "https://www.prisma-status.com",
  playground: "https://playground.prisma.io",
  benchmarks: "https://benchmarks.prisma.io",
  examples: "https://github.com/prisma/prisma-examples",
  vscode: "https://marketplace.visualstudio.com/items?itemName=Prisma.prisma",
} as const;

export type LinkName = keyof typeof LINKS;
/** A name from LINKS, an address, or null for a page that is not designed yet. */
export type LinkTarget = LinkName | `/${string}` | `#${string}` | `http${string}` | `mailto:${string}` | null;

export const href = (to: NonNullable<LinkTarget>): string => (to in LINKS ? LINKS[to as LinkName] : to);
export const isExternal = (address: string) => address.startsWith("http");
