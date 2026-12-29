// Reads styles/theme.css while the pages are built, so the token pages can't drift from the code
import { readFileSync } from "node:fs";
import { join } from "node:path";

type Tokens = Record<string, string>;

const css = readFileSync(join(process.cwd(), "styles/theme.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

const block = (selector: RegExp): Tokens =>
  Object.fromEntries(
    [...css.match(selector)![1].matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]),
  );

const theme = block(/@theme static \{([\s\S]*?)\n\}/);
const root = block(/\n:root \{([\s\S]*?)\n\}/);

/** Every token as dark, the default, sees it. */
export const dark: Tokens = { ...theme, ...root };
export const light: Tokens = { ...dark, ...block(/\n\[data-theme="light"\][^{\n]*\{([\s\S]*?)\n\}/) };

/** The value of a colour token, with var() followed to the primitive. */
export function colour(token: string, tokens: Tokens): string {
  const value = tokens[token];
  const reference = /^var\((--[\w-]+)\)$/.exec(value)?.[1];
  return reference ? colour(reference, tokens) : value;
}

const luminance = (hex: string) => {
  const [red, green, blue] = hex
    .slice(1)
    .match(/../g)!
    .map((pair) => parseInt(pair, 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** WCAG contrast between two colour tokens. */
export function contrast(text: string, background: string, tokens: Tokens) {
  const [high, low] = [text, background].map((token) => luminance(colour(token, tokens))).sort((a, b) => b - a);
  return `${((high + 0.05) / (low + 0.05)).toFixed(1)}:1`;
}
