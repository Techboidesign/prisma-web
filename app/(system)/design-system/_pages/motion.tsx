import type { ReactNode } from "react";
import { Callout, DocText } from "@/components/docs/doc-content";
import { dark } from "@/lib/design-tokens";
import { Code, SpecTable } from "../_components/spec-table";

export const toc: string[] = [];

const TOKENS = [
  ["--duration-fast", "Hover, colour, copy"],
  ["--duration-base", "Menus, accordions, tabs"],
  ["--duration-slow", "The longest answer to a click"],
  ["--ease-out", "Anything that arrives"],
  ["--stagger", "Gap between items in a list"],
  ["--reveal-rise", "Blocks that appear on scroll"],
  ["--illo", "One part of an illustration"],
  ["--illo-draw", "A whole drawing"],
  ["--loop-marquee", "One round of a logo roll"],
];

const PATTERNS: [pattern: string, how: ReactNode, script: string][] = [
  [".reveal", "Fades and rises 24px once, only for blocks below the fold", "page-effects.tsx"],
  [
    "data-live",
    <>
      Plays an intro when the block arrives on screen, rewinds when it leaves and plays again when you come back.
      Children read <Code>--intro</Code> and <Code>--loop</Code>
    </>,
    "page-effects.tsx",
  ],
  [".disc", "Databases build disc by disc", "None, CSS"],
  [
    ".marquee",
    "The list is printed twice and moves by exactly its own width, so there is no gap. Slows to a quarter on hover and focus",
    "page-effects.tsx",
  ],
  [".step", "A step holds in the middle of the screen while its line grows, then fades", "None, CSS"],
  ["data-press", "A click closes the machine, sends a wave outwards and opens it again", "page-effects.tsx"],
  ["data-prism", "The WebGL prism behind the homepage headline", "lib/canvas/prism.ts"],
  [".typed", "Letters appear one after another. Screen readers get the full sentence", "None, CSS"],
];

export function Body() {
  return (
    <>
      <DocText>
        Motion that answers a click is at most 300ms. Pictures may take longer, because nobody waits for them.
      </DocText>
      <SpecTable
        head={["Token", "Value", "Use"]}
        rows={TOKENS.map(([token, use]) => [<Code>{token}</Code>, <code>{dark[token]}</code>, use])}
      />
      <SpecTable
        head={["Pattern", "How", "Script"]}
        rows={PATTERNS.map(([pattern, how, script]) => [<Code>{pattern}</Code>, how, script])}
      />
      <Callout title="Reduced motion and pause" icon="pause">
        Movement only exists inside <Code>prefers-reduced-motion: no-preference</Code>. Without it, every picture shows
        its finished state. The Pause motion button in the footer stops all loops on every page (WCAG 2.2.2).
      </Callout>
    </>
  );
}
