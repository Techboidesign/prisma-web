import type { ReactNode } from "react";
import { Icon } from "./icon";

type AccordionProps = { items: [question: ReactNode, answer: ReactNode][]; name: string; open?: number };

/** Questions with one answer open at a time. The browser does the work, `name` ties the group together. */
export function Accordion({ items, name, open }: AccordionProps) {
  return (
    <div className="accordion-group reveal">
      {items.map(([question, answer], i) => (
        <details className="accordion" name={name} open={i === open} key={i}>
          <summary className="accordion__title">
            {question}
            <Icon name="caret-down" />
          </summary>
          <div className="accordion__body">{answer}</div>
        </details>
      ))}
    </div>
  );
}
