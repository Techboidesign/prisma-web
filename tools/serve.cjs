// A small local server for dist/, so the site runs without installing anything else. Usage: npm start
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "../dist");
const port = Number(process.env.PORT ?? 3000);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".woff2": "font/woff2" };

http.createServer((request, response) => {
  const name = path.normalize(decodeURIComponent(new URL(request.url, "http://localhost").pathname));
  let file = path.join(root, name.endsWith("/") ? `${name}index.html` : name);
  if (!path.extname(file)) file += ".html";
  const found = file.startsWith(root + path.sep) && fs.existsSync(file);
  if (!found) file = path.join(root, "404.html");
  response.writeHead(found ? 200 : 404, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
  fs.createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
