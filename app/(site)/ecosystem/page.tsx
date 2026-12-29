import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { Feed, FeedSection, feedOptions } from "@/components/sections/feed";
import { packageEntry, PackageCard } from "@/components/sections/package-card";
import { Button, ButtonRow } from "@/components/ui/button";
import { CallToAction, Closing } from "@/components/ui/section";
import { packageKinds } from "@/content/ecosystem";
import { vars } from "@/lib/cx";
import { SchemaArt } from "./_components/schema-art";

export const metadata: Metadata = {
  title: "Ecosystem | Prisma",
  description: "Generators, middleware and tools made by the Prisma community.",
};

const SUBMIT = "https://pris.ly/submit-your-package";

const sections = packageKinds.map((group) => ({
  ...group,
  entries: group.packages.map((item) => packageEntry(item, group.kind)),
}));
const entries = sections.flatMap((section) => section.entries);
const options = feedOptions(
  "All packages",
  packageKinds.map(({ kind }) => kind),
  entries,
);

export default function Ecosystem() {
  return (
    <>
      <section className="section hero hero--glow hero--split">
        <FieldCanvas kind="dots" />
        <div className="split__text hero__body hero__body--start">
          <h1 className="display">Made by the community, for your schema</h1>
          <p className="subtitle" style={vars({ i: 1 })}>
            {entries.length} generators, middleware and tools that build on Prisma ORM.
          </p>
          <ButtonRow style={vars({ i: 2 })}>
            <Button to={SUBMIT} size="lg" icon="arrow-up-right">
              Submit your package
            </Button>
            <Button to="#packages" size="lg" variant="secondary" icon="arrow-down">
              Browse packages
            </Button>
          </ButtonRow>
        </div>
        <div className="split__media" data-live="">
          <SchemaArt />
        </div>
      </section>
      <section className="section section--flush" id="packages" aria-label="Packages">
        <Feed search="Search packages" groups={[{ legend: "Kind", name: "kind", options }]} entries={entries}>
          {sections.map(({ kind, icon, summary, packages, entries }) => (
            <FeedSection entries={entries} key={kind}>
              <h2 className="feed__title">
                {kind}
                <span className="feed__note">{summary}</span>
              </h2>
              <div className="packages">
                {packages.map((item) => (
                  <PackageCard item={item} kind={kind} icon={icon} key={item.name} />
                ))}
              </div>
            </FeedSection>
          ))}
        </Feed>
      </section>
      <CallToAction
        title="Need support for Prisma ORM?"
        text="Your team builds the product, and the people who make the ORM help with the rest."
      >
        <Button to="enterprise" icon="arrow-up-right">
          Discover enterprise support
        </Button>
      </CallToAction>
      <Closing
        title="Built something with Prisma?"
        text="Add your package to this page, so other teams can find it."
        note="Open to every package that works with Prisma."
      >
        <Button to={SUBMIT} icon="arrow-up-right">
          Submit your package
        </Button>
        <Button to="docs" variant="secondary" icon="book-open">
          Read the docs
        </Button>
      </Closing>
    </>
  );
}
