import type { ReactNode } from "react";
import { CopyCode } from "@/components/ui/code-block";
import { BrandIcon, Icon } from "@/components/ui/icon";
import { Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";

type Starter = { title: string; text: string; command: string; logo: ReactNode };

const STARTERS: Starter[] = [
  {
    title: "Next.js",
    text: "A full-stack Next.js app with a database connected by default.",
    command: "npx create-next-app@latest",
    logo: <BrandIcon name="Nextdotjs" />,
  },
  {
    title: "TanStack Start",
    text: "Modern full-stack TypeScript with Router and Query, wired to Prisma Postgres.",
    command: "npm create @tanstack/start@latest",
    logo: <img src="/img/tanstack.webp" alt="" width={32} height={32} loading="lazy" />,
  },
  {
    title: "Hono API",
    text: "Lightweight API backend. A good starting point that grows into jobs.",
    command: "npm create hono@latest",
    logo: <BrandIcon name="Hono" coloured />,
  },
];

export function Starters() {
  return (
    <Section
      id="starters"
      className="section--pale"
      topic="Starters"
      head={
        <>
          <p className="eyebrow eyebrow--mono">Starters</p>
          <h2 className="title">Starter apps</h2>
        </>
      }
    >
      <div className="cards">
        {STARTERS.map(({ title, text, command, logo }) => (
          <article className="card reveal" key={title}>
            <div className="card__head card__head--spread">
              <h3 className="heading">{title}</h3>
              <span className="starter__logo" aria-hidden="true">
                {logo}
              </span>
            </div>
            <p className="small">{text}</p>
            <div className="card__foot starter">
              <code className="starter__code">
                <span className="t-dim">$</span> {command}
              </code>
              <CopyCode text={command} />
            </div>
          </article>
        ))}
      </div>
      <p className="copy section__more">
        Already have a codebase?{" "}
        <SiteLink to="console" className="link">
          Connect your GitHub repo <Icon name="arrow-right" />
        </SiteLink>
      </p>
    </Section>
  );
}
