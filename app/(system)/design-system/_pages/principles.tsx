import { Callout } from "@/components/docs/doc-content";
import { Ticks } from "@/components/ui/ticks";
import { Code } from "../_components/spec-table";

export const toc: string[] = [];

const PRINCIPLES = [
  "Dark first. Light is a full theme, not an afterthought.",
  "One accent per page: teal for everything, indigo only on Prisma ORM.",
  "Borders instead of shadows, and every stroke is 1px.",
  "CSS before JavaScript. Pages read and work without scripts.",
  "Motion explains or guides. It is short, moves on one axis, and can be paused.",
  "Sentence case, plain words, no emoji.",
];

export function Body() {
  return (
    <>
      <Ticks className="docs__ticks" items={PRINCIPLES} />
      <Callout title="Where it comes from">
        Colour, type and radius values are copied one to one from the Eclipse repository (
        <Code>colors_and_type.css</Code>). The grid, breakpoints and motion tokens follow the Techboi web and motion
        rules. In code they live in <Code>styles/theme.css</Code> under Tailwind&apos;s names, so Figma and the site use
        one scale.
      </Callout>
    </>
  );
}
