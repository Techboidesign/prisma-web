// Writes content/used-on.json: on which pages of the website each component class is used.
// It reads the built pages, so nothing is typed in by hand. Run it after `npm run build` when a component moved.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { format } from "prettier";

const PAGES = ["home", "postgres", "orm", "compute", "mcp", "studio", "pricing", "about", "careers", "support", "stack", "docs"]; // prettier-ignore

const catalog = readdirSync("content/catalog")
  .filter((file) => file.endsWith(".tsx"))
  .map((file) => readFileSync(`content/catalog/${file}`, "utf8"))
  .join("\n");
const classNames = [...new Set([...catalog.matchAll(/className: "([\w-]+)"/g)].map((match) => match[1]))].sort();

// Only class attributes in the markup count, not the data Next.js repeats in its scripts
const built = PAGES.map((page) => {
  const html = readFileSync(`out/${page === "home" ? "index" : page}.html`, "utf8").replace(
    /<script[\s\S]*?<\/script>/g,
    "",
  );
  const classes = new Set([...html.matchAll(/ class="([^"]*)"/g)].flatMap((match) => match[1].split(/\s+/)));
  return [page, classes];
});

const usedOn = Object.fromEntries(
  classNames.map((name) => [name, built.filter(([, classes]) => classes.has(name)).map(([page]) => page)]),
);
const json = await format(JSON.stringify(usedOn, null, 2), { parser: "json", printWidth: 120 });
writeFileSync("content/used-on.json", json);
console.log(`used-on: ${classNames.length} classes on ${PAGES.length} pages`);
