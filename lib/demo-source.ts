import { readFileSync } from "node:fs";
import { join } from "node:path";

// Reads a demo file while the pages are built, so what a page shows as source is what it draws

const read = (demo: string) => readFileSync(join(process.cwd(), "components/demos", `${demo}.tsx`), "utf8");

const dedent = (code: string) => {
  const indents = code
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => line.length - line.trimStart().length);
  const smallest = Math.min(...indents);
  return code
    .split("\n")
    .map((line) => line.slice(smallest))
    .join("\n");
};

/** The JSX that the default export returns. */
export function demoSource(demo: string): string {
  const file = read(demo);
  const body = file.slice(file.indexOf("export default"));
  const block =
    body.match(/\n {2}return \(\n([\s\S]*?)\n {2}\);/)?.[1] ?? body.match(/\n {2}return ([\s\S]*?);\n/)?.[1];
  return block ? dedent(block) : file.trim();
}

const pascal = (name: string) => name.replace(/(^|[^a-zA-Z0-9])([a-zA-Z0-9])/g, (_, __, c: string) => c.toUpperCase());

/** The component a demo is about, read from its imports: the one with the same name, or else the first real one. */
export function demoComponent(demo: string, name: string) {
  const imports = [...read(demo).matchAll(/import \{([^}]+)\} from "@\/(components\/(?!demos)[^"]+)";/g)].flatMap(
    ([, names, path]) =>
      names
        .split(",")
        .map((part) => part.trim())
        .filter((part) => /^[A-Z][a-z]/.test(part))
        .map((part) => ({ name: part, file: `${path}.tsx` })),
  );
  const helpers = ["Icon", "Wire"];
  return (
    imports.find((found) => found.name === pascal(name)) ??
    imports.find((found) => found.file.endsWith(`/${demo}.tsx`) && !helpers.includes(found.name)) ??
    imports.find((found) => !helpers.includes(found.name))
  );
}
