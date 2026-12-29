import type { ReactNode } from "react";
import { Illustration } from "@/components/illustrations/database";
import { Icon } from "@/components/ui/icon";
import { SiteLink } from "@/components/ui/site-link";
import { vars } from "@/lib/cx";
import type { LinkTarget } from "@/lib/links";

// Three cards on keeping the bill small. Each has a picture of the same height, a title, a text and one link

type LabelProps = { x: number; y: number; step: number; className?: string; anchor?: "start" | "middle" | "end"; children: ReactNode }; // prettier-ignore

const Label = ({ x, y, step, className, anchor = "middle", children }: LabelProps) => (
  <text
    className={`illo__text ${className ?? ""} pop`}
    style={{ ...vars({ i: step }), textAnchor: anchor }}
    x={x}
    y={y}
  >
    {children}
  </text>
);

// Bursts of traffic with quiet time between them: where each starts and how high its lines are
const BURSTS = [
  { x: 10, heights: [14, 30, 46, 24, 38] },
  { x: 126, heights: [20, 44, 62, 52, 70, 58, 36, 48, 26] },
  { x: 272, heights: [26, 42, 30, 16] },
];
const BURST_TIMES: [x: number, time: string][] = [
  [24, "0.3 s"],
  [154, "1.2 s"],
  [282, "0.6 s"],
];

function IdleArt() {
  return (
    <Illustration width={320} height={150}>
      <path className="illo__line illo__line--soft wipe-line" pathLength="1" style={vars({ i: 0 })} d="M4 104H316" />
      {BURSTS.map(({ x, heights }, burst) =>
        heights.map((height, i) => (
          <path
            className="illo__line pop"
            style={vars({ i: burst * 8 + i + 2 })}
            d={`M${x + i * 7} 104v${-height}`}
            key={`${burst}-${i}`}
          />
        )),
      )}
      {BURST_TIMES.map(([x, time], i) => (
        <Label x={x} y={124} step={i * 8 + 5} className="illo__text--lit" key={time}>
          {time}
        </Label>
      ))}
      {[84, 230].map((x, i) => (
        <Label x={x} y={96} step={i * 8 + 9} key={x}>
          idle, $0
        </Label>
      ))}
    </Illustration>
  );
}

const SPEND = "M4 124C70 120 120 108 160 84S222 34 252 34H316";

/** Spending that rises to the limit and stops there. */
function CapArt() {
  return (
    <Illustration width={320} height={150} className="cap">
      <defs>
        <linearGradient id="cap-fill" x1="0" y1="0" x2="0" y2="1">
          <stop className="cap__from" offset="0" />
          <stop className="cap__to" offset="1" />
        </linearGradient>
      </defs>
      <path className="cap__area wipe" style={vars({ i: 3 })} d={`${SPEND}V124Z`} />
      <path className="illo__line illo__line--soft illo__line--dash" d="M4 34H316" />
      <path className="illo__line illo__line--soft" d="M4 124H316" />
      <path className="illo__line wipe-line" pathLength="1" style={vars({ i: 3 })} d={SPEND} />
      <g className="pop" style={vars({ i: 14 })}>
        <circle className="cap__dot" cx="184" cy="66" r="3.5" />
      </g>
      <g className="pop" style={vars({ i: 20 })}>
        <circle className="illo__dot" cx="252" cy="34" r="3.5" />
      </g>
      <Label x={174} y={62} step={15} anchor="end">
        75%, we email you
      </Label>
      <Label x={252} y={22} step={21} className="illo__text--lit">
        100%, paused
      </Label>
      <Label x={4} y={26} step={2} anchor="start">
        Your limit
      </Label>
      <Label x={4} y={142} step={4} anchor="start">
        Day 1
      </Label>
      <Label x={316} y={142} step={5} anchor="end">
        Day 30
      </Label>
    </Illustration>
  );
}

const PERKS: [icon: string, name: string][] = [
  ["rocket-launch", "Deployments"],
  ["plugs-connected", "Connection pool"],
  ["git-branch", "Preview branches"],
  ["chart-line-up", "Query insights"],
  ["users-three", "Team seats"],
  ["table", "Prisma Studio"],
  ["arrows-left-right", "Data transfer"],
  ["tree-structure", "Prisma ORM"],
];

function PerksArt() {
  return (
    <ul className="perks">
      {PERKS.map(([icon, name], i) => (
        <li className="perks__item pop" style={vars({ i: i + 1 })} key={name}>
          <Icon name={icon} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

type InfoCardProps = {
  art: ReactNode;
  title: string;
  children: ReactNode;
  link: { to: LinkTarget; label: string; icon: string };
};

function InfoCard({ art, title, children, link }: InfoCardProps) {
  return (
    <article className="card info reveal" data-live="">
      <div className="info__art">{art}</div>
      <h3 className="heading">{title}</h3>
      <p className="small">{children}</p>
      <div className="card__foot">
        <SiteLink to={link.to} className="link">
          {link.label} <Icon name={link.icon} />
        </SiteLink>
      </div>
    </article>
  );
}

const DOCS = "https://www.prisma.io/docs/";

export function InfoCards() {
  return (
    <div className="cards">
      <InfoCard
        art={<IdleArt />}
        title="Idle costs nothing"
        link={{ to: `${DOCS}compute/pricing`, label: "How Compute is billed", icon: "arrow-up-right" }}
      >
        Apps scale to zero when traffic stops, and an app at zero is not billed. You pay for active CPU only while your
        app is using it.
      </InfoCard>
      <InfoCard
        art={<CapArt />}
        title="Cap your spending"
        link={{
          to: `${DOCS}console/more/billing#cap-usage-charges-with-a-spending-limit`,
          label: "How spending limits work",
          icon: "arrow-up-right",
        }}
      >
        Set a limit for usage charges on any paid plan. Your team gets an email at 75%. At 100% database queries stop
        until you raise it, and no data is deleted.
      </InfoCard>
      <InfoCard
        art={<PerksArt />}
        title="Free on every plan"
        link={{ to: "#compare", label: "Compare what each plan includes", icon: "arrow-down" }}
      >
        Deploying, preview branches, team seats and database transfer cost nothing. Pooling, insights, Studio and the
        ORM are always included.
      </InfoCard>
    </div>
  );
}
