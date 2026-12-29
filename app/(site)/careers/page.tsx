import type { Metadata } from "next";
import { FieldCanvas } from "@/components/effects/canvas";
import { DayLine } from "@/components/sections/day-line";
import { Investors, TeamPhotos } from "@/components/sections/team";
import { WorldMap } from "@/components/sections/world-map";
import { Button } from "@/components/ui/button";
import { Card, CardGrid } from "@/components/ui/card";
import { IconTile } from "@/components/ui/icon";
import { Section, Split } from "@/components/ui/section";
import { vars } from "@/lib/cx";
import { SchemaChange } from "./_components/schema-change";

export const metadata: Metadata = {
  title: "Careers | Prisma",
  description: "Help us empower developers to build data-driven applications.",
};

const STATS = [
  ["45", "Team members"],
  ["16", "Countries"],
  ["100%", "Remote"],
];

const VALUES = [
  {
    icon: "eye",
    title: "Transparency",
    text: "At Prisma, we value open communication, ensuring every team member is well-informed and can contribute their best.",
  },
  {
    icon: "lightbulb",
    title: "Curiosity",
    text: "We foster a culture of curiosity, encouraging every team member to explore new ideas and challenge the status quo.",
  },
  {
    icon: "handshake",
    title: "Solidarity",
    text: "We believe in solidarity, supporting each other to achieve common goals and celebrate collective successes.",
  },
  {
    icon: "hand-pointing",
    title: "Accountability",
    text: "We promote accountability, empowering our team to take ownership and deliver exceptional results.",
  },
];

const BENEFITS: [icon: string, title: string, text: string][] = [
  ["chart-line-up", "Stock options package", "With a maximum exercise period of 10 years"],
  ["desktop", "Tech budget", "Generous, with a subsidy for an ergonomic chair"],
  ["sunglasses", "24 vacation days", "Per year in addition to sick leave and public holidays"],
  ["baby", "20 weeks paid parental leave", "Plus 10 days in case of child sickness"],
  ["brain", "4 mental health days", "Per year, to recover whenever you need"],
  ["island", "6-week paid sabbatical", "Paid sabbatical leave after three years"],
  ["buildings", "Coworking access", "Access to co-working spaces in your area"],
  ["lifebuoy", "Dedicated support team", "Dedicated People and Operations team"],
  ["airplane-tilt", "Two offsites per year", "Two company-wide retreats per year"],
  ["heartbeat", "401K matching in the US", "As well as medical, dental, and vision cover"],
];

const DEPARTMENTS = ["Engineering", "Product"];

/** One open role. CSS hides it when another department is picked. */
function Role({ department }: { department: string }) {
  return (
    <section className="role" data-role={department.toLowerCase()}>
      <h3 className="eyebrow eyebrow--plain">{department}</h3>
      <article className="role__card">
        <div>
          <p className="small">Remote</p>
          <p className="heading">General Applications: {department}</p>
        </div>
        <Button to="https://www.prisma.io/careers" icon="arrow-up-right">
          View job listing
        </Button>
      </article>
    </section>
  );
}

export default function Careers() {
  return (
    <>
      <section className="section hero hero--glow">
        <FieldCanvas kind="dots" />
        <div className="hero__body">
          <h1 className="display">Join Prisma</h1>
          <p className="subtitle" style={vars({ i: 1 })}>
            Help us empower developers to build data-driven applications
          </p>
          <div style={vars({ i: 2 })}>
            <Button to="#open-roles" size="lg" icon="arrow-down">
              View open positions
            </Button>
          </div>
          <div className="stats" style={vars({ i: 3 })}>
            {STATS.map(([value, label]) => (
              <p className="stat" key={label}>
                <span className="stat__value">{value}</span>
                <span className="stat__label">{label}</span>
              </p>
            ))}
          </div>
        </div>
      </section>
      <Section center head={<h2 className="title">Our values</h2>}>
        <CardGrid className="cards--two">
          {VALUES.map(({ icon, title, text }) => (
            <Card icon={icon} title={title} key={title}>
              {text}
            </Card>
          ))}
        </CardGrid>
      </Section>
      <TeamPhotos />
      <Split
        title={"Solve challenging technical\u00a0problems"}
        text="Prisma is building the data access layer for modern applications. If you're drawn to the technology powering large companies but desire the challenges and freedom of a startup, then consider joining us!"
      >
        <SchemaChange />
      </Split>
      <Split
        title="Flexible work environment"
        text="We offer flexible working hours and generous paid time off to meet the needs of employees with different lifestyles and responsibilities. As long as it suits your team, you have the freedom to build your work schedule around your life."
        flip
        className="section--flush"
      >
        <DayLine />
      </Split>
      <Split
        title="Fully remote organization"
        text="Our team is globally distributed and everyone can work from any location within the UTC -8 to UTC +3 timezones. We want you to choose wherever you are happiest and most productive."
        className="section--flush"
      >
        <WorldMap />
      </Split>
      <Section center head={<h2 className="title">Benefits</h2>}>
        <ul className="narrow benefits">
          {BENEFITS.map(([icon, title, text]) => (
            <li className="benefits__item reveal" key={title}>
              <IconTile icon={icon} />
              <div>
                <h3 className="heading heading--sm">{title}</h3>
                <p className="small">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Investors />
      <Section id="open-roles" head={<h2 className="title">Open roles</h2>}>
        <div className="roles">
          <label className="field-label roles__filter" htmlFor="department">
            Filter by department
            <select className="select" id="department">
              <option value="all">All</option>
              {DEPARTMENTS.map((department) => (
                <option value={department.toLowerCase()} key={department}>
                  {department}
                </option>
              ))}
            </select>
          </label>
          <div className="roles__list">
            {DEPARTMENTS.map((department) => (
              <Role department={department} key={department} />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
