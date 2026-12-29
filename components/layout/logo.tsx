import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { SVGProps } from "react";
import { parseSvg } from "@/lib/svg";

const { inner } = parseSvg(readFileSync(join(process.cwd(), "lib/art/logo-dark.svg"), "utf8"));
const shapes = inner.replace(/fill="#[^"]+"/g, "");
const prism = inner.match(/ d="([^"]+)"/)![1];

/** The Prisma logo with its name, in the text colour. */
export function Logo() {
  return (
    <svg aria-hidden="true" viewBox="0 0 203 64" fill="currentColor" dangerouslySetInnerHTML={{ __html: shapes }} />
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
