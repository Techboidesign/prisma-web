// Builds the whole site into dist/: copies static/, then writes one HTML file per page.
// The pages are written twice, because the design system reads the finished pages to say where each component is used.
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
fs.rmSync(path.join(root, "dist"), { recursive: true, force: true });
fs.cpSync(path.join(root, "static"), path.join(root, "dist"), { recursive: true });
for (const stdio of ["ignore", "inherit"]) execFileSync(process.execPath, [path.join(root, "src/build.cjs")], { stdio: ["ignore", stdio, "inherit"] });
