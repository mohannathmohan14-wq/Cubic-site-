import { copyFile, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildAll, layout } from "../src/site.js";
import { ownerLayout } from "../src/owner-page.js";
import { PUBLIC_ROUTES } from "../src/routes.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// Only remove known generated route directories; never touch source, assets,
// the repository root, or .git. This prevents stale pages after content edits.
const generatedDirectories = ["about", "blog", "contact", "portfolio", "pricing", "privacy", "products", "services", "terms", "videos"];
await Promise.all(generatedDirectories.map((directory) => rm(resolve(root, directory), { recursive: true, force: true })));
const pages = buildAll().filter(Boolean);
const actualRoutes = pages.map((page) => page.path).sort();
const expectedRoutes = [...PUBLIC_ROUTES].sort();
if (JSON.stringify(actualRoutes) !== JSON.stringify(expectedRoutes)) {
  throw new Error(`Route manifest mismatch.\nBuilt: ${actualRoutes.join(", ")}\nExpected: ${expectedRoutes.join(", ")}`);
}

async function output(relative, content) {
  const destination = resolve(root, relative);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, content, "utf8");
}

const cleanHtml = (html) => html.replace(/[ \t]+$/gm, "");
for (const page of pages) {
  const relative = page.path === "/" ? "index.html" : `${page.path.replace(/^\/+|\/+$/g, "")}/index.html`;
  await output(relative, cleanHtml(layout(page)));
}

await output("owner.html", cleanHtml(ownerLayout()));
for (const name of ["app.js", "theme.css", "owner.js", "owner.css"]) {
  await copyFile(resolve(root, "src", name), resolve(root, name));
}
for (const name of ["favicon.svg", "favicon.ico", "favicon-16x16.png", "favicon-32x32.png", "apple-touch-icon.png"]) {
  await copyFile(resolve(root, "src", "icons", name), resolve(root, name));
}

console.log(`Built ${pages.length} public pages plus owner.html.`);
console.log("Routes:", PUBLIC_ROUTES.join(" "));
