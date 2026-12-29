import art from "@/lib/art/art.json";
import { LogoMark } from "../layout/logo";
import { BrandIcon, Drawing, Icon } from "../ui/icon";
import { Marquee } from "../ui/marquee";
import { Person } from "../ui/quote";
import { Section } from "../ui/section";
import { SiteLink } from "../ui/site-link";

// Shared by About and Careers: photos of the team, investors and links about the company
const PHOTOS = [
  "Teammates talking on a beach",
  "Two teammates high-fiving",
  "The team on a beach at an offsite",
  "Teammates in the sun by the sea",
  "A workshop session",
  "The team in a town square",
  "Two teammates chatting outdoors",
  "The team behind large letters that spell Prisma",
  "Teammates smiling at a talk",
  "A teammate speaking on stage",
  "Teammates in front of a library",
  "A walk in the mountains",
  "A teammate presenting Prisma ORM",
  "The team in front of mountains",
];
const COLUMNS = [[1, 2], [3, 4, 5, 6], [7, 8, 9], [10, 11], [12, 13, 14]]; // prettier-ignore

export function TeamPhotos() {
  return (
    <section className="section section--flush" aria-label="The Prisma team">
      <div className="gallery">
        {COLUMNS.map((column) => (
          <div className="gallery__col" key={column[0]}>
            {column.map((n) => (
              <img
                className="gallery__photo reveal"
                src={`/img/team-${n}.webp`}
                alt={PHOTOS[n - 1]}
                loading="lazy"
                key={n}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const INVESTORS: [name: string, role: string, company?: string][] = [
  ["Guillermo Rauch", "CEO", "Vercel"],
  ["Adam Wiggins", "Founder", "Heroku"],
  ["Christian Bach", "Co-founder", "Netlify"],
  ["Nicholas Schrock", "Creator of GraphQL", "GraphQL"],
  ["Spencer Kimball", "CEO", "Cockroach Labs"],
  ["Augusto Marietti", "CEO", "Kong"],
  ["Jeremy Yap", "Angel Investor"],
  ["Philip Moehring", "Investor", "AngelList Europe"],
  ["Andy Chung", "Investor", "AngelList Europe"],
  ["Nicolas Dessaigne", "CEO", "Algolia"],
  ["Robin Vasan", "Board member", "HashiCorp"],
  ["Tom Preston Warner", "Founder", "GitHub"],
  ["Adam Gross", "Investor"],
  ["James Walker", "VP, Product Marketing", "Temporal"],
  ["Sam Verner", "CEO", "PlanetScale"],
];

const drawnWidth = (svg: string) => Math.round(Number(svg.match(/viewBox="0 0 ([\d.]+)/)![1]));

export function Investors() {
  const firms = Object.entries(art.investors).map(([name, svg]) => (
    <Drawing
      source={svg}
      className="logo-roll__logo logo-roll__logo--drawn"
      width={drawnWidth(svg)}
      role="img"
      aria-label={name}
      key={name}
    />
  ));
  return (
    <Section center head={<h2 className="title">Our investors</h2>}>
      <div className="investors">
        <div className="investors__logos">
          <Marquee items={firms} className="marquee--wide marquee--names" speed={0.8} label="Investment firms" />
        </div>
        <ul className="investors__people">
          {INVESTORS.map(([name, role, company], i) => (
            <li key={name}>
              <Person name={name} role={role} company={company} photo={`investor-${i + 1}`} />
            </li>
          ))}
        </ul>
        <div className="link-bar">
          <SiteLink className="link-bar__link" to="https://www.crunchbase.com/organization/prisma-2">
            <BrandIcon name="Crunchbase" />
            Prisma on Crunchbase
            <Icon name="arrow-up-right" />
          </SiteLink>
          <SiteLink className="link-bar__link" to="https://www.linkedin.com/company/prisma-io">
            <Icon name="linkedin-logo" />
            Prisma on LinkedIn
            <Icon name="arrow-up-right" />
          </SiteLink>
          <SiteLink className="link-bar__link" to={null}>
            <LogoMark />
            Press kit
          </SiteLink>
        </div>
      </div>
    </Section>
  );
}
