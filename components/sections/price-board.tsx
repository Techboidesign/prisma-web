import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { PLANS, type Plan } from "@/lib/pricing";
import { Icon } from "../ui/icon";
import { SegmentedControl } from "../ui/tabs";

/** A name, a value for every plan (or your own cells) and, when the name needs it, a note under it. */
export type BoardRow = [name: string, values: string[] | ReactNode, note?: string];
export type BoardGroup = [title: string, rows: BoardRow[]];

function Value({ value }: { value: string }) {
  if (value === "yes") {
    return (
      <span className="compare__yes">
        <Icon name="check" />
        <span className="visually-hidden">Included</span>
      </span>
    );
  }
  return /^(No |None|Not )/.test(value) ? <span className="board__none">{value}</span> : value;
}

const planClass = (element: "board__cell" | "board__plan", plan: Plan) =>
  cx(element, plan.popular && `${element}--lit`);

type PriceBoardProps = {
  /** Name of the radio group that picks the plan on small screens. Unique on the page. */
  name: string;
  corner?: ReactNode;
  head: (plan: Plan) => ReactNode;
  groups: BoardGroup[];
  className?: string;
};

/** A table of plans. On a phone one plan shows at a time, picked with the switch above it. CSS does the rest. */
export function PriceBoard({ name, corner, head, groups, className }: PriceBoardProps) {
  return (
    <div className={cx("board", className)}>
      <SegmentedControl
        name={name}
        options={PLANS.map((plan) => [plan.id, plan.name])}
        label="Plan to show"
        className="segmented-control--fill board__switch"
      />
      <table className="board__table">
        <thead className="board__head">
          <tr className="board__row">
            <td className="board__corner">{corner}</td>
            {PLANS.map((plan) => (
              <th className={planClass("board__plan", plan)} scope="col" data-plan={plan.id} key={plan.id}>
                {head(plan)}
              </th>
            ))}
          </tr>
        </thead>
        {groups.map(([title, rows]) => (
          <tbody className="board__group" key={title}>
            <tr className="board__row">
              <th className="board__title" colSpan={5} scope="colgroup">
                {title}
              </th>
            </tr>
            {rows.map(([rowName, values, note]) => (
              <tr className="board__row" key={rowName}>
                <th className="board__name" scope="row">
                  {rowName}
                  {note && <span className="board__note">{note}</span>}
                </th>
                {Array.isArray(values)
                  ? PLANS.map((plan, i) => (
                      <td className={planClass("board__cell", plan)} data-plan={plan.id} key={plan.id}>
                        <Value value={values[i] as string} />
                      </td>
                    ))
                  : values}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

/** The column head of a compact board: the plan and its price on one line each. */
export const planSummary = ({ name, price }: Plan) => (
  <>
    <span className="eyebrow eyebrow--plain">{name}</span>
    <span className="board__price">${price} /month</span>
  </>
);

/** A short board, as the design system shows it. */
export function SampleBoard() {
  return (
    <PriceBoard
      name="sample-plan"
      head={planSummary}
      groups={[
        [
          "Prisma Compute",
          [
            ["Requests included", ["1M", "5M", "20M", "100M"]],
            ["Databases", ["50", "1,000", "1,000", "1,000"]],
            ["Spend limits", ["Fixed at $0", "yes", "yes", "yes"]],
          ],
        ],
      ]}
    />
  );
}
