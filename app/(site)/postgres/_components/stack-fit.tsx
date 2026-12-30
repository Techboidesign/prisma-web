import type { ReactNode } from "react";
import { BrandTile, LogoRow, LogoWall } from "@/components/ui/logo-wall";
import { Section } from "@/components/ui/section";
import { cx } from "@/lib/cx";

/** mono keeps a mark in the text colour, for brands whose own colour disappears on one of the themes. */
type Tool = [name: string, brand: string, mono?: boolean];

const ORMS: Tool[] = [
  ["Prisma", "Prisma", true],
  ["Drizzle", "Drizzle"],
  ["TypeORM", "Typeorm"],
  ["Sequelize", "Sequelize"],
  ["Knex.js", "Knexdotjs"],
  ["Hasura", "Hasura"],
  ["Eloquent", "Laravel"],
  ["Django ORM", "Django", true],
  ["SQLAlchemy", "Sqlalchemy"],
  ["Hibernate", "Hibernate"],
  ["Go", "Go"],
  ["GraphQL", "Graphql"],
  ["tRPC", "Trpc"],
];

const AUTH: Tool[] = [
  ["Better Auth", "Betterauth", true],
  ["Clerk", "Clerk"],
  ["Auth0", "Auth0"],
  ["Okta", "Okta", true],
  ["Keycloak", "Keycloak"],
  ["Passport", "Passport"],
  ["Google", "Google"],
  ["GitHub", "Github", true],
  ["Apple", "Apple", true],
  ["Firebase", "Firebase"],
  ["Supabase", "Supabase"],
  ["Authelia", "Authelia"],
  ["Authentik", "Authentik"],
  ["OpenID", "Openid"],
];

type RollCardProps = { title: string; children: ReactNode; logos: ReactNode; className: string };

const RollCard = ({ title, children, logos, className }: RollCardProps) => (
  <article className={cx("card card--rolls reveal", className)}>
    <div className="card__copy">
      <h3 className="heading">{title}</h3>
      <p className="copy">{children}</p>
    </div>
    {logos}
  </article>
);

const ToolRow = ({ tools, speed }: { tools: Tool[]; speed: number }) => (
  <div className="logo-wall">
    <LogoRow
      tiles={tools.map(([name, brand, mono]) => (key) => <BrandTile key={key} name={name} brand={brand} mono={mono} />)}
      speed={speed}
      label={`Works with ${tools.map(([name]) => name).join(", ")}`}
    />
  </div>
);

export function StackFit() {
  return (
    <Section center topic="Your stack" head={<h2 className="title">Postgres that fits your stack</h2>}>
      <div className="cards">
        <RollCard title="Any framework, any deployment." className="card--wide" logos={<LogoWall />}>
          Connection pooling and edge compatibility handled automatically via regular connection strings, no special
          configuration.
        </RollCard>
        <RollCard
          title="Use any ORM or database client."
          className="card--half"
          logos={<ToolRow tools={ORMS} speed={0.9} />}
        >
          Get the best experience with Prisma ORM, or use Kysely, Eloquent, even raw SQL, use what fits your app best.
        </RollCard>
        <RollCard title="Your auth, your way." className="card--half" logos={<ToolRow tools={AUTH} speed={0.95} />}>
          BetterAuth, Clerk, NextAuth, or roll your own. Works with any Postgres-compatible auth setup because it&apos;s
          just Postgres.
        </RollCard>
      </div>
    </Section>
  );
}
