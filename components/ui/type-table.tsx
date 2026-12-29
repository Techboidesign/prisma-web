import { Fragment, type ReactNode } from "react";
import { Icon } from "./icon";

export type TypeRow = {
  name: string;
  type: string;
  description: ReactNode;
  details?: [term: string, value: ReactNode][];
};

/** Props and options. A row shows name and type, and opens for the details. */
export function TypeTable({ rows }: { rows: TypeRow[] }) {
  return (
    <div className="accordion-group">
      {rows.map(({ name, type, description, details }) => (
        <details className="accordion" key={name}>
          <summary className="accordion__title type-row">
            <code className="t-ok">{name}</code>
            <code className="type-row__type">{type}</code>
            <Icon name="caret-down" />
          </summary>
          <div className="accordion__body">
            <p>{description}</p>
            {details && (
              <dl className="type-facts">
                {details.map(([term, value]) => (
                  <Fragment key={term}>
                    <dt>{term}</dt>
                    <dd>{value}</dd>
                  </Fragment>
                ))}
              </dl>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
