// The map of the design system. The side menu, the search, the overview and the pager all read it
import { LINKS } from "@/lib/links";
import { slug } from "@/lib/slug";
import { GROUPS } from "./catalog";
import type { ComponentEntry } from "./catalog/types";

export const TOKEN_PAGES = [
  { name: "Colours", slug: "colours", text: "One accent, two themes, and a role for every colour." },
  { name: "Typography", slug: "typography", text: "Mona Sans, Inter and JetBrains Mono, from 12px to display." },
  { name: "Spacing and grid", slug: "spacing-and-grid", text: "Tailwind's 4px scale and one grid for the whole site." },
  { name: "Shape and light", slug: "shape-and-light", text: "1px strokes, four corners, and light instead of shadow." },
  { name: "Icons", slug: "icons", text: "Phosphor Regular, and drawings made from the same tokens." },
  { name: "Motion", slug: "motion", text: "Short, on one axis, and always possible to pause." },
] as const;

export const GUIDE_PAGES = [
  { name: "Principles", slug: "principles", text: "Six rules that decide what a page looks like." },
  { name: "Build a page", slug: "build-a-page", text: "Files, steps and the checks before you publish." },
] as const;

export type TextPageSlug = (typeof TOKEN_PAGES | typeof GUIDE_PAGES)[number]["slug"];

export const SITE_PAGES = [
  { name: "Home", id: "home", text: "Prism hero, product cards, quotes" },
  { name: "Prisma Postgres", id: "postgres", text: "Timeline, feature cards, regions" },
  { name: "Prisma ORM", id: "orm", text: "Indigo accent, editor, benchmarks" },
  { name: "Prisma Compute", id: "compute", text: "Globe hero, starters, timeline" },
  { name: "MCP Server", id: "mcp", text: "Prompt box header, silent video" },
  { name: "Prisma Studio", id: "studio", text: "Live tables, schema canvas, compare" },
  { name: "Pricing", id: "pricing", text: "Plans, compare table, calculator" },
  { name: "About", id: "about", text: "Story, team and investors" },
  { name: "Careers", id: "careers", text: "Values and open roles" },
  { name: "Support", id: "support", text: "Search and ways to get help" },
  { name: "Next.js", id: "stack", text: "A page for one framework" },
  { name: "Docs", id: "docs", text: "Side menu, steps and code" },
  { name: "Blog", id: "blog", text: "Search, topics and ten posts" },
  { name: "Customers", id: "customers", text: "Story cards and one full story" },
  { name: "Partners", id: "partners", text: "Prism with light, earnings slider" },
  { name: "Ecosystem", id: "ecosystem", text: "Package cards with filters" },
  { name: "Changelog", id: "changelog", text: "Releases on one line" },
] as const;

export const systemHref = (name: string) => `${LINKS.system}/${slug(name)}` as const;

export const COMPONENTS: (ComponentEntry & { group: string })[] = GROUPS.flatMap(({ title, components }) =>
  components.map((component) => ({ ...component, group: title })),
);

export type MenuGroup = { title: string; icon: string; links: { name: string; href: `/${string}` }[] };

const systemLinks = (pages: readonly { name: string }[]) => pages.map(({ name }) => ({ name, href: systemHref(name) }));

export const MENU: MenuGroup[] = [
  { title: "Guides", icon: "compass-tool", links: systemLinks(GUIDE_PAGES) },
  { title: "Tokens", icon: "palette", links: systemLinks(TOKEN_PAGES) },
  ...GROUPS.map(({ title, icon, components }) => ({ title, icon, links: systemLinks(components) })),
  {
    title: "Pages",
    icon: "browsers",
    links: SITE_PAGES.map(({ name, id }) => ({ name, href: LINKS[id] })),
  },
];
