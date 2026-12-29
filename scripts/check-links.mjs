// Every link, picture, font and #anchor in out/ has to exist. Run after a build.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const pages = readdirSync(OUT, { recursive: true }).filter((file) => file.endsWith(".html"));
const read = (file) => readFileSync(join(OUT, file), "utf8");
const problems = [];

const fileOf = (path) => {
  if (path === "/") return "index.html";
  const file = path.slice(1);
  return [file, `${file}.html`].find((name) => existsSync(join(OUT, name)) && /\.\w+$/.test(name));
};

for (const page of pages) {
  const html = read(page);
  for (const [, address] of html.matchAll(/(?:href|src)="((?:\/|#)[^"]*)"/g)) {
    const [path, anchor] = address.replaceAll("&amp;", "&").split("#");
    const file = path ? fileOf(path.split("?")[0]) : page;
    if (!file) problems.push(`${page}: ${address} does not exist`);
    else if (anchor && file.endsWith(".html") && !read(file).includes(`id="${anchor}"`)) {
      problems.push(`${page}: nothing on ${file} has the id ${anchor}`);
    }
  }
}

console.log(problems.length ? [...new Set(problems)].join("\n") : `${pages.length} pages, no broken links`);
process.exitCode = problems.length ? 1 : 0;
