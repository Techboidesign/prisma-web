import type { ReactNode } from "react";
import { DocHeading, DocText } from "@/components/docs/doc-content";
import { Code, SpecTable } from "../_components/spec-table";

export const toc = ["Line breaks"];

const LARGE = "Real Postgres";
const BODY = "Build, test and ship faster";

const STYLES: [className: string, sample: string, font: ReactNode][] = [
  ["display", LARGE, <>Mona Sans 900 wide, <Code>--text-display</Code></>],
  ["title", LARGE, <>Mona Sans 900 wide, <Code>--text-title</Code></>],
  ["heading heading--lg", LARGE, <>Mona Sans 700, 24px (<Code>text-2xl</Code>)</>],
  ["heading", LARGE, <>Mona Sans 700, 20px (<Code>text-xl</Code>)</>],
  ["subtitle", BODY, <>Inter 400, <Code>--text-subtitle</Code></>],
  ["copy", BODY, <>Inter 400, 16px (<Code>text-base</Code>), 65 characters wide</>],
  ["small", BODY, <>Inter 400, 14px (<Code>text-sm</Code>)</>],
  ["note", "Free to get started", <>Inter 400, 12px (<Code>text-xs</Code>)</>],
  ["eyebrow", "Prisma Postgres", "Mona Sans 800 wide, 16px"],
  ["eyebrow eyebrow--mono", "Features", "JetBrains Mono 500, 12px"],
]; // prettier-ignore

export function Body() {
  return (
    <>
      <SpecTable
        head={["Class", "Sample", "Font and size"]}
        rows={STYLES.map(([className, sample, font]) => [
          <Code>{className}</Code>,
          <span className={/^(display|title)$/.test(className) ? `${className} spec__sample` : className}>
            {sample}
          </span>,
          font,
        ])}
      />
      <DocText>
        Display sizes grow with the screen through <Code>clamp()</Code>, so there is no font size inside a media query.
        One <Code>h1</Code> per page, with the <Code>display</Code> class.
      </DocText>
      <DocHeading>Line breaks</DocHeading>
      <DocText>
        No line ends on a single word. Headings and short copy use <Code>text-wrap: balance</Code>, longer text uses{" "}
        <Code>text-wrap: pretty</Code>. Never add a <Code>br</Code> to fix one screen size.
      </DocText>
    </>
  );
}
