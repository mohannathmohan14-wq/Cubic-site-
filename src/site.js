// ============================================================================
// Cubic — render helpers + all page builders. Pure functions returning HTML
// strings. The build script writes each static route to its index.html.
// Bilingual content is rendered inline (both languages in the HTML) and the
// <html data-lang> attribute toggles which is visible. This keeps pages
// crawlable and avoids a heavy framework runtime (better performance).
// ============================================================================
import {
  BRAND, NAV, HERO, TRUST, SERVICES, SERVICE_PAGES, PRODUCTS, PROCESS,
  PRICING, FAQ, ABOUT, CONTACT, POSTS, FOOTER, VIDEO_CATEGORIES,
} from "./content.js";

const SITE_NAME = "Cubic";
const OG_IMAGE = "/og-image.png";
// Set SITE_URL at build time when a custom domain is used. The known Netlify
// address is only a fallback for structured data; runtime metadata follows the
// actual visit origin as well.
const SITE_ORIGIN = (process.env.SITE_URL || "https://cubic-site.netlify.app").trim().replace(/\/+$/, "");

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// Inline bilingual fragment.
export const bi = (en, hi) =>
  `<span class="bi"><span lang="en" data-lang="en">${esc(en)}</span>` +
  `<span lang="hi" data-lang="hi" hidden>${esc(hi)}</span></span>`;

// Attribute pair for inputs (placeholder / aria-label) applied by app.js.
export const biAttr = (en, hi) => `data-ph-en="${esc(en)}" data-ph-hi="${esc(hi)}"`;
// Options can contain text only; keep both labels as data and let app.js swap them.
export const bioption = (en, hi) => `<option value="${esc(en)}" data-en="${esc(en)}" data-hi="${esc(hi)}">${esc(en)}</option>`;

const whatsappHref = (msg) =>
  `https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;

// --- SEO runtime (domain-agnostic absolute canonical/OG) --------------------
const seoRuntime = (path) => `
<script>(function(){try{
  var p=${JSON.stringify(path)};var o=location.origin;
  var lang=new URLSearchParams(location.search).get('lang')==='hi'?'hi':'en';
  var suffix=lang==='hi'?'?lang=hi':'';
  function set(sel,attr,val){var e=document.querySelector(sel);if(e)e.setAttribute(attr,val);}
  set('link[rel="canonical"]','href',o+p+suffix);
  set('meta[property="og:url"]','content',o+p+suffix);
  set('meta[property="og:image"]','content',o+'${OG_IMAGE}');
  set('meta[name="twitter:image"]','content',o+'${OG_IMAGE}');
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(function(e){var h=e.getAttribute('hreflang');e.setAttribute('href',o+p+(h==='hi'?'?lang=hi':''));});
  var ld=document.querySelector('script[type="application/ld+json"]');
  if(ld){try{ld.textContent=ld.textContent.split(${JSON.stringify(SITE_ORIGIN)}).join(o);}catch(e){}}
}catch(e){}})();</script>`;

export function renderHead({ path, title, description, jsonld }) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Custom Website & Web App Development`;
  const desc = description || "Custom websites and web apps in Hindi & English. One-page sites from ₹5,000, business sites from ₹10,000, booking and billing apps from ₹15,000.";
  const canonical = `${SITE_ORIGIN}${path}`;
  const hindiCanonical = `${SITE_ORIGIN}${path}?lang=hi`;
  const image = `${SITE_ORIGIN}${OG_IMAGE}`;
  return `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#090512">
<meta name="color-scheme" content="dark light">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="canonical" href="${esc(canonical)}">
<link rel="alternate" hreflang="en" href="${esc(canonical)}">
<link rel="alternate" hreflang="hi" href="${esc(hindiCanonical)}">
<link rel="alternate" hreflang="x-default" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE_NAME}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${SITE_NAME} — personalised web development">
<meta property="og:locale" content="en_IN">
<meta property="og:locale:alternate" content="hi_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(image)}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png">
<link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;500;600;700&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;500;600;700&display=swap"></noscript>
<link rel="stylesheet" href="/theme.css">
${seoRuntime(path)}
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, "\\u003c")}</script>` : ""}`;
}

export function renderNav(active) {
  const links = NAV.map((n) => {
    const href = n.slug ? `/${n.slug}/` : "/";
    const cls = `nav-link${n.slug === active ? " active" : ""}`;
    return `<a class="${cls}" href="${href}">${bi(n.label.en, n.label.hi)}</a>`;
  }).join("");
  return `<header class="site-header" id="top">
  <div class="container nav-inner">
    <a class="brand" href="/" aria-label="${SITE_NAME} home">
      <svg viewBox="0 0 64 64" width="30" height="30" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#101012"></rect><g fill="none" stroke="#bdA3f2" stroke-width="2.5" stroke-linejoin="round"><path d="m32 10 19 11v22L32 54 13 43V21Z"/><path d="m13 21 19 11 19-11M32 32v22M22.5 15.5 42 27v11l-10 5.5-10-5.5V27l19.5-11.5"/></g></svg>
      <span>${SITE_NAME}<span class="brand-dot">.</span></span>
    </a>
    <nav class="nav" aria-label="Primary">
      <button class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="navLinks" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-links" id="navLinks">${links}
        <button class="icon-toggle" id="themeToggle" type="button" aria-label="Switch colour theme">Theme</button>
        <button class="lang-toggle" id="langToggle" type="button" aria-label="Switch language">EN / हिंदी</button>
        <a class="btn btn-primary nav-cta" href="/contact/">${bi("Start your project", "अपना प्रोजेक्ट शुरू करें")}</a>
      </div>
    </nav>
  </div>
</header>`;
}

export function renderFooter() {
  const groups = FOOTER.groups.map((g) => {
    const links = g.links.map((l) => `<li><a href="/${l.slug}/">${bi(l.label.en, l.label.hi)}</a></li>`).join("");
    return `<div class="footer-col"><h4>${bi(g.title.en, g.title.hi)}</h4><ul>${links}</ul></div>`;
  }).join("");
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="container footer-inner">
    <div class="footer-brand">
      <a class="brand" href="/"><span>${SITE_NAME}<span class="brand-dot">.</span></span></a>
      <p>${bi(FOOTER.note.en, FOOTER.note.hi)}</p>
      <div class="footer-contact">
        <a class="btn btn-ghost" href="${whatsappHref("Hi, I'd like a website")}" target="_blank" rel="noopener">WhatsApp</a>
        ${BRAND.email ? `<a class="btn btn-ghost" href="mailto:${esc(BRAND.email)}">Email</a>` : ""}
      </div>
    </div>
    ${groups}
  </div>
  <div class="container footer-bottom">
    <span>© ${year} ${SITE_NAME}. ${bi("All rights reserved.", "सर्वाधिकार सुरक्षित।")}</span>
    <a href="/privacy/">${bi("Privacy", "प्राइवेसी")}</a>
    <a href="/terms/">${bi("Terms", "नियम")}</a>
    <a href="/owner.html">${bi("Owner login", "ओनर लॉगिन")}</a>
  </div>
</footer>`;
}

// --- shared section blocks --------------------------------------------------
function ctaStrip() {
  return `<section class="section cta-strip" id="contact">
  <div class="container glass cta-card">
    <h2>${bi("Ready to grow your business online?", "अपना बिजनेस ऑनलाइन बढ़ाने को तैयार हैं?")}</h2>
    <p>${bi("Tell us your idea in simple words. We will suggest the simplest solution.", "अपना आइडिया साधारण शब्दों में बताएँ। हम सबसे साधारण समाधान सुझाएँगे।")}</p>
    <div class="cta-actions">
      <a class="btn btn-primary" href="/contact/">${bi("Start your project", "अपना प्रोजेक्ट शुरू करें")}</a>
      <a class="btn btn-ghost" href="${whatsappHref("Hi, I'd like a website")}" target="_blank" rel="noopener">${bi("Chat on WhatsApp", "WhatsApp पर बात करें")}</a>
    </div>
  </div>
</section>`;
}

function serviceCard(s) {
  const benefits = s.benefits.map((b) => `<li>${bi(b.en, b.hi)}</li>`).join("");
  const hasDetail = Boolean(SERVICE_PAGES[s.slug]);
  const href = hasDetail ? `/services/${s.slug}/` : "/contact/";
  return `<article class="card service-card" id="${esc(s.slug)}">
    <h3>${bi(s.name.en, s.name.hi)}</h3>
    <p class="card-desc">${bi(s.desc.en, s.desc.hi)}</p>
    <p class="card-meta"><strong>${bi("Best for", "सबसे अच्छा")}:</strong> ${bi(s.customer.en, s.customer.hi)}</p>
    <ul class="ticks">${benefits}</ul>
    <a class="btn btn-outline" href="${href}">${bi(hasDetail ? "Learn more" : "Discuss this service", hasDetail ? "और जानें" : "इस सेवा पर बात करें")} →</a>
  </article>`;
}

function productCard(p) {
  return `<article class="card product-card">
    <div class="product-media"><img src="${esc(p.image)}" alt="${esc(p.name.en)} screenshot" loading="lazy" width="600" height="400"></div>
    <h3>${bi(p.name.en, p.name.hi)}</h3>
    <p class="card-desc">${bi(p.descriptor.en, p.descriptor.hi)}</p>
    <div class="card-actions">
      <a class="btn btn-primary" href="/products/${p.slug}/">${bi("View product", "प्रोडक्ट देखें")}</a>
      <a class="btn btn-ghost" href="${whatsappHref("Show me " + p.name.en)}" target="_blank" rel="noopener">${bi("Request similar", "ऐसा ही मांगें")}</a>
    </div>
  </article>`;
}

// --- PAGE BUILDERS ----------------------------------------------------------
export function homePage() {
  const trust = TRUST.points.map((t) =>
    `<div class="card trust-card"><div class="trust-icon" data-icon="${t.icon}"></div><h3>${bi(t.title.en, t.title.hi)}</h3><p>${bi(t.text.en, t.text.hi)}</p></div>`
  ).join("");

  const services = SERVICES.map(serviceCard).join("");

  const products = PRODUCTS.map(productCard).join("");

  const process = PROCESS.map((p) =>
    `<div class="card process-card"><span class="process-step">${esc(p.step)}</span><h3>${bi(p.title.en, p.title.hi)}</h3><p>${bi(p.text.en, p.text.hi)}</p></div>`
  ).join("");

  const pricing = PRICING.map((p) => {
    const inc = p.includes.map((i) => `<li>${bi(i.en, i.hi)}</li>`).join("");
    return `<article class="card price-card${p.featured ? " featured" : ""}">
      ${p.featured ? `<span class="badge">${bi("Popular", "लोकप्रिय")}</span>` : ""}
      <h3>${bi(p.name.en, p.name.hi)}</h3>
      <div class="price">${esc(p.price)}</div>
      <p class="price-note">${bi(p.note.en, p.note.hi)}</p>
      <ul class="ticks">${inc}</ul>
      <p class="price-excl">${bi(p.excludes.en, p.excludes.hi)}</p>
      <a class="btn btn-primary whatsapp-enquiry" href="${whatsappHref("I'm interested in the " + p.name.en + " plan")}" target="_blank" rel="noopener">${bi("Enquire on WhatsApp", "WhatsApp पर पूछें")}</a>
    </article>`;
  }).join("");

  const faq = FAQ.map((f, i) =>
    `<div class="accordion"><button class="accordion-head" aria-expanded="false" aria-controls="faq${i}">
      <span>${bi(f.q.en, f.q.hi)}</span><span class="accordion-sign" aria-hidden="true">+</span></button>
      <div class="accordion-body" id="faq${i}" hidden><p>${bi(f.a.en, f.a.hi)}</p></div></div>`
  ).join("");

  const body = `
  <main id="main-content">
    <section class="hero" id="home">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">${bi(HERO.eyebrow.en, HERO.eyebrow.hi)}</p>
          <h1>${bi(HERO.headline1.en, HERO.headline1.hi)}<br><span class="accent">${bi(HERO.headline2.en, HERO.headline2.hi)}</span></h1>
          <p class="lead">${bi(HERO.description.en, HERO.description.hi)}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/portfolio/">${bi(HERO.secondaryCTA.en, HERO.secondaryCTA.hi)}</a>
            <a class="btn btn-primary" href="/contact/">${bi(HERO.primaryCTA.en, HERO.primaryCTA.hi)}</a>
            <a class="btn btn-ghost" href="${whatsappHref("Hi, I'd like a website")}" target="_blank" rel="noopener">${bi("Chat on WhatsApp", "WhatsApp पर बात करें")}</a>
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-orbit"></div>
          <svg class="hero-cube" viewBox="0 0 320 320" role="presentation"><defs><linearGradient id="cubeStroke" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2d5ff"/><stop offset="1" stop-color="#8d62d9"/></linearGradient></defs><g fill="none" stroke="url(#cubeStroke)" stroke-width="2"><path d="m160 35 105 60v130l-105 60-105-60V95Z"/><path d="m55 95 105 60 105-60M160 155v130M107 65l105 60v65l-52 30-52-30v-65l105-60"/></g><circle cx="160" cy="155" r="118" fill="none" stroke="#c3a8ff" stroke-opacity=".22" stroke-dasharray="3 12"/></svg>
          <div class="hero-glass hero-glass-one"><span>01</span><strong>Websites</strong><small>Simple & mobile-friendly</small></div>
          <div class="hero-glass hero-glass-two"><span>02</span><strong>Business apps</strong><small>Built around real work</small></div>
          <div class="hero-glass hero-glass-three"><span>03</span><strong>Hindi + English</strong><small>Clear for every owner</small></div>
        </div>
      </div>
    </section>

    <section class="section" id="trust">
      <div class="container">
        <h2 class="section-title">${bi(TRUST.title.en, TRUST.title.hi)}</h2>
        <p class="section-intro">${bi(TRUST.intro.en, TRUST.intro.hi)}</p>
        <div class="grid grid-3">${trust}</div>
      </div>
    </section>

    <section class="section" id="services">
      <div class="container">
        <h2 class="section-title">${bi("What we do", "हम क्या करते हैं")}</h2>
        <p class="section-intro">${bi("Practical digital solutions for your business.", "आपके बिजनेस के लिए व्यावहारिक डिजिटल समाधान।")}</p>
        <div class="grid grid-2">${services}</div>
      </div>
    </section>

    <section class="section" id="products">
      <div class="container">
        <h2 class="section-title">${bi("Our products", "हमारे प्रोडक्ट्स")}</h2>
        <p class="section-intro">${bi("Real applications we have built and use.", "हमारे बनाए और इस्तेमाल किए गए असली ऐप्स।")}</p>
        <div class="grid grid-3">${products}</div>
      </div>
    </section>

    <section class="section" id="work">
      <div class="container">
        <h2 class="section-title">${bi("How we work", "हम कैसे काम करते हैं")}</h2>
        <div class="grid grid-5">${process}</div>
      </div>
    </section>

    <section class="section" id="pricing">
      <div class="container">
        <h2 class="section-title">${bi("Simple, honest pricing", "साधारण और ईमानदार कीमत")}</h2>
        <div class="grid grid-3">${pricing}</div>
      </div>
    </section>

    <section class="section" id="faq">
      <div class="container narrow">
        <h2 class="section-title">${bi("Frequently asked questions", "अक्सर पूछे जाने वाले सवाल")}</h2>
        ${faq}
      </div>
    </section>

    ${ctaStrip()}
  </main>`;

  const offers = PRICING.map((plan) => {
    const amount = Number((plan.price.match(/[\d,]+/)?.[0] || "0").replace(/,/g, ""));
    const offer = { "@type": "Offer", name: `${plan.name.en} — ${plan.note.en}`, priceCurrency: "INR", itemOffered: { "@type": "Service", name: plan.name.en } };
    if (plan.price.includes("+")) offer.priceSpecification = { "@type": "PriceSpecification", minPrice: amount, priceCurrency: "INR" };
    else offer.price = amount;
    return offer;
  });
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService", "@id": `${SITE_ORIGIN}/#org`, name: SITE_NAME,
        description: descHome(), url: `${SITE_ORIGIN}/`,
        areaServed: "IN", knowsLanguage: ["en", "hi"], availableLanguage: ["English", "Hindi"],
        image: `${SITE_ORIGIN}/og-image.png`,
        hasOfferCatalog: { "@type": "OfferCatalog", name: "Website and web app packages", itemListElement: offers },
        sameAs: ["https://wa.me/" + BRAND.whatsapp.replace(/\D/g, "")],
      },
      { "@type": "WebSite", "@id": `${SITE_ORIGIN}/#website`, name: SITE_NAME, url: `${SITE_ORIGIN}/`, inLanguage: ["en", "hi"] },
    ],
  };

  return { path: "/", title: "", description: descHome(), jsonld, body };
}

function descHome() {
  return "Custom websites and web apps in Hindi & English. One-page sites from ₹5,000, business sites from ₹10,000, booking and billing apps from ₹15,000.";
}

export function servicesIndex() {
  const cards = SERVICES.map(serviceCard).join("");
  const body = `<main id="main-content"><section class="section"><div class="container">
    <h1 class="page-title">${bi("Services", "सेवाएँ")}</h1>
    <p class="section-intro">${bi("Choose the help you need. Every service is built simple, mobile-friendly and in Hindi & English.", "अपनी ज़रूरत चुनें। हर सेवा साधारण, मोबाइल-फ्रेंडली और हिंदी-अंग्रेज़ी में बनी है।")}</p>
    <div class="grid grid-2">${cards}</div>
  </div></section>${ctaStrip()}</main>`;
  return { path: "/services/", title: "Services", description: "Website, e-commerce, web apps, hotel software, restaurant POS and SEO — built simple and mobile-friendly in Hindi & English.", body };
}

export function serviceDetail(slug) {
  const d = SERVICE_PAGES[slug];
  if (!d) return null;
  const s = SERVICES.find((x) => x.slug === slug);
  const includes = d.includes.map((i) => `<li>${bi(i.en, i.hi)}</li>`).join("");
  const process = d.process.map((p, i) => `<div class="card process-card"><span class="process-step">0${i + 1}</span><p>${bi(p.en, p.hi)}</p></div>`).join("");
  const related = SERVICES.filter((x) => x.slug !== slug).slice(0, 3).map(serviceCard).join("");
  const body = `<main id="main-content"><section class="section"><div class="container narrow">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">${bi("Home", "होम")}</a> / <a href="/services/">${bi("Services", "सेवाएँ")}</a> / <span>${bi(s.name.en, s.name.hi)}</span></nav>
    <h1 class="page-title">${bi(d.title.en, d.title.hi)}</h1>
    <p class="lead">${bi(d.intro.en, d.intro.hi)}</p>
    <h2>${bi("What's included", "क्या शामिल है")}</h2>
    <ul class="ticks">${includes}</ul>
    <h2>${bi("How we deliver", "हम कैसे डिलीवर करते हैं")}</h2>
    <div class="grid grid-4">${process}</div>
    <div class="card-actions" style="margin-top:24px">
      <a class="btn btn-primary" href="/contact/">${bi("Start your project", "अपना प्रोजेक्ट शुरू करें")}</a>
      <a class="btn btn-ghost" href="${whatsappHref("I want " + s.name.en)}" target="_blank" rel="noopener">${bi("Chat on WhatsApp", "WhatsApp पर बात करें")}</a>
    </div>
  </div></section>
  <section class="section"><div class="container"><h2 class="section-title">${bi("Other services", "अन्य सेवाएँ")}</h2><div class="grid grid-3">${related}</div></div></section>
  ${ctaStrip()}</main>`;
  const jsonld = { "@context": "https://schema.org", "@type": "Service", name: s.name.en, description: d.intro.en, url: `${SITE_ORIGIN}/services/${slug}/`, provider: { "@type": "Organization", name: SITE_NAME, url: `${SITE_ORIGIN}/` }, areaServed: "IN", inLanguage: ["en", "hi"] };
  return { path: `/services/${slug}/`, title: s.name.en, description: d.intro.en, jsonld, body, breadcrumb: { name: s.name.en, slug: `services/${slug}` } };
}

export function productsIndex() {
  const cards = PRODUCTS.map(productCard).join("");
  const body = `<main id="main-content"><section class="section"><div class="container">
    <h1 class="page-title">${bi("Our products", "हमारे प्रोडक्ट्स")}</h1>
    <p class="section-intro">${bi("Real applications built and used by businesses. Watch a demo or request a similar app.", "बिजनेस द्वारा बनाए और इस्तेमाल किए गए असली ऐप्स। डेमो देखें या ऐसा ही ऐप मांगें।")}</p>
    <div class="grid grid-3">${cards}</div>
  </div></section>${ctaStrip()}</main>`;
  return { path: "/products/", title: "Products", description: "HotelBill Pro, Mahamaya POS and MahaKhata — real business applications built by Cubic.", body };
}

export function productDetail(slug) {
  const p = PRODUCTS.find((x) => x.slug === slug);
  if (!p) return null;
  const features = p.features.map((f) => `<li>${bi(f.en, f.hi)}</li>`).join("");
  const body = `<main id="main-content"><section class="section"><div class="container narrow">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">${bi("Home", "होम")}</a> / <a href="/products/">${bi("Products", "प्रोडक्ट्स")}</a> / <span>${bi(p.name.en, p.name.hi)}</span></nav>
    <div class="product-hero">
      <img src="${esc(p.image)}" alt="${esc(p.name.en)} screenshot" loading="lazy" width="640" height="420">
      <div>
        <h1 class="page-title">${bi(p.name.en, p.name.hi)}</h1>
        <p class="lead">${bi(p.description.en, p.description.hi)}</p>
        <div class="card-actions">
          <a class="btn btn-primary" href="${esc(p.liveUrl)}" target="_blank" rel="noopener">${bi("Live demo", "लाइव डेमो")}</a>
          <a class="btn btn-ghost" href="${whatsappHref("I want an app like " + p.name.en)}" target="_blank" rel="noopener">${bi("Request similar app", "ऐसा ही ऐप मांगें")}</a>
        </div>
      </div>
    </div>
    <h2>${bi("Key features", "मुख्य फ़ीचर्स")}</h2>
    <ul class="ticks">${features}</ul>
    <h2>${bi("Watch demos", "डेमो देखें")}</h2>
    <p>${bi("Videos are added by Cubic. If no demos are shown, none have been published for this product yet — ask us and we will show one.", "वीडियो Cubic द्वारा जोड़ी जाती हैं। अगर इस प्रोडक्ट के डेमो नहीं दिख रहे, तो अभी कोई डेमो पब्लिश नहीं हुआ — पूछें, हम दिखा देंगे।")}</p>
    <div class="video-list" data-videos data-product="${esc(p.slug)}">
      <p class="muted">${bi("Loading demos…", "डेमो लोड हो रहे हैं…")}</p>
    </div>
  </div></section>${ctaStrip()}</main>`;
  const jsonld = { "@context": "https://schema.org", "@type": "Product", name: p.name.en, description: p.description.en, image: `${SITE_ORIGIN}${p.image}`, url: `${SITE_ORIGIN}/products/${slug}/`, brand: { "@type": "Brand", name: SITE_NAME }, inLanguage: ["en", "hi"] };
  return { path: `/products/${slug}/`, title: p.name.en, description: p.description.en, jsonld, body };
}

export function portfolio() {
  const items = PRODUCTS.map((p) =>
    `<article class="card portfolio-card">
      <img src="${esc(p.image)}" alt="${esc(p.name.en)}" loading="lazy" width="600" height="400">
      <div class="portfolio-info"><h3>${bi(p.name.en, p.name.hi)}</h3><p>${bi(p.descriptor.en, p.descriptor.hi)}</p>
      <a class="btn btn-outline" href="/products/${p.slug}/">${bi("View case", "केस देखें")}</a></div>
    </article>`
  ).join("");
  const body = `<main id="main-content"><section class="section"><div class="container">
    <h1 class="page-title">${bi("Our work", "हमारा काम")}</h1>
    <p class="section-intro">${bi("A few products we have designed, built and continue to support.", "कुछ प्रोडक्ट्स जो हमने डिज़ाइन, बनाए और सपोर्ट किए हैं।")}</p>
    <div class="grid grid-3" data-projects>${items}</div>
    <p class="muted" data-projects-status role="status" aria-live="polite"></p>
  </div></section>${ctaStrip()}</main>`;
  return { path: "/portfolio/", title: "Our Work", description: "Real products built by Cubic: HotelBill Pro, Mahamaya POS and MahaKhata.", body };
}

export function about() {
  const values = ABOUT.values.map((v) => `<li>${bi(v.en, v.hi)}</li>`).join("");
  const body = `<main id="main-content"><section class="section"><div class="container narrow">
    <h1 class="page-title">${bi(ABOUT.title.en, ABOUT.title.hi)}</h1>
    <p class="lead">${bi(ABOUT.body.en, ABOUT.body.hi)}</p>
    <h2>${bi("What we value", "हम क्या मानते हैं")}</h2>
    <ul class="ticks">${values}</ul>
  </div></section>${ctaStrip()}</main>`;
  return { path: "/about/", title: "About", description: ABOUT.body.en, body };
}

export function contact() {
  const business = CONTACT.businessTypes.map((b) => bioption(b.en, b.hi)).join("");
  const services = CONTACT.services.map((s) => bioption(s.en, s.hi)).join("");
  const budgets = CONTACT.budgets.map((b) => bioption(b.en, b.hi)).join("");
  const body = `<main id="main-content"><section class="section"><div class="container narrow">
    <h1 class="page-title">${bi(CONTACT.title.en, CONTACT.title.hi)}</h1>
    <p class="section-intro">${bi(CONTACT.intro.en, CONTACT.intro.hi)}</p>
    <div class="contact-layout">
      <form class="card contact-form" id="enquiryForm" novalidate>
        <div class="hp" aria-hidden="true"><label for="website">Website</label><input id="website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
        <div class="field"><label for="name">${bi("Name", "नाम")} *</label><input id="name" name="name" type="text" required ${biAttr("Your name", "आपका नाम")}></div>
        <div class="field"><label for="whatsapp">${bi("WhatsApp number", "WhatsApp नंबर")} *</label><input id="whatsapp" name="whatsapp" type="tel" required ${biAttr("e.g. 918107301306", "जैसे 918107301306")}></div>
        <div class="field"><label for="email">${bi("Email (optional)", "ईमेल (वैकल्पिक)")}</label><input id="email" name="email" type="email" ${biAttr("you@example.com", "you@example.com")}></div>
        <div class="field"><label for="business">${bi("Business type", "बिजनेस टाइप")}</label><select id="business" name="business">${business}</select></div>
        <div class="field"><label for="service">${bi("Required service", "ज़रूरी सेवा")}</label><select id="service" name="service">${services}</select></div>
        <div class="field"><label for="budget">${bi("Estimated budget (optional)", "अनुमानित बजट (वैकल्पिक)")}</label><select id="budget" name="budget"><option value="">—</option>${budgets}</select></div>
        <div class="field"><label for="details">${bi("Project description", "प्रोजेक्ट विवरण")} *</label><textarea id="details" name="details" required ${biAttr("Tell us what you need", "बताएँ आपको क्या चाहिए")}></textarea></div>
        <label class="consent"><input type="checkbox" name="consent" required> ${bi("I agree Cubic may contact me about my project.", "मैं सहमत हूँ कि Cubic मेरे प्रोजेक्ट के बारे में संपर्क कर सकता है।")}</label>
        <div class="form-status" id="formStatus" role="status" aria-live="polite"></div>
        <button class="btn btn-primary" type="submit">${bi("Send enquiry", "एनक्वायरी भेजें")}</button>
      </form>
      <aside class="contact-aside">
        <a class="btn btn-ghost block" href="${whatsappHref("Hi, I'd like a website")}" target="_blank" rel="noopener">${bi("Chat on WhatsApp", "WhatsApp पर बात करें")}</a>
        ${BRAND.email ? `<a class="btn btn-ghost block" href="mailto:${esc(BRAND.email)}">${bi("Email us", "ईमेल करें")}</a>` : ""}
        <p class="muted">${bi("Send your details and we will get back to you.", "अपनी जानकारी भेजें; हम आपसे संपर्क करेंगे।")}</p>
      </aside>
    </div>
  </div></section></main>`;
  return { path: "/contact/", title: "Contact", description: CONTACT.intro.en, body };
}

export function blogIndex() {
  const cards = POSTS.map((p) =>
    `<article class="card blog-card">
      <div class="blog-meta">${esc(p.date)} · ${bi(p.category.en, p.category.hi)}</div>
      <h3>${bi(p.title.en, p.title.hi)}</h3>
      <p>${bi(p.excerpt.en, p.excerpt.hi)}</p>
      <a class="btn btn-outline" href="/blog/${p.slug}/">${bi("Read more", "और पढ़ें")}</a>
    </article>`
  ).join("");
  const body = `<main id="main-content"><section class="section"><div class="container">
    <h1 class="page-title">${bi("Blog", "ब्लॉग")}</h1>
    <p class="section-intro">${bi("Simple, useful articles about websites, apps and digital tools for small businesses.", "छोटे बिजनेस के लिए वेबसाइट, ऐप और डिजिटल टूल्स पर साधारण, उपयोगी लेख।")}</p>
    <div class="grid grid-3">${cards}</div>
  </div></section>${ctaStrip()}</main>`;
  return { path: "/blog/", title: "Blog", description: "Articles about websites, web apps and digital tools for small businesses.", body };
}

export function blogPost(slug) {
  const p = POSTS.find((x) => x.slug === slug);
  if (!p) return null;
  const body = `<main id="main-content"><section class="section"><div class="container narrow article">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">${bi("Home", "होम")}</a> / <a href="/blog/">${bi("Blog", "ब्लॉग")}</a> / <span>${bi(p.title.en, p.title.hi)}</span></nav>
    <p class="blog-meta">${esc(p.date)} · ${bi(p.category.en, p.category.hi)}</p>
    <h1 class="page-title">${bi(p.title.en, p.title.hi)}</h1>
    <p class="lead">${bi(p.excerpt.en, p.excerpt.hi)}</p>
    <p>${bi(p.body.en, p.body.hi)}</p>
    <a class="btn btn-primary" href="/contact/">${bi("Talk to us", "हमसे बात करें")}</a>
  </div></section>${ctaStrip()}</main>`;
  const jsonld = {
    "@context": "https://schema.org", "@type": "Article",
    url: `${SITE_ORIGIN}/blog/${p.slug}/`, mainEntityOfPage: `${SITE_ORIGIN}/blog/${p.slug}/`,
    headline: p.title.en, datePublished: p.date, author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@type": "Organization", name: SITE_NAME },
    description: p.excerpt.en, inLanguage: ["en", "hi"],
  };
  return { path: `/blog/${slug}/`, title: p.title.en, description: p.excerpt.en, jsonld, body };
}

export function pricingIndex() {
  const cards = PRICING.map((p) => {
    const includes = p.includes.map((i) => `<li>${bi(i.en, i.hi)}</li>`).join("");
    return `<article class="card price-card${p.featured ? " featured" : ""}">
      ${p.featured ? `<span class="badge">${bi("Popular", "लोकप्रिय")}</span>` : ""}
      <h2>${bi(p.name.en, p.name.hi)}</h2><div class="price">${esc(p.price)}</div>
      <p class="price-note">${bi(p.note.en, p.note.hi)}</p><ul class="ticks">${includes}</ul>
      <p class="price-excl">${bi(p.excludes.en, p.excludes.hi)}</p>
      <a class="btn btn-primary" href="/contact/">${bi("Discuss your project", "अपने प्रोजेक्ट पर बात करें")}</a>
    </article>`;
  }).join("");
  const faq = FAQ.slice(0, 4).map((f, i) => `<div class="accordion"><button class="accordion-head" aria-expanded="false" aria-controls="price-faq${i}"><span>${bi(f.q.en, f.q.hi)}</span><span class="accordion-sign" aria-hidden="true">+</span></button><div class="accordion-body" id="price-faq${i}" hidden><p>${bi(f.a.en, f.a.hi)}</p></div></div>`).join("");
  const body = `<main id="main-content"><section class="section"><div class="container">
    <h1 class="page-title">${bi("Simple pricing", "साधारण कीमत")}</h1>
    <p class="section-intro">${bi("Clear starting prices. Domain, hosting and any extra features are agreed separately before work begins.", "साफ़ शुरुआती कीमतें। डोमेन, होस्टिंग और अतिरिक्त फ़ीचर्स पर काम शुरू होने से पहले अलग बात होती है।")}</p>
    <div class="grid grid-3">${cards}</div>
  </div></section><section class="section"><div class="container narrow"><h2 class="section-title">${bi("Pricing questions", "कीमत के सवाल")}</h2>${faq}</div></section>${ctaStrip()}</main>`;
  return { path: "/pricing/", title: "Pricing", description: "Website and app pricing: one-page sites from ₹5,000, business sites from ₹10,000 and custom apps from ₹15,000.", body };
}

export function videosIndex() {
  const filters = [`<button class="chip active" data-cat="" aria-pressed="true">${bi("All videos", "सभी वीडियो")}</button>`]
    .concat(VIDEO_CATEGORIES.map((c) => `<button class="chip" data-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`))
    .join("");
  const body = `<main id="main-content"><section class="section"><div class="container">
    <h1 class="page-title">${bi("Video Gallery", "वीडियो गैलरी")}</h1>
    <p class="section-intro">${bi("Watch demos of applications and websites built by Cubic. Click any video to play it.", "Cubic द्वारा बनाए ऐप और वेबसाइट के डेमो देखें। वीडियो चलाने के लिए क्लिक करें।")}</p>
    <div class="chips" id="videoFilters">${filters}</div>
    <div class="grid grid-3" id="videoGrid" data-videos>
      <p class="muted">${bi("Loading videos…", "वीडियो लोड हो रहे हैं…")}</p>
    </div>
  </div></section></main>`;
  return { path: "/videos/", title: "Video Gallery", description: "Demos of websites and business applications built by Cubic — hotel software, restaurant POS, billing and more.", body };
}

export function legal(kind) {
  const data = kind === "privacy"
    ? { title: { en: "Privacy Policy", hi: "प्राइवेसी पॉलिसी" }, body: { en: "We collect only the information you send us through the contact form (name, WhatsApp number, email if given, and your message) so we can reply to your enquiry. We do not sell your data. Enquiry messages are stored securely and used only to contact you about your project.", hi: "हम सिर्फ वही जानकारी लेते हैं जो आप संपर्क फ़ॉर्म से भेजते हैं (नाम, WhatsApp नंबर, ईमेल अगर दिया हो, और आपका मैसेज) ताकि हम आपकी एनक्वायरी का जवाब दे सकें। हम आपका डेटा नहीं बेचते। एनक्वायरी मैसेज सुरक्षित रखे जाते हैं और सिर्फ आपके प्रोजेक्ट के बारे में संपर्क करने के लिए इस्तेमाल होते हैं।" } }
    : { title: { en: "Terms & Conditions", hi: "नियम और शर्तें" }, body: { en: "By using this website you agree to use it lawfully and not to misuse its content. Project scope, price and timeline are agreed separately in writing before any paid work begins. We do our best to deliver working, mobile-friendly solutions but cannot guarantee specific business results.", hi: "इस वेबसाइट का इस्तेमाल करके आप सहमत होते हैं कि आप इसे कानूनी तरीके से और इसकी सामग्री का दुरुपयोग किए बिना इस्तेमाल करेंगे। प्रोजेक्ट का दायरा, कीमत और समय सिर्फ किसी भुगतान वाले काम से पहले लिखित में अलग से तय होते हैं। हम काम करने वाले, मोबाइल-फ्रेंडली समाधान देने की पूरी कोशिश करते हैं, पर किसी खास बिजनेस रिज़ल्ट की गारंटी नहीं दे सकते।" } };
  const body = `<main id="main-content"><section class="section"><div class="container narrow">
    <h1 class="page-title">${bi(data.title.en, data.title.hi)}</h1>
    <p>${bi(data.body.en, data.body.hi)}</p>
  </div></section></main>`;
  return { path: `/${kind}/`, title: data.title.en, description: data.body.en, body };
}

// All routes the build script should emit.
export function buildAll() {
  const pages = [
    homePage(),
    servicesIndex(),
    ...Object.keys(SERVICE_PAGES).map((s) => serviceDetail(s)).filter(Boolean),
    productsIndex(),
    ...PRODUCTS.map((p) => productDetail(p.slug)).filter(Boolean),
    portfolio(),
    pricingIndex(),
    about(),
    contact(),
    videosIndex(),
    blogIndex(),
    ...POSTS.map((p) => blogPost(p.slug)).filter(Boolean),
    legal("privacy"),
    legal("terms"),
  ];
  return pages;
}

// Compose a full HTML document.
export function layout({ path, title, description, jsonld, body }) {
  const active = path === "/" ? "" : path.replace(/^\/|\/$/g, "").split("/")[0];
  return `<!doctype html>
<html lang="en" data-lang="en" data-theme="dark">
<head>
${renderHead({ path, title, description, jsonld })}
</head>
<body>
<a class="skip-link" href="#main-content">${bi("Skip to content", "कंटेंट पर जाएं")}</a>
${renderNav(active)}
${body}
${renderFooter()}
<a class="floating-whatsapp" href="${whatsappHref("Hi, I'd like a website")}" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a>
<script src="/app.js" defer></script>
</body>
</html>`;
}
