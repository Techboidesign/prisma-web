import type { Metadata } from "next";
import { COMPONENTS, GUIDE_PAGES, TOKEN_PAGES } from "@/content/design-system";
import { slug as toSlug } from "@/lib/slug";
import { Article } from "../_components/article";
import { ComponentPage } from "../_components/component-page";
import { TEXT_PAGES } from "../_pages";

export const dynamicParams = false;

export const generateStaticParams = () =>
  [...GUIDE_PAGES, ...TOKEN_PAGES, ...COMPONENTS.map(({ name }) => ({ slug: toSlug(name) }))].map(({ slug }) => ({
    slug,
  }));

type Params = { params: Promise<{ slug: string }> };

const textPage = (slug: string) =>
  [
    ...GUIDE_PAGES.map((page) => ({ ...page, group: "Guides" })),
    ...TOKEN_PAGES.map((page) => ({ ...page, group: "Tokens" })),
  ].find((page) => page.slug === slug);
const component = (slug: string) => COMPONENTS.find(({ name }) => toSlug(name) === slug)!;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = textPage(slug);
  const { name, description } = page
    ? { name: page.name, description: page.text }
    : { name: component(slug).name, description: component(slug).lead };
  return { title: `${name} | Prisma design system`, description };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const page = textPage(slug);
  if (!page) {
    const entry = component(slug);
    return <ComponentPage entry={entry} group={entry.group} />;
  }
  const { toc, Body } = TEXT_PAGES[page.slug];
  return (
    <Article group={page.group} name={page.name} lead={page.text} toc={toc}>
      <Body />
    </Article>
  );
}
