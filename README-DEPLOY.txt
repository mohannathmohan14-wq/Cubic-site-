================================================================
CUBIC WEBSITE — SOURCE BUILD + NETLIFY DEPLOY GUIDE
Updated: 2026-12-24
================================================================

YE KYA BADLA HAI?
------------------
Ab public website aur owner panel editable source se bante hain. Purane
minified React bundles ki jagah dependency-light static pages hain:

  src/content.js       EN + HI content, real products, services, pricing, blog
  src/routes.js        shared public route manifest for build + sitemap
  src/site.js          static page templates and SEO/JSON-LD metadata
  src/app.js           language, theme, forms, projects and video browser behavior
  src/owner.js         session-aware owner dashboard
  src/theme.css        responsive violet-glass public design
  src/owner.css        owner dashboard design
  src/owner-page.js    noindex owner HTML shell
  scripts/build.mjs    zero-dependency Node static build
  scripts/serve.mjs    local static preview server

Backend same rahta hai:
  netlify/functions/api.mjs  login, CSRF, Resend, Blobs, projects, enquiries,
                             image uploads and protected video management
  netlify/functions/seo.mjs  domain-aware sitemap.xml + robots.txt

LOCAL BUILD / PREVIEW
---------------------
1. Node.js 20+ install karein.
2. Terminal me is folder me:
     npm install
     npm run build
3. Preview ke liye:
     npm run dev
   Preview: http://localhost:8888
   (Server 0.0.0.0 par bind hota hai.)

Local preview static pages, sitemap aur robots.txt chalta hai. Login, email
aur Blobs ke liye Netlify Functions zaroori hain. Local /api fallback sirf
clear error deta hai; wo fake login ya fake enquiry success nahi dikhata.

NETLIFY SETTINGS
----------------
Build command:
  node scripts/build.mjs

Publish directory:
  .

Functions directory:
  netlify/functions

Build script 25 public HTML routes + owner.html banata hai. Generated route
folders aur root app/theme files .gitignore me hain kyunki deploy ke waqt
phir se bante hain. Root index.html aur owner.html compatibility output hain.
Purane /index.html → / redirect aur /owner.html URL bane rahte hain.

PUBLIC ROUTES
-------------
/                         /services/
/services/<service>/      /products/
/products/<product>/      /portfolio/
/pricing/                 /about/
/contact/                 /videos/
/blog/                    /blog/<post>/
/privacy/                 /terms/

Real products: HotelBill Pro, Mahamaya POS, MahaKhata.
Pricing: ₹5,000 / ₹10,000 / ₹15,000+.
Koi fake testimonial, award, client count ya marketing statistic nahi hai.

OWNER ACCOUNT / LOGIN
---------------------
1. Site deploy hone ke baad /owner.html kholein.
2. Pehli baar owner account banane ke liye private setup key chahiye:
     CUBIC_SETUP_KEY (ya purana OWNER_SETUP_KEY)
3. Owner name, email aur strong password (kam se kam 8 characters) daalein.
4. Baad me wahi email + password se login karein.

Dashboard sections:
  Overview, Projects, Videos, Services, Blog, Enquiries, Settings, SEO.

Projects aur Videos add/edit/delete kar sakte hain. Enquiries me status,
private notes aur Resend email retry milta hai. Settings me recipients aur
email/showConcepts options hain. Services/Blog tabs real shared content ke
previews hain; unke static pages src/content.js se build hote hain.

VIDEO GALLERY / OWNER VIDEO MANAGEMENT
--------------------------------------
Owner → Videos me YouTube ya Vimeo link daalein. Server provider aur video ID
validate karta hai. Published videos public /videos/ gallery aur related
product pages par dikhti hain; drafts private rehte hain.

Videos ke liye bade video files Functions/Blobs par upload NAHI hote. Public
player YouTube ke privacy-enhanced nocookie domain ya Vimeo use karta hai.
Koi iframe/autoplay tab tak nahi hota jab tak visitor video load karne ka
button click na kare. Player ke URL me autoplay parameter bhi nahi hai.

ENQUIRY + RESEND
----------------
Contact form name, WhatsApp, optional email, service, budget, details aur
consent bhejata hai. Server email YA WhatsApp se reply ka contact accept
karta hai; purane email-only clients bhi kaam karte hain.

Netlify → Site configuration → Environment variables me ye set karein:

  CUBIC_SETUP_KEY       pehle owner account ke liye private setup key
  CUBIC_SESSION_SECRET  random session secret (recommended)
  RESEND_API_KEY        Resend API key — kabhi frontend me NAHI
  EMAIL_FROM            verified sender, jaise:
                        Cubic Studio <hello@your-verified-domain.com>

Owner → Settings → Recipient email addresses me 1–5 comma-separated emails
daalein. Enquiry pehle Blobs me save hoti hai, phir email attempt hota hai;
email fail hone par bhi lead nahi khoti. Owner inbox me Resend button hai.

Optional instant phone alert:
  TELEGRAM_BOT_TOKEN
  TELEGRAM_CHAT_ID

SITE URL / SEO
--------------
Sitemap aur robots.txt visit hone wale domain par bante hain. Custom domain
use karte waqt static absolute metadata ke liye Netlify build environment me:
  SITE_URL=https://yourdomain.com
set karein. Bina SITE_URL ke known Netlify address fallback use hota hai;
runtime canonical/OG tags actual visit origin par adjust hote hain.

Sitemap me har public route ke English base URL aur Hindi ?lang=hi URL,
saath me en/hi/x-default alternates hote hain. Robots.txt me /api/ aur
/owner.html disallow hain. Owner page noindex, nofollow, noarchive aur
no-store headers ke saath hai.

SECURITY NOTES
--------------
- CUBIC_SETUP_KEY, CUBIC_SESSION_SECRET aur RESEND_API_KEY ko HTML/JS me
  kabhi na daalein. Sirf Netlify environment variables me rakhein.
- Purane leaked values agar kisi note me hon to naye random values set karein.
- Owner sessions expire hote hain; writes CSRF protected hain; login/enquiry
  rate limits hain; image uploads JPG/PNG/WebP aur 4.5 MB tak limited hain.
- Security headers aur CSP netlify.toml me hain, including privacy-enhanced
  YouTube/Vimeo frame sources.

TROUBLESHOOTING
---------------
Build command blank na chhoden; node scripts/build.mjs zaroori hai.
Login/email na ho to Netlify Functions deploy aur environment variables check
karein. Owner account pehle se ban chuka ho to setup key dobara kaam nahi kare gi;
sirf login use karein. Email na aaye to Owner → Enquiries → mail status aur
Settings recipients check karein. Naya content badalne ke baad npm run build
ya Netlify redeploy zaroori hai.
================================================================
