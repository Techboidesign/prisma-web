import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { Investors, TeamPhotos } from "@/components/sections/team";
import { Button } from "@/components/ui/button";
import { Card, CardGrid } from "@/components/ui/card";
import { CallToAction, Section, Split } from "@/components/ui/section";
import { SiteLink } from "@/components/ui/site-link";
import { vars } from "@/lib/cx";

export const metadata: Metadata = {
  title: "About | Prisma",
  description: "Our mission is to unlock productivity for developers by bringing delightful ways to build with data.",
};

const Picture = ({ file, alt }: { file: string; alt: string }) => (
  <img className="picture" src={`/img/${file}.webp`} alt={alt} width={1092} height={612} loading="lazy" />
);

export default function About() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="dots" />
        <div className="hero__body">
          <h1 className="display">Join Prisma</h1>
          <p className="subtitle" style={vars({ i: 1 })}>
            Our mission is to unlock productivity for developers by bringing delightful ways to build with data. Data DX
            is at the core of all our products.
          </p>
        </div>
      </section>
      <Section className="section--flush" label="What we stand for">
        <CardGrid>
          <Card icon="code" title="Built on open source">
            Prisma evolved from an open-source project to the{" "}
            <SiteLink className="link" to="orm">
              most downloaded ORM in the Node.js ecosystem
            </SiteLink>
            , powered by our commitment to improving DX and a strong community.
          </Card>
          <Card icon="recycle" title="Constant support">
            We equip developers with the right tools at every stage of development, whether they are building,
            fortifying, or growing their applications.
          </Card>
          <Card icon="cube" title="Amazing Data DX">
            Applying Data DX principles to all our products, we create simple solutions for complex problems, making
            building with data more accessible, regardless of team size.
          </Card>
        </CardGrid>
      </Section>
      <TeamPhotos />
      <Investors />
      <Split
        eyebrow="Open source"
        title="The Prisma FOSS Fund"
        text="To support the OSS community and help fund the ecosystem around Prisma, we started our Free and Open Source Software (FOSS) Fund in April 2022. Each month Prisma donates a one-off amount of $500 to a selected open-source project."
      >
        <Picture file="foss" alt="The Prisma FOSS Fund, a network of projects around a coin" />
      </Split>
      <Split
        flip
        className="section--flush"
        eyebrow="Climate change"
        title="Caring for the planet"
        text="Prisma is committed to supporting initiatives that raise awareness about and combat the effects of climate change. We will all be affected by this, and we owe it to the places, people, and wildlife of this planet to make substantial changes and reduce our impact on the climate."
      >
        <Picture file="climate" alt="Two hands holding a heart in front of a dotted globe" />
      </Split>
      <CallToAction
        title="Join the team"
        text="We’re always excited to talk to more people who share our vision to empower developers to build data-driven applications."
      >
        <Button to="/careers#open-roles">View open positions</Button>
      </CallToAction>
    </>
  );
}
