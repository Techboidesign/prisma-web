import { cx } from "@/lib/cx";
import type { LinkTarget } from "@/lib/links";
import { Button } from "./button";
import { Ticks } from "./ticks";

type PlanCardProps = {
  name: string;
  /** Who it is for. */
  text: string;
  price: number;
  action: string;
  to: LinkTarget;
  features: string[];
  /** The plan you recommend. */
  popular?: boolean;
};

export function PlanCard({ name, text, price, action, to, features, popular }: PlanCardProps) {
  return (
    <article className={cx("card plan", popular && "plan--popular")}>
      <div className="card__head card__head--spread">
        <h3 className="eyebrow eyebrow--plain">{name}</h3>
        {popular && <span className="tag tag--solid">Popular</span>}
      </div>
      <p className="small">{text}</p>
      <p className="plan__price">
        <span className="plan__amount">${price}</span> /month
      </p>
      <Button to={to} icon={null} block>
        {action}
      </Button>
      <Ticks items={features} className="ticks--small plan__list" />
    </article>
  );
}
