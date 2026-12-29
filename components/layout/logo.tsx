import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { SVGProps } from "react";
import { parseSvg } from "@/lib/svg";

const { inner } = parseSvg(readFileSync(join(process.cwd(), "lib/art/logo-dark.svg"), "utf8"));
const shapes = inner.replace(/fill="#[^"]+"/g, "");
const prism = inner.match(/ d="([^"]+)"/)![1];

/** The drawing of the logo, once per page. Every <Logo> points to it, so its long outlines are not repeated. */
export function LogoShape() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <symbol id="prisma-logo" viewBox="0 0 203 64" dangerouslySetInnerHTML={{ __html: shapes }} />
    </svg>
  );
}

/** The Prisma logo with its name, in the text colour. */
export function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 203 64" fill="currentColor">
      <use href="#prisma-logo" />
    </svg>
  );
}

/** Only the prism. */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" {...props} viewBox="0 0 53 64">
      <path fill="currentColor" fillRule="evenodd" d={prism} />
    </svg>
  );
}
