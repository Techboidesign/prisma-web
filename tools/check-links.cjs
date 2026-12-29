// Checks that every internal link, script, style and image on the built pages exists, anchors included
const fs = require("node:fs");
const path = require("node:path");

const dist = path.join(__dirname, "../dist");
const pages = Object.fromEntries(fs.readdirSync(dist).filter((f) => f.endsWith(".html")).map((f) => [f, fs.readFileSync(path.join(dist, f), "utf8")]));
const ids = Object.fromEntries(Object.entries(pages).map(([f, html]) => [f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const allowed = new Set(["design-system.html #example"]); // sample code on the design system page, not a real link
const broken = new Set();

for (const [page, html] of Object.entries(pages)) {
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:|\/\/)/.test(link)) continue;
    const [address, anchor] = link.split("#");
    const target = address.split("?")[0].replace(/^\//, "") || (address.startsWith("/") ? "index.html" : page);
    const missing = !fs.existsSync(path.join(dist, target)) || (anchor && ids[target] && !ids[target].has(anchor));
    if (missing && !allowed.has(`${page} ${link}`)) broken.add(`${page}: ${link}`);
  }
}
console.log(`${Object.keys(pages).length} pages checked, ${broken.size} broken links`);
for (const line of broken) console.log(`  ${line}`);
process.exitCode = broken.size ? 1 : 0;
