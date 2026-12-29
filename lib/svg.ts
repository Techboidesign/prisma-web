import { readFileSync } from "node:fs";
import { join } from "node:path";
import * as brands from "simple-icons";

// Reads drawings from disk while the pages are built. Server only: nothing here reaches the browser.
export type Drawing = { attributes: Record<string, string>; inner: string };

const camel = (name: string) =>
  /^(aria|data)-/.test(name) ? name : name.replace(/[-:](\w)/g, (_, c: string) => c.toUpperCase());

export function parseSvg(source: string): Drawing {
  const [, head, inner] = source.trim().match(/^<svg([^>]*)>([\s\S]*)<\/svg>$/)!;
  const attributes: Drawing["attributes"] = {};
  for (const [, name, value] of head.matchAll(/([\w:-]+)="([^"]*)"/g)) {
    if (name !== "xmlns") attributes[name === "class" ? "className" : camel(name)] = value;
  }
  return { attributes, inner };
}

const icons = new Map<string, Drawing>();
export function phosphor(name: string, weight = "regular"): Drawing {
  const file = weight === "regular" ? name : `${name}-${weight}`;
  if (!icons.has(file)) {
    const path = join(process.cwd(), "node_modules/@phosphor-icons/core/assets", weight, `${file}.svg`);
    icons.set(file, parseSvg(readFileSync(path, "utf8")));
  }
  return icons.get(file)!;
}

type Brand = { path: string; hex: string };
export function brand(name: string): Brand {
  const found = (brands as unknown as Record<string, Brand>)[`si${name}`];
  if (!found) throw new Error(`No brand logo called ${name}`);
  return found;
}

// Two copies of one drawing on a page may not share gradient ids
export const withOwnIds = (inner: string, key: string) =>
  inner
    .replace(/ id="([^"]+)"/g, ` id="${key}$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${key}$1)`)
    .replace(/href="#([^"]+)"/g, `href="#${key}$1"`);
