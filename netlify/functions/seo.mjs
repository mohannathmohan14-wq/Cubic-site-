// Domain-aware sitemap and robots.txt. The route manifest is shared with the
// static build, so a new page cannot silently disappear from the sitemap.
import { PUBLIC_ROUTES, BUILD_DATE } from "../../src/routes.js";

const HREFLANGS = ["en", "hi", "x-default"];
const xml = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
const hindiUrl = (path) => `${path}?lang=hi`;

export default async (req) => {
  const url = new URL(req.url);
  const forwarded = req.headers.get("x-forwarded-host") || req.headers.get("host") || url.host;
  let origin = (process.env.SITE_URL || "").trim().replace(/\/+$/, "");
  if (!/^https?:\/\//i.test(origin)) origin = `https://${forwarded.split(",")[0].trim()}`;
  const isSitemap = url.pathname.endsWith("sitemap.xml") || url.searchParams.get("f") === "sitemap";

  if (isSitemap) {
    // Include both language URLs. Each entry points back to the same English,
    // Hindi and x-default cluster, making the alternates bidirectional.
    const entries = PUBLIC_ROUTES.flatMap((basePath) => [
      { basePath, path: basePath },
      { basePath, path: hindiUrl(basePath) },
    ]);
    const urls = entries.map(({ basePath, path }) => {
      const loc = `${origin}${path}`;
      const alternates = HREFLANGS.map((hreflang) => {
        const alternatePath = hreflang === "hi" ? hindiUrl(basePath) : basePath;
        return `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${xml(`${origin}${alternatePath}`)}"/>`;
      }).join("\n");
      return `  <url>\n    <loc>${xml(loc)}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n${alternates}\n  </url>`;
    }).join("\n");
    const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
    return new Response(body, {
      headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
    });
  }

  const body = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /owner.html\n\nSitemap: ${origin}/sitemap.xml\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
};
