import { cx } from "@/lib/cx";
import { Icon } from "./icon";

export type ProgressStep = { title: string; done?: boolean; current?: boolean };

/** Progress through a task with a clear end. `row` puts the steps side by side from md. */
export function Steps({ steps, row }: { steps: ProgressStep[]; row?: boolean }) {
  return (
    <ol className={cx("steps", row && "steps--row")}>
      {steps.map(({ title, done, current }) => (
        <li
          className={cx("steps__item", done && "steps__item--done")}
          aria-current={current ? "step" : undefined}
          key={title}
        >
          <span className="steps__mark">{done && <Icon name="check" weight="bold" />}</span>
          {title}
        </li>
      ))}
    </ol>
  );
}
