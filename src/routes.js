// Public route manifest shared by the static build and the SEO function.
// Keeping one list prevents the sitemap from drifting away from real pages.
import { SERVICE_PAGES, PRODUCTS, POSTS } from "./content.js";

export const BUILD_DATE = "2026-12-24";

export const PUBLIC_ROUTES = [
  "/",
  "/services/",
  ...Object.keys(SERVICE_PAGES).map((slug) => `/services/${slug}/`),
  "/products/",
  ...PRODUCTS.map((product) => `/products/${product.slug}/`),
  "/portfolio/",
  "/pricing/",
  "/about/",
  "/contact/",
  "/videos/",
  "/blog/",
  ...POSTS.map((post) => `/blog/${post.slug}/`),
  "/privacy/",
  "/terms/",
];

