import type { ReactNode } from "react";
import art from "@/lib/art/art.json";
import { cx } from "@/lib/cx";
import { BrandIcon, Drawing } from "./icon";
import { fill, Marquee } from "./marquee";

export function LogoTile({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="logo-tile">
      <span className="logo-tile__box">{children}</span>
      <span className="logo-tile__name tooltip">{name}</span>
    </div>
  );
}

/** A logo tile with a mark from Simple Icons. `mono` keeps it in the text colour. */
export function BrandTile({ name, brand, mono }: { name: string; brand: string; mono?: boolean }) {
  return (
    <LogoTile name={name}>
      <BrandIcon name={brand} coloured={!mono} />
    </LogoTile>
  );
}

/** Rows of tiles that move past, repeated until they are wider than the page. */
export function LogoRow({
  tiles,
  className,
  ...rest
}: {
  tiles: ((key: number) => ReactNode)[];
  reverse?: boolean;
  speed?: number;
  className?: string;
  label?: string;
}) {
  return (
    <Marquee items={fill(tiles).map((tile, i) => tile(i))} className={cx("marquee--logos", className)} {...rest} />
  );
}

const WALL = {
  replit: "Replit",
  postgresql: "PostgreSQL",
  nestjs: "NestJS",
  nextjs: "Next.js",
  planetscale: "PlanetScale",
  railway: "Railway",
  remix: "Remix",
  tanstack: "TanStack",
  sqlite: "SQLite",
  sqlserver: "SQL Server",
  supabase: "Supabase",
  turso: "Turso",
  neon: "Neon",
  netlify: "Netlify",
  openai: "OpenAI",
  aws: "AWS",
  cockroachdb: "CockroachDB",
  apollo: "Apollo",
  react: "React",
  github: "GitHub",
};
export type WallLogo = keyof typeof WALL;

function Glyph({ logo }: { logo: WallLogo }) {
  if (logo === "tanstack") return <img src="/img/tanstack.webp" alt="" width={44} height={44} loading="lazy" />;
  if (logo === "github") return <BrandIcon name="Github" />;
  if (logo === "nextjs") return <BrandIcon name="Nextdotjs" />;
  return <Drawing source={art.tiles[logo]} />;
}

/** One logo of the wall. */
export function WallTile({ logo }: { logo: WallLogo }) {
  return (
    <LogoTile name={WALL[logo]}>
      <Glyph logo={logo} />
    </LogoTile>
  );
}

/** Three rows with the databases and frameworks that Prisma works with. */
export function LogoWall() {
  const all = Object.keys(WALL) as WallLogo[];
  const rows = [all.slice(0, 7), all.slice(7, 14), all.slice(14)];
  return (
    <div className="logo-wall">
      {rows.map((row, i) => (
        <LogoRow
          key={i}
          tiles={row.map((logo) => (key) => <WallTile key={key} logo={logo} />)}
          reverse={i % 2 === 1}
          speed={[1.1, 1.3, 1.2][i]}
          label={`Supported: ${row.map((logo) => WALL[logo]).join(", ")}`}
        />
      ))}
    </div>
  );
}
