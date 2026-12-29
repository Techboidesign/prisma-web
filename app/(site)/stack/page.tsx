import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FieldCanvas } from "@/components/effects/canvas";
import { LogoMark } from "@/components/layout/logo";
import { Feature } from "@/components/sections/feature";
import { Button, ButtonRow } from "@/components/ui/button";
import { Card, CardGrid } from "@/components/ui/card";
import { CodeBlock } from "@/components/ui/code-block";
import { BrandIcon, Icon, IconTile } from "@/components/ui/icon";
import { Person, Photo } from "@/components/ui/quote";
import { Closing, Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { Tabs } from "@/components/ui/tabs";
import { nextExamples, type NextExample } from "@/content/stack";
import { cx, vars } from "@/lib/cx";
import type { LinkTarget } from "@/lib/links";

export const metadata: Metadata = {
  title: "Prisma and Next.js | Prisma in your stack",
  description:
    "Build fast, type-safe Next.js apps with the world's most popular TypeScript ORM and the first serverless Postgres without cold starts.",
};

const GUIDE = "https://www.prisma.io/docs/guides/nextjs";

const REASONS = [
  {
    icon: "lightning",
    title: "Built for high-performance web apps",
    text: "Built on unikernels, Prisma Postgres runs on bare metal servers for peak performance and infinite scalability.",
  },
  {
    icon: "snowflake",
    title: "Serverless, without cold starts",
    text: "The first serverless database with pay-as-you-go pricing, no infrastructure management, and zero cold starts.",
  },
  {
    icon: "cloud-arrow-down",
    title: "Flexible data fetching and rendering",
    text: "Display your data using client-side rendering, server-side rendering and static site generation.",
  },
  {
    icon: "globe-hemisphere-west",
    title: "Built-in global caching",
    text: "Add a cache strategy to any database query and its results will be cached close to your users for peak performance and UX.",
  },
  {
    icon: "umbrella",
    title: "End-to-end type safety",
    text: "Pairing Prisma with Next.js ensures your app is coherently typed, from the database to your React components.",
  },
  {
    icon: "users-three",
    title: "Helpful communities",
    text: "Both Next.js and Prisma have vibrant communities where you find support, fun events and amazing developers.",
  },
];

type Post = { cover: string; title: string; text: string; to: LinkTarget };

const POSTS: Post[] = [
  {
    cover: "post1",
    title: "How to use Prisma ORM with Next.js",
    text: "Learn how to build a fullstack Next.js app with Prisma Postgres from scratch! This tutorial starts with bootstrapping an app using create-next-app and provides step-by-step instructions for gradually adding more\u00a0functionality.",
    to: GUIDE,
  },
  {
    cover: "post2",
    title: "Next.js and Prisma Postgres auth example",
    text: "This demo for a blogging application demonstrates how to build login functionality using Prisma Postgres and Next.js. It uses “Login with GitHub” by default and can easily be expanded to other authentication providers.",
    to: "examples",
  },
  {
    cover: "post3",
    title: "Next.js and Prisma Postgres demo app",
    text: "A small full-stack app that shows pages, forms and API routes working with one Prisma Postgres database.",
    to: "examples",
  },
];

type Example = { icon: string; title: string; text: string; action: string; to: LinkTarget; half?: boolean };

const EXAMPLES: Example[] = [
  {
    icon: "file-text",
    title: "next-forge, a SaaS starter kit",
    text: "A starter template for modern SaaS apps. next-forge comes with Next.js, auth, DB and ORM, payments, docs, blog, analytics, emails, and a lot more, to save you the initial boilerplate.",
    action: "Visit next-forge",
    to: "https://www.next-forge.com",
  },
  {
    icon: "file-text",
    title: "Prisma in Next.js, a favorite way to work with databases",
    text: "Best practices for using Prisma with the App Router: server components, server actions, and edge middleware, plus efficient querying, handling migrations, and deploying.",
    action: "Read tutorial",
    to: GUIDE,
  },
  {
    icon: "file-text",
    title: "Fullstack form builder",
    text: "A tutorial that builds a fullstack form application: responsive, drag and drop, with different kinds of layout fields and many field types.",
    action: "Read tutorial",
    to: GUIDE,
  },
  {
    icon: "code",
    title: "T3 stack",
    text: "A web development stack focused on simplicity, modularity, and full-stack type safety. It includes Next.js, tRPC, Tailwind, TypeScript, Prisma and NextAuth.",
    action: "Visit create.t3.gg",
    to: "https://create.t3.gg",
    half: true,
  },
  {
    icon: "code",
    title: "Blitz.js",
    text: "An application framework built on top of Next.js and Prisma. It brings back the simplicity and conventions of server-rendered frameworks like Ruby on Rails.",
    action: "Visit Blitz.js",
    to: "https://blitzjs.com",
    half: true,
  },
];

const heading = (title: ReactNode) => <h2 className="title">{title}</h2>;

function Hero() {
  return (
    <section className="section hero hero--glow split hero--split">
      <FieldCanvas kind="grid" />
      <div className="hero__body hero__body--start split__text">
        <p className="eyebrow">
          <Icon name="stack" />
          Prisma in your stack
        </p>
        <h1 className="display" style={vars({ i: 1 })}>
          The easiest way to use Prisma in Next.js
        </h1>
        <p className="subtitle" style={vars({ i: 2 })}>
          Build fast, type-safe Next.js apps with the world&apos;s most popular TypeScript ORM and the first serverless
          Postgres without cold starts.
        </p>
        <div style={vars({ i: 3 })}>
          <ButtonRow>
            <Button to={GUIDE} size="lg">
              Try Next.js with Prisma
            </Button>
            <Button to="docs" size="lg" variant="secondary" icon="book-open">
              Read the docs
            </Button>
          </ButtonRow>
        </div>
      </div>
      <div className="split__media pair" data-live="" aria-hidden="true">
        <div className="pair__tile pop" style={vars({ i: 2 })}>
          <BrandIcon name="Nextdotjs" />
        </div>
        <span className="pair__link" />
        <div className="pair__tile pair__tile--lit pop" style={vars({ i: 5 })}>
          <LogoMark />
        </div>
      </div>
    </section>
  );
}

function ExamplePanel({ title, text: [first, ...rest], file, code }: NextExample) {
  return (
    <Feature
      title={title}
      text={first}
      more={rest.map((paragraph) => (
        <p className="copy" key={paragraph}>
          {paragraph}
        </p>
      ))}
    >
      <CodeBlock file={file} code={code} />
    </Feature>
  );
}

function PostCard({ cover, title, text, to }: Post) {
  return (
    <article className="card card--post reveal">
      <img className="card__cover" src={`/img/${cover}.webp`} alt="" width={640} height={360} loading="lazy" />
      <p className="card__meta">
        <span className="tag">Release</span>
        <span className="note">October 22, 2025</span>
      </p>
      <h3 className="heading">
        <SiteLink to={to} className="card__link">
          {title}
        </SiteLink>
      </h3>
      <p className="small clamp">{text}</p>
      <div className="card__foot person">
        <Photo file="johan" className="person__photo person__photo--sm" size={24} />
        <p className="small">Johan Schmidt</p>
      </div>
    </article>
  );
}

function ExampleCard({ icon, title, text, action, to, half }: Example) {
  return (
    <article className={cx("card reveal", half && "card--half")}>
      <div className="card__head">
        <IconTile icon={icon} />
        <h3 className="heading">{title}</h3>
      </div>
      <p className="small clamp clamp--four">{text}</p>
      <div className="card__foot">
        <ButtonRow>
          <Button to={to} variant="secondary" icon="arrow-up-right">
            {action}
          </Button>
        </ButtonRow>
      </div>
    </article>
  );
}

export default function Stack() {
  const tabs = nextExamples.map((example) => ({ label: example.label, body: <ExamplePanel {...example} /> }));
  return (
    <>
      <Hero />
      <Section center head={heading("Why Prisma and Next.js?")}>
        <CardGrid>
          {REASONS.map(({ icon, title, text }) => (
            <Card icon={icon} title={title} key={title}>
              {text}
            </Card>
          ))}
        </CardGrid>
      </Section>
      <Section
        center
        head={
          <>
            <h2 className="title">
              How Prisma and
              <br />
              Next.js fit together
            </h2>
            <p className="copy">
              Prisma’s database tools are the perfect fit for building Next.js applications, serving as the data access
              layer for Server Components, Server Actions, Route Handlers, and standalone services.
            </p>
          </>
        }
      >
        <Tabs name="fit" tabs={tabs} className="tabs--feature tabs--code reveal" />
      </Section>
      <Section center head={heading("Learn by building")}>
        <div className="cards">
          {POSTS.map((post) => (
            <PostCard {...post} key={post.cover} />
          ))}
        </div>
      </Section>
      <section className="section section--flush" aria-label="Testimonial">
        <figure className="big-quote reveal">
          <blockquote className="big-quote__text">
            “Next.js and Prisma is the ultimate combo if you need a database in React apps!”
          </blockquote>
          <figcaption>
            <Person name="Guillermo Rauch" role="CEO & Founder" company="Vercel" photo="guillermo" />
          </figcaption>
        </figure>
      </section>
      <Section center head={heading("Community examples")}>
        <div className="cards cards--five">
          {EXAMPLES.map((example) => (
            <ExampleCard {...example} key={example.title} />
          ))}
        </div>
      </Section>
      <Closing
        title="Ship your Next.js app"
        text="Start from the guide, or create a database and connect the app you already have."
        note="Free to get started, no credit card needed."
      >
        <Button to={GUIDE}>Try Next.js with Prisma</Button>
        <Button to="console" variant="secondary" icon="database">
          Create database
        </Button>
      </Closing>
    </>
  );
}
