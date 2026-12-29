import { DocHeading, DocText } from "@/components/docs/doc-content";
import { Button } from "@/components/ui/button";
import { vars } from "@/lib/cx";
import { colour, contrast, dark, light } from "@/lib/design-tokens";
import { Code, SpecTable } from "../_components/spec-table";

export const toc = ["Scales", "Roles", "Contrast", "Themes and the ORM accent"];

const SCALES = ["teal", "indigo", "gray"];
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const ROLES = [
  ["--color-background-default", "Page background"],
  ["--color-background-default-deep", "The darkest box: where you type or paste a prompt"],
  ["--color-background-neutral-weaker", "Code blocks, frames, quotes"],
  ["--color-background-neutral-weak", "Hover on rows"],
  ["--color-background-neutral", "Secondary button"],
  ["--color-foreground-neutral", "Text and headings"],
  ["--color-foreground-neutral-weak", "Body copy next to a heading"],
  ["--color-foreground-neutral-weaker", "Notes and labels"],
  ["--color-stroke-neutral", "Borders"],
  ["--color-stroke-neutral-strong", "Borders on controls"],
  ["--color-accent", "Links, icons, primary button"],
  ["--color-accent-reverse", "Text on the primary button"],
  ["--color-accent-surface", "Icon tiles, tags, glows"],
  ["--color-accent-stroke", "Borders on accent surfaces"],
];

const PAIRS = [
  ["--color-foreground-neutral", "--color-background-default"],
  ["--color-foreground-neutral-weak", "--color-background-default"],
  ["--color-foreground-neutral-weaker", "--color-background-default"],
  ["--color-accent", "--color-background-default"],
  ["--color-accent-reverse", "--color-accent"],
  ["--color-accent", "--color-accent-surface"],
];

const THEMES = [
  { theme: "dark", eyebrow: "Prisma", title: "Dark, the default" },
  { theme: "light", eyebrow: "Prisma", title: "Light" },
  { theme: "dark", product: "orm", eyebrow: "Prisma ORM", title: "Dark, ORM accent" },
];

const Swatch = ({ value }: { value: string }) => (
  <>
    <span className="swatch" style={vars({ swatch: value })} />
    <code>{value}</code>
  </>
);

export function Body() {
  return (
    <>
      <DocText>
        Pages never use a raw colour. They use a role, and the theme decides the value. A token has the name of its
        Figma variable: <Code>--color-background-neutral</Code> in CSS, <Code>bg-background-neutral</Code> as a Tailwind
        utility.
      </DocText>
      <DocHeading>Scales</DocHeading>
      {SCALES.map((scale) => (
        <div className="ramp" role="img" aria-label={`${scale} scale, 50 to 950`} key={scale}>
          {STEPS.map((step) => (
            <span className="ramp__step" style={vars({ swatch: `var(--color-${scale}-${step})` })} key={step}>
              <span className="ramp__name">{step}</span>
            </span>
          ))}
        </div>
      ))}
      <DocHeading>Roles</DocHeading>
      <SpecTable
        head={["Token", "Use", "Dark", "Light"]}
        rows={ROLES.map(([token, use]) => [
          <Code>{token}</Code>,
          use,
          <Swatch value={colour(token, dark)} />,
          <Swatch value={colour(token, light)} />,
        ])}
      />
      <DocHeading>Contrast</DocHeading>
      <DocText>
        Text needs at least 4.5:1 against its background (WCAG AA). These are calculated from the tokens.
      </DocText>
      <SpecTable
        head={["Text on background", "Dark", "Light"]}
        rows={PAIRS.map(([text, background]) => [
          <>
            <Code>{text}</Code> on <Code>{background}</Code>
          </>,
          contrast(text, background, dark),
          contrast(text, background, light),
        ])}
      />
      <DocHeading>Themes and the ORM accent</DocHeading>
      <DocText>
        Two attributes on <Code>{"<html>"}</Code> change everything. <Code>data-theme</Code> is dark, light or system.{" "}
        <Code>{'data-product="orm"'}</Code> swaps teal for indigo, and only the Prisma ORM page sets it.
      </DocText>
      <div className="theme-pair">
        {THEMES.map(({ theme, product, eyebrow, title }) => (
          <div className="theme-pair__item" data-theme={theme} data-product={product} key={title}>
            <p className="eyebrow">{eyebrow}</p>
            <p className="heading">{title}</p>
            <p className="small">Same markup, other values.</p>
            <Button to="#themes-and-the-orm-accent">Get started</Button>
          </div>
        ))}
      </div>
    </>
  );
}
