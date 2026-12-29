import type { CSSProperties } from "react";
import { DocHeading, DocText } from "@/components/docs/doc-content";
import { dark } from "@/lib/design-tokens";
import { Code } from "../_components/spec-table";

export const toc = ["Shadow, light and gradient"];

const RADII = [
  { name: "sm", use: "Inline code" },
  { name: "md", use: "Buttons, tags, inputs" },
  { name: "xl", use: "Cards, frames, video" },
  { name: "full", use: "Switches" },
];

const LIGHT: { name: string; style: CSSProperties; use: string }[] = [
  { name: "Elevation", style: { boxShadow: "var(--shadow-elevation)" }, use: "Dropdown, dialog, toast" },
  {
    name: "Glow",
    style: {
      borderColor: "var(--color-accent)",
      boxShadow: "0 0 32px -2px color-mix(in srgb,var(--color-accent) 60%,transparent)",
    },
    use: "The current timeline step",
  },
  {
    name: "Surface",
    style: {
      borderColor: "var(--color-accent-stroke)",
      background: "radial-gradient(120% 140% at 100% 0,var(--color-accent-surface),var(--color-background-default))",
    },
    use: "Callouts, feature panels",
  },
  {
    name: "Hero light",
    style: { background: "radial-gradient(90% 100% at 50% 0,var(--color-accent-surface),transparent 80%)" },
    use: "Top of a page",
  },
];

export function Body() {
  return (
    <>
      <div className="shape-row">
        {RADII.map(({ name, use }) => (
          <div className="shape-row__item" key={name}>
            <span className="shape-row__box" style={{ borderRadius: `var(--radius-${name})` }} />
            <Code>rounded-{name}</Code>
            <span className="note">
              {name === "full" ? "Round" : dark[`--radius-${name}`]}. {use}.
            </span>
          </div>
        ))}
      </div>
      <DocText>
        <Code>--line</Code> is 1px and is the only stroke width. Illustrations use{" "}
        <Code>vector-effect: non-scaling-stroke</Code>, so a drawing keeps 1px lines at any size.
      </DocText>
      <DocHeading>Shadow, light and gradient</DocHeading>
      <DocText>Depth comes from borders and light. A shadow is only for things that float over the page.</DocText>
      <div className="shape-row">
        {LIGHT.map(({ name, style, use }) => (
          <div className="shape-row__item" key={name}>
            <span className="shape-row__box" style={style} />
            <span className="small">{name}</span>
            <span className="note">{use}.</span>
          </div>
        ))}
      </div>
    </>
  );
}
