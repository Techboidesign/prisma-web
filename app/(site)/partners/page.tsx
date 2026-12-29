import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PrismCanvas } from "@/components/effects/canvas";
import { InlineCode } from "@/components/sections/article";
import { Accordion } from "@/components/ui/accordion";
import { Button, ButtonRow } from "@/components/ui/button";
import { Card, CardGrid } from "@/components/ui/card";
import { Icon, IconTile } from "@/components/ui/icon";
import { Closing, Section } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { SegmentedControl } from "@/components/ui/tabs";
import { Ticks } from "@/components/ui/ticks";
import { vars } from "@/lib/cx";
import type { LinkTarget } from "@/lib/links";
import { EarnCalculator } from "./_components/earn-calculator";

export const metadata: Metadata = {
  title: "Partners | Prisma affiliate program",
  description: "Earn 15% of what every workspace you refer pays, with no time limit.",
};

// Content of prisma.io/affiliates, shortened
const APPLY = "https://partners.prisma.io/?group=affiliate-program";
const HUB = "https://partners.prisma.io/";

const STEPS: { icon: string; title: string; text: string; link: string; to: LinkTarget }[] = [
  {
    icon: "note-pencil",
    title: "Apply",
    text: "Tell us about you and your audience. We review every application within 5 business days.",
    link: "Apply to join",
    to: APPLY,
  },
  {
    icon: "share-network",
    title: "Share your link",
    text: "Write, film, teach or recommend. Signups through your link are yours.",
    link: "Get your link",
    to: HUB,
  },
  {
    icon: "hand-coins",
    title: "Get paid",
    text: "15% of what each workspace pays, in cash, for every month it pays.",
    link: "View earnings",
    to: HUB,
  },
];

// monthly price of each plan
const PLANS: [price: string, name: string][] = [
  ["10", "Starter"],
  ["49", "Pro"],
  ["129", "Business"],
];

const AUDIENCES: [icon: string, label: string][] = [
  ["pen-nib", "Writers and bloggers"],
  ["video-camera", "Video creators and streamers"],
  ["chalkboard-teacher", "Course and workshop authors"],
  ["envelope-simple", "Newsletter editors"],
  ["git-branch", "Open-source maintainers"],
  ["briefcase", "Agencies and consultants"],
];

const RULES: { icon: string; title: string; text: ReactNode }[] = [
  {
    icon: "identification-card",
    title: "Be 18 or older",
    text: "Prisma team members and residents of sanctioned countries can’t join.",
  },
  {
    icon: "link",
    title: "Use your own link",
    text: "Only signups through your link count, so use it wherever you mention Prisma.",
  },
  { icon: "megaphone", title: "Promote fairly", text: "No spam, no fake traffic, and no ads on Prisma keywords." },
  {
    icon: "file-text",
    title: "Follow the terms",
    text: (
      <>
        The{" "}
        <SiteLink className="link" to="https://www.prisma.io/legal/terms#23.-affiliate-program">
          Terms of Service
        </SiteLink>{" "}
        have a section about this program.
      </>
    ),
  },
];

const FAQ: [question: string, answer: ReactNode][] = [
  [
    "What do I need to apply?",
    "An audience that already acts on what you recommend. The form asks about you and your audience, and we answer within 5 business days.",
  ],
  [
    "How long do I earn on a referral?",
    "For as long as the workspace pays for Prisma and you are an affiliate. There is no end date.",
  ],
  [
    "What counts as a referral?",
    "A new customer who signs up through your link and pays for Prisma, even if the first payment comes months later. Your own workspaces don’t count.",
  ],
  [
    "How long is a referral tracked?",
    "60 days. A signup in that time is yours, unless the person clicked the link of another affiliate first.",
  ],
  [
    "How do I get my link?",
    "Log in to your partner dashboard once you are approved. Your link is there, and you can create more.",
  ],
  ["How do I know how much I’m earning?", "The dashboard shows clicks, signups and your commission."],
  [
    "Can I link to a specific page?",
    <>
      Yes. Add <InlineCode>?via=</InlineCode> and your link value to any page on prisma.io, the docs included. The blog
      is the exception.
    </>,
  ],
  [
    "When do I get paid?",
    "Every month on the 15th, by Wise, PayPal or bank transfer. A commission is held for 30 days first, and payments start at $100.",
  ],
  ["What happens if I leave the program?", "Commission stops when you leave."],
];

export default function Partners() {
  return (
    <>
      <section className="section hero hero--partners">
        {/* white light goes into the prism and leaves in colour */}
        <div className="prism">
          <PrismCanvas beam className="prism__glass" />
        </div>
        <div className="hero__body hero__body--start">
          <p className="eyebrow">
            <Icon name="handshake" />
            Affiliate program
          </p>
          <h1 className="display" style={vars({ i: 1 })}>
            One link in,
            <br />
            15% out, every&nbsp;month
          </h1>
          <p className="subtitle" style={vars({ i: 2 })}>
            Share Prisma with your audience and earn 15% of what every workspace you refer pays, with no time limit.
          </p>
          <ButtonRow style={vars({ i: 3 })}>
            <Button to={APPLY} size="lg" icon="arrow-up-right">
              Apply to join
            </Button>
            <Button to={`${HUB}login`} size="lg" variant="secondary" icon={null}>
              Log in to the dashboard
            </Button>
          </ButtonRow>
          <Ticks
            items={["Paid in cash every month", "Referrals tracked for 60 days"]}
            className="ticks--small"
            style={vars({ i: 4 })}
          />
        </div>
      </section>
      <Section center head={<h2 className="title">How the program works</h2>}>
        <CardGrid>
          {STEPS.map(({ icon, title, text, link, to }) => (
            <Card
              icon={icon}
              title={title}
              key={title}
              footer={
                <SiteLink className="link" to={to}>
                  {link} <Icon name="arrow-up-right" />
                </SiteLink>
              }
            >
              {text}
            </Card>
          ))}
        </CardGrid>
      </Section>
      <Section
        id="earnings"
        center
        className="section--flush"
        head={
          <>
            <h2 className="title">See what you could earn</h2>
            <p className="copy">15% every month, for as long as they stay and you are an affiliate.</p>
          </>
        }
      >
        <EarnCalculator
          initialPrice={Number(PLANS[0][0])}
          planSwitch={
            <SegmentedControl
              name="earn-plan"
              options={PLANS}
              label="The plan they are on"
              className="segmented-control--fill"
            />
          }
        />
      </Section>
      <Section
        center
        className="section--flush"
        head={
          <>
            <h2 className="title">Who we’re looking for</h2>
            <p className="copy">
              People who actively recommend Prisma to an audience that listens to them. Not everyone who applies gets
              in.
            </p>
          </>
        }
      >
        <ul className="roles-grid">
          {AUDIENCES.map(([icon, label]) => (
            <li className="roles-grid__item reveal" key={label}>
              <IconTile icon={icon} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section center className="section--flush" head={<h2 className="title">A few simple rules</h2>}>
        <CardGrid className="cards--four">
          {RULES.map(({ icon, title, text }) => (
            <Card icon={icon} title={title} key={title}>
              {text}
            </Card>
          ))}
        </CardGrid>
      </Section>
      <Section id="faq" center className="section--flush" head={<h2 className="title">Questions about payment</h2>}>
        <div className="narrow">
          <Accordion items={FAQ} name="partner-faq" open={0} />
        </div>
      </Section>
      <Closing
        title="Ready to start earning?"
        text="Share Prisma with your audience, and keep earning on every workspace you bring."
        note="15% with no time limit, paid monthly in cash."
      >
        <Button to={APPLY} icon="arrow-up-right">
          Apply to join
        </Button>
        <Button to="support" variant="secondary" icon="chat-circle">
          Talk to us
        </Button>
      </Closing>
    </>
  );
}
