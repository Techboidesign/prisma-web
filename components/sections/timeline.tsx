import type { ReactNode } from "react";
import { IconTile } from "../ui/icon";

export type TimelineStep = { icon: string; title: string; text: ReactNode; art: ReactNode; more?: ReactNode };

/** Steps on a line. Each one stays in place while it is read, CSS scroll timelines light it up. */
export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="timeline">
      {steps.map(({ icon, title, text, art, more }) => (
        <li className="step" key={title}>
          <div className="step__stick">
            <IconTile icon={icon} className="step__node" />
            <div className="step__text">
              <h3 className="heading heading--lg">{title}</h3>
              <p className="copy">{text}</p>
              {more}
            </div>
            <div className="step__art">{art}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}
