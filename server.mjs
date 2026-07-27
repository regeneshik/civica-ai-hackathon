import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, join, normalize } from "node:path";

const root = join(process.cwd(), "site");
const port = Number(process.env.PORT || 4173);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg"
};

function resolvePath(url) {
  const clean = decodeURIComponent(url.split("?")[0]);
  const requested = clean === "/" ? "/index.html" : clean;
  const full = normalize(join(root, requested));
  if (!full.startsWith(root)) return null;
  return full;
}

createServer((req, res) => {
  const full = resolvePath(req.url || "/");
  if (!full) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  try {
    const stats = statSync(full);
    if (!stats.isFile()) throw new Error("not a file");
    res.writeHead(200, { "Content-Type": types[extname(full)] || "application/octet-stream" });
    createReadStream(full).pipe(res);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}).listen(port, () => {
  console.log(`DataTrust.Berlin site running at http://localhost:${port}`);
});
