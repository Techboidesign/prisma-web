import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { FieldCanvas } from "@/components/effects/canvas";
import { ArticleToc, Breadcrumb } from "@/components/sections/article";
import { Section } from "@/components/ui/section";
import { posts } from "@/content/posts";
import { vars } from "@/lib/cx";
import { day } from "@/lib/dates";
import { slug as anchor } from "@/lib/slug";
import { featured } from "../_components/featured";
import { PostArt } from "../_components/post-art";
import { Authors, BlogClosing, LeadCard } from "../_components/post-card";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

const findPost = async ({ params }: Props) => {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { title, summary } = await findPost(props);
  return { title: `${title} | Prisma blog`, description: summary };
}

export default async function BlogPost(props: Props) {
  const post = await findPost(props);
  const { slug, date, title, tags, authors, intro, art, opening, sections } = post;
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="grid" />
        <div className="hero__body">
          <Breadcrumb
            items={[
              ["Blog", "blog"],
              [tags[0] ?? "Performance", `/blog/${slug}`],
            ]}
          />
          <h1 className="display display--story" style={vars({ i: 1 })}>
            {title}
          </h1>
          <p className="byline" style={vars({ i: 2 })}>
            <Authors authors={authors} />
            <span aria-hidden="true">|</span>
            <time dateTime={date}>{day(date)}</time>
          </p>
        </div>
      </section>
      <section className="section section--flush" aria-label="Post">
        <div className="article">
          <aside className="article__side">
            <ArticleToc entries={sections.map((section) => [anchor(section.title), section.title])} />
          </aside>
          <div className="article__text">
            <p className="article__intro">{intro}</p>
            {art && (
              <div className="article__art" data-live="">
                <PostArt art={art} />
              </div>
            )}
            {opening}
            {sections.map((section) => (
              <Fragment key={section.title}>
                <h2 className="heading heading--lg" id={anchor(section.title)}>
                  {section.title}
                </h2>
                {section.body}
              </Fragment>
            ))}
          </div>
        </div>
      </section>
      <Section className="section--flush" head={<h2 className="title">Keep reading</h2>}>
        <div className="leads">
          {featured
            .filter((other) => other !== post)
            .slice(0, 2)
            .map((other) => (
              <LeadCard post={other} key={other.slug} />
            ))}
        </div>
      </Section>
      <BlogClosing second={{ label: "More posts", to: "blog", icon: "arrow-left" }} />
    </>
  );
}
