// Zero-dependency static preview server. Netlify Functions remain the only
// source of login, email and Blobs behavior in production.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { PUBLIC_ROUTES } from "../src/routes.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT || 8888);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".xml": "application/xml; charset=utf-8", ".txt": "text/plain; charset=utf-8" };
const xml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function originFor(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, "");
  const host = req.headers.host || `localhost:${port}`;
  const protocol = req.headers["x-forwarded-proto"] || "http";
  return `${protocol}://${host}`;
}

function sitemap(origin) {
  const entries = PUBLIC_ROUTES.flatMap((basePath) => [{ basePath, path: basePath }, { basePath, path: `${basePath}?lang=hi` }]);
  const urls = entries.map(({ basePath, path }) => {
    const alternates = ["en", "hi", "x-default"].map((lang) => {
      const alternate = lang === "hi" ? `${basePath}?lang=hi` : basePath;
      return `<xhtml:link rel="alternate" hreflang="${lang}" href="${xml(origin + alternate)}"/>`;
    }).join("");
    return `<url><loc>${xml(origin + path)}</loc><lastmod>2026-12-24</lastmod>${alternates}</url>`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  if (url.pathname.startsWith("/api/")) {
    res.writeHead(503, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify({ error: "This local preview does not run Netlify Functions. Deploy to Netlify to use login, email and saved data." }));
    return;
  }
  if (url.pathname === "/sitemap.xml") {
    res.writeHead(200, { "Content-Type": types[".xml"], "Cache-Control": "no-store" });
    res.end(sitemap(originFor(req)));
    return;
  }
  if (url.pathname === "/robots.txt") {
    res.writeHead(200, { "Content-Type": types[".txt"], "Cache-Control": "no-store" });
    res.end(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /owner.html\n\nSitemap: ${originFor(req)}/sitemap.xml\n`);
    return;
  }
  try {
    let pathname;
    try { pathname = decodeURIComponent(url.pathname); } catch { pathname = "/"; }
    let relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
    if (pathname !== "/" && pathname.endsWith("/")) relative += "index.html";
    let file = resolve(root, relative);
    if (file !== root && !file.startsWith(root + sep)) {
      res.writeHead(403); res.end("Forbidden"); return;
    }
    let info = await stat(file).catch(() => null);
    if (info?.isDirectory()) { file = resolve(file, "index.html"); info = await stat(file).catch(() => null); }
    if (!info?.isFile()) {
      const notFound = await readFile(resolve(root, "404.html")).catch(() => null);
      res.writeHead(404, { "Content-Type": types[".html"] });
      res.end(notFound || "Not found");
      return;
    }
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "X-Content-Type-Options": "nosniff", "Cache-Control": extname(file) === ".html" ? "no-store" : "public, max-age=300" });
    res.end(body);
  } catch (error) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Preview server error");
  }
});

server.listen(port, "0.0.0.0", () => console.log(`Cubic preview: http://0.0.0.0:${port}`));
