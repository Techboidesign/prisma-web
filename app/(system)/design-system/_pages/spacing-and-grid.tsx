import { DocText } from "@/components/docs/doc-content";
import { vars } from "@/lib/cx";
import { dark } from "@/lib/design-tokens";
import { Code, SpecTable } from "../_components/spec-table";

export const toc: string[] = [];

const STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16];
const pixels = (step: number) => `${step * parseFloat(dark["--spacing"]) * 16}px`;

const GRID = [
  ["Phone, from 320px", "4", "16px", "16px"],
  ["md, from 768px", "8", "24px", "32px"],
  ["lg, from 1024px", "12", "24px", "32px, content stops at 1200px"],
];

export function Body() {
  return (
    <>
      <DocText>
        Spacing is Tailwind&apos;s 4px scale: step 4 is <Code>--spacing(4)</Code> in CSS and <Code>gap-4</Code> or{" "}
        <Code>p-4</Code> as a utility. Section padding is the fluid token <Code>--spacing-section</Code>.
      </DocText>
      <div className="space-scale">
        {STEPS.map((step) => (
          <span className="space-scale__item" key={step}>
            <span className="space-scale__bar" style={vars({ size: `calc(var(--spacing) * ${step})` })} />
            <code>{step}</code>
            <span className="note">{pixels(step)}</span>
          </span>
        ))}
      </div>
      <SpecTable head={["Screen", "Columns", "Gap", "Side margin"]} rows={GRID} />
      <DocText>
        Every <Code>.section</Code> is that grid. Children span all columns unless they say otherwise, and{" "}
        <Code>.cards</Code> passes the same columns on with <Code>subgrid</Code>, so cards always line up with the page.
      </DocText>
      <div className="grid-demo" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span className="grid-demo__col" key={i} />
        ))}
      </div>
    </>
  );
}
