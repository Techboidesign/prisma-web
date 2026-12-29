import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { Story } from "@/components/sections/stories";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { QuoteWall } from "@/components/ui/quote";
import { Closing, Section } from "@/components/ui/section";
import { customerStories } from "@/content/customers";
import { homeTestimonials } from "@/content/testimonials";
import { vars } from "@/lib/cx";

export const metadata: Metadata = {
  title: "Customer stories | Prisma",
  description: "How engineering teams use Prisma in production to ship faster.",
};

export default function Customers() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="streaks" />
        <div className="hero__body">
          <p className="eyebrow">
            <Icon name="users-three" />
            Customer stories
          </p>
          <h1 className="display" style={vars({ i: 1 })}>
            Teams ship faster on Prisma
          </h1>
          <p className="subtitle" style={vars({ i: 2 })}>
            How engineering teams run Prisma in production, simplify their database work, and scale without slowing
            down.
          </p>
        </div>
      </section>
      <section className="section section--flush">
        <h2 className="visually-hidden">All stories</h2>
        <div className="stories">
          {customerStories.map((story, i) => (
            <Story story={story} lead={i === 0} key={story.company} />
          ))}
        </div>
      </section>
      <Section center head={<h2 className="title">What teams say about Prisma</h2>}>
        <QuoteWall quotes={homeTestimonials} />
      </Section>
      <Closing
        title="Write the next story"
        text="Start with the free ORM, and add the rest of the platform when you need it."
        note="Trusted by more than 500K developers."
      >
        <Button to="console">Get started free</Button>
        <Button to="pricing" variant="secondary" icon="tag">
          See pricing
        </Button>
      </Closing>
    </>
  );
}
