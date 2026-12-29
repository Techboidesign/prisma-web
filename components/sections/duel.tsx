import type { ReactNode } from "react";
import { cx, vars } from "@/lib/cx";
import { Token } from "../illustrations/frame";
import { LogoMark } from "../layout/logo";
import { BrandIcon } from "../ui/icon";

// Two vendors or one command: the same job done twice. Commands and claims come from prisma.io, December 2026
type SideProps = { name: string; logos: ReactNode; note: string; rows: ReactNode[]; text: string; lit?: boolean };

function Side({ name, logos, note, rows, text, lit }: SideProps) {
  return (
    <article className={cx("duel__side", lit && "duel__side--lit")}>
      <div className="duel__head">
        <h3 className="heading duel__name">
          <span className="duel__logos">{logos}</span>
          {name}
        </h3>
        <span className="duel__note">{note}</span>
      </div>
      <div className={cx("duel__code", lit && "rows--late")} data-live="">
        {rows.map((row, i) => (
          <span className="duel__line row-in" style={vars({ i })} key={i}>
            {row}
          </span>
        ))}
      </div>
      <p className="small">{text}</p>
    </article>
  );
}

const command = (text: string) => (
  <>
    <Token kind="dim">$</Token> {text}
  </>
);

const TWO_VENDORS = [
  command("neonctl branches create --name checkout"),
  command("neonctl connection-string checkout"),
  <Token kind="dim">postgresql://neondb_owner:••••@ep-…/neondb</Token>,
  command("vercel env add DATABASE_URL preview checkout"),
  <Token kind="dim">? What’s the value of DATABASE_URL? ••••••••</Token>,
  command("vercel deploy"),
];
const ONE_COMMAND = [
  command("npx prisma deploy --environment checkout"),
  "",
  <Token kind="ok">storefront</Token>,
  <>
    <Token kind="dim">├─</Token>
    {" db    postgres-database db_7q2k9x"}
  </>,
  <>
    <Token kind="dim">└─</Token>
    {" web   compute-service cps_4m8d1z"}
  </>,
  <>
    {"         "}
    <Token kind="str">https://k2x9qf.ewr.prisma.build</Token>
  </>,
];

export function Duel({ className }: { className?: string }) {
  return (
    <div className={cx("duel", className)}>
      <Side
        name="Neon + Vercel"
        logos={
          <>
            <BrandIcon name="Neon" />
            <BrandIcon name="Vercel" />
          </>
        }
        note="2 CLIs, 4 commands"
        rows={TWO_VENDORS}
        text="Two accounts, two consoles, and a connection string your agent copies from one into the other."
      />
      <Side
        name="Prisma"
        logos={<LogoMark />}
        note="1 command"
        rows={ONE_COMMAND}
        text="One project. The database and the app deploy together, already connected, in the same region."
        lit
      />
    </div>
  );
}
