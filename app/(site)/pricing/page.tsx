import type { Metadata } from "next";
import type { ReactNode } from "react";
import { FieldCanvas } from "@/components/effects/canvas";
import { PriceSpread } from "@/components/sections/price-spread";
import { Accordion } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Closing, Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { SegmentedControl } from "@/components/ui/tabs";
import { vars } from "@/lib/cx";
import { APPS } from "@/lib/pricing";
import { Calculator } from "./_components/calculator";
import { FAQ } from "./_components/faq";
import { InfoCards } from "./_components/info-cards";
import { FullComparison, PlanBoard } from "./_components/plans";
import { RivalsTable } from "./_components/rivals-table";

export const metadata: Metadata = {
  title: "Pricing | Prisma Compute and Prisma Postgres",
  description: "Pay for what you use and control your spend. Plans for Prisma Compute and Prisma Postgres.",
};

const JUMPS: [to: `#${string}`, label: string][] = [
  ["#calculator", "Estimate your bill"],
  ["#compare", "Compare all features"],
  ["#scale", "Prisma vs other platforms"],
];

const head = (title: string, text?: ReactNode) => (
  <>
    <h2 className="title">{title}</h2>
    {text && <p className="copy">{text}</p>}
  </>
);

export default function Pricing() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="grid" />
        <div className="hero__body">
          <p className="tag">
            <Icon name="tree-structure" />
            <span>
              Prisma ORM will{" "}
              <SiteLink to="orm" className="link">
                always be free
              </SiteLink>
            </span>
          </p>
          <h1 className="display" style={vars({ i: 1 })}>
            Pay for what you use. Control your spend.
          </h1>
          <p className="subtitle" style={vars({ i: 2 })}>
            One plan covers your apps on Prisma Compute and your databases on Prisma Postgres.
          </p>
        </div>
      </section>
      <section className="section section--flush" aria-label="Plans">
        <PlanBoard />
        <div className="board-links">
          <p className="board-links__group">
            {JUMPS.map(([to, label]) => (
              <SiteLink to={to} className="link" key={to}>
                {label} <Icon name="arrow-down" />
              </SiteLink>
            ))}
          </p>
          <p className="small">
            Need more?{" "}
            <SiteLink to="support" className="link">
              Ask about custom pricing
            </SiteLink>
          </p>
        </div>
      </section>
      <Section center className="section--flush" head={head("Keep your bill in check")}>
        <InfoCards />
      </Section>
      <Section
        id="calculator"
        center
        className="section--flush"
        head={head(
          "Estimate your bill",
          "Move the sliders. The estimate covers the plan, Prisma Compute and Prisma Postgres.",
        )}
      >
        <Calculator
          appSwitch={
            <SegmentedControl
              name="calc-app"
              options={Object.entries(APPS).map(([kind, { label }]) => [kind, label])}
              label="What are you building?"
              className="segmented-control--fill"
            />
          }
        />
      </Section>
      <Section
        id="scale"
        center
        className="section--flush"
        head={head(
          "See how Prisma compares at scale",
          "The monthly bill of an app with around 50K monthly active users. Database transfer is included, and you set a hard spend limit.",
        )}
      >
        <PriceSpread />
        <RivalsTable />
        <p className="note">
          Estimated at list prices for about 50K monthly active users: 10M requests, 10 to 20M database operations, a 40
          GB database, about 250 GB of data out and 1 to 3 developer seats. Prices checked by Prisma on 3 December 2026.
        </p>
      </Section>
      <Section
        id="compare"
        center
        className="section--flush"
        head={head(
          "Compare plans",
          "Everything below is included with your plan, across Prisma Postgres and Prisma Compute.",
        )}
      >
        <FullComparison />
      </Section>
      <Section id="faq" center className="section--flush" head={head("FAQ")}>
        <div className="narrow">
          <Accordion items={FAQ} name="faq" open={0} />
          <p className="note text-center section__more">
            If you have any questions, please reach out to our support team at{" "}
            <SiteLink to="mailto:support@prisma.io" className="link">
              support@prisma.io
            </SiteLink>
            .
          </p>
        </div>
      </Section>
      <Closing
        title="Start building on Prisma today"
        text="Spin up a Prisma Postgres database and deploy your first app in minutes."
        note="No credit card needed. Upgrade or downgrade anytime."
      >
        <Button to="console">Get started free</Button>
        <Button to="support" variant="secondary" icon="chat-circle">
          Talk to us
        </Button>
      </Closing>
    </>
  );
}
