// ============================================================================
// Cubic — single source of truth for all site content (EN + HI).
// Truthful, simple language aimed at students, shopkeepers, hotel/restaurant
// owners and small-business owners. No fake stats, reviews or features.
// ============================================================================

export const BRAND = {
  name: "Cubic",
  tagline: { en: "Websites & smart business apps", hi: "वेबसाइट और स्मार्ट बिजनेस ऐप" },
  // No public email was present in the original site. Enquiry recipients are
  // configured privately in Owner → Settings → Enquiry email.
  email: "",
  whatsapp: "918107301306", // confirmed in the original site; country code + number, no +
  phone: "",
  address: { en: "India", hi: "भारत" },
  analyticsDomain: "", // set to your Plausible domain to enable analytics
};

export const NAV = [
  { slug: "", label: { en: "Home", hi: "होम" } },
  { slug: "services", label: { en: "Services", hi: "सेवाएँ" } },
  { slug: "products", label: { en: "Our Products", hi: "हमारे प्रोडक्ट" } },
  { slug: "videos", label: { en: "Videos", hi: "वीडियो" } },
  { slug: "portfolio", label: { en: "Our Work", hi: "हमारा काम" } },
  { slug: "pricing", label: { en: "Pricing", hi: "मूल्य" } },
  { slug: "about", label: { en: "About", hi: "हमारे बारे में" } },
  { slug: "blog", label: { en: "Blog", hi: "ब्लॉग" } },
  { slug: "contact", label: { en: "Contact", hi: "संपर्क" } },
];

export const HERO = {
  eyebrow: { en: "Digital development studio", hi: "डिजिटल डेवलपमेंट स्टूडियो" },
  headline1: { en: "We build websites & smart business", hi: "हम बनाते हैं वेबसाइट और स्मार्ट बिजनेस" },
  headline2: { en: "applications that grow your business.", hi: "ऐप जो आपके बिजनेस को बढ़ाते हैं।" },
  description: {
    en: "From business websites to custom software, we turn your ideas into practical digital solutions — in Hindi and English.",
    hi: "बिजनेस वेबसाइट से लेकर कस्टम सॉफ्टवेयर तक, हम आपके विचारों को आसान डिजिटल समाधान में बदलते हैं — हिंदी और अंग्रेज़ी में।",
  },
  primaryCTA: { en: "Start your project", hi: "अपना प्रोजेक्ट शुरू करें" },
  secondaryCTA: { en: "Explore our work", hi: "हमारा काम देखें" },
};

export const TRUST = {
  title: { en: "Why work with Cubic", hi: "Cubic के साथ क्यों काम करें" },
  intro: {
    en: "We focus on what actually helps your business — not complicated technology.",
    hi: "हम उसी पर ध्यान देते हैं जो आपके बिजनेस के लिए असल में मददगार है — पेचीद टेक्नोलॉजी नहीं।",
  },
  points: [
    {
      icon: "interface",
      title: { en: "Easy-to-use interfaces", hi: "आसान इस्तेमाल होने वाला इंटरफेस" },
      text: { en: "Your staff and customers can use it without training.", hi: "आपके कर्मचारी और ग्राहक बिना ट्रेनिंग के इस्तेमाल कर सकते हैं।" },
    },
    {
      icon: "mobile",
      title: { en: "Mobile-friendly", hi: "मोबाइल-फ्रेंडली" },
      text: { en: "Works well on phones, tablets and computers.", hi: "फ़ोन, टैबलेट और कंप्यूटर पर अच्छे से चलता है।" },
    },
    {
      icon: "target",
      title: { en: "Business-focused", hi: "बिजनेस-फोकस्ड" },
      text: { en: "We build for your real daily work, not demo only.", hi: "हम सिर्फ डेमो नहीं, आपके असल रोज़ के काम के लिए बनाते हैं।" },
    },
    {
      icon: "puzzle",
      title: { en: "Custom features", hi: "कस्टम फ़ीचर्स" },
      text: { en: "Need something specific? We add the features you need.", hi: "कुछ खास चाहिए? हम आपकी ज़रूरत के फ़ीचर्स जोड़ते हैं।" },
    },
    {
      icon: "support",
      title: { en: "Ongoing support", hi: "लगातार सपोर्ट" },
      text: { en: "Optional help after launch, so you are never stuck.", hi: "लॉन्च के बाद भी वैकल्पिक मदद, ताकि आप अटकें नहीं।" },
    },
  ],
};

// 8 service cards for the homepage (6 have dedicated pages).
export const SERVICES = [
  {
    slug: "website-development",
    name: { en: "Business Website Development", hi: "बिजनेस वेबसाइट डेवलपमेंट" },
    desc: { en: "A clean website that explains your business and brings enquiries.", hi: "एक साफ़ वेबसाइट जो आपके बिजनेस को बताए और एनक्वायरी लाए।" },
    customer: { en: "Shops, consultants, local businesses", hi: "दुकानें, कंसल्टेंट, लोकल बिजनेस" },
    benefits: [
      { en: "Mobile-friendly pages", hi: "मोबाइल-फ्रेंडली पेज" },
      { en: "Contact & enquiry form", hi: "संपर्क और एनक्वायरी फ़ॉर्म" },
      { en: "Hindi & English option", hi: "हिंदी और अंग्रेज़ी विकल्प" },
    ],
  },
  {
    slug: "ecommerce-development",
    name: { en: "E-commerce Development", hi: "ई-कॉमर्स डेवलपमेंट" },
    desc: { en: "An online store where customers can browse and buy easily.", hi: "एक ऑनलाइन स्टोर जहाँ ग्राहक आसानी से देख और खरीद सकें।" },
    customer: { en: "Retailers, product brands", hi: "रिटेलर्स, प्रोडक्ट ब्रांड्स" },
    benefits: [
      { en: "Product catalogue", hi: "प्रोडक्ट कैटलॉग" },
      { en: "Simple checkout", hi: "आसान चेकआउट" },
      { en: "Payment integration", hi: "पेमेंट इंटिग्रेशन" },
    ],
  },
  {
    slug: "web-application-development",
    name: { en: "Custom Web Applications", hi: "कस्टम वेब एप्लिकेशन" },
    desc: { en: "Tools built around how your business actually works.", hi: "ऐसे टूल जो आपके बिजनेस के असल तरीके के हिसाब से बने हों।" },
    customer: { en: "Businesses with a specific need", hi: "जिनकी कोई खास ज़रूरत है" },
    benefits: [
      { en: "Built to your process", hi: "आपकी प्रक्रिया के हिसाब से" },
      { en: "Login & roles", hi: "लॉगिन और रोल्स" },
      { en: "Works on phone & desktop", hi: "फ़ोन और डेस्कटॉप पर चले" },
    ],
  },
  {
    slug: "hotel-management-software",
    name: { en: "Hotel Management Software", hi: "होटल मैनेजमेंट सॉफ्टवेयर" },
    desc: { en: "Rooms, bookings, check-in/out and billing in one place.", hi: "कमरे, बुकिंग, चेक-इन/आउट और बिलिंग एक ही जगह।" },
    customer: { en: "Hotels, guest houses", hi: "होटल, गेस्ट हाउस" },
    benefits: [
      { en: "Room & reservation management", hi: "कमरा और रिज़र्वेशन मैनेजमेंट" },
      { en: "Guest billing", hi: "गेस्ट बिलिंग" },
      { en: "Reports", hi: "रिपोर्ट्स" },
    ],
  },
  {
    slug: "restaurant-pos-software",
    name: { en: "Restaurant POS & Billing", hi: "रेस्टोरेंट POS और बिलिंग" },
    desc: { en: "Fast billing counter with KOT and menu management.", hi: "तेज़ बिलिंग काउंटर KOT और मेन्यू मैनेजमेंट के साथ।" },
    customer: { en: "Restaurants, cafés", hi: "रेस्टोरेंट, कैफ़े" },
    benefits: [
      { en: "Quick billing", hi: "तेज़ बिलिंग" },
      { en: "KOT & kitchen print", hi: "KOT और किचन प्रिंट" },
      { en: "Hindi interface", hi: "हिंदी इंटरफेस" },
    ],
  },
  {
    slug: "seo-services",
    name: { en: "SEO & Performance Optimization", hi: "SEO और परफ़ॉर्मेंस ऑप्टिमाइज़ेशन" },
    desc: { en: "Help customers find you on Google and make pages load fast.", hi: "गूगल पर ग्राहकों को आप मिले और पेज तेज़ लोड हों।" },
    customer: { en: "Any website owner", hi: "कोई भी वेबसाइट मालिक" },
    benefits: [
      { en: "On-page SEO", hi: "ऑन-पेज SEO" },
      { en: "Speed improvements", hi: "स्पीड सुधार" },
      { en: "Clear reporting", hi: "साफ़ रिपोर्टिंग" },
    ],
  },
  {
    slug: "business-automation",
    name: { en: "Business Automation", hi: "बिजनेस ऑटोमेशन" },
    desc: { en: "Save time by automating repeat tasks and reminders.", hi: "बार-बार के काम और रिमाइंडर ऑटोमेट करके समय बचाएँ।" },
    customer: { en: "Growing businesses", hi: "बढ़ते बिजनेस" },
    benefits: [
      { en: "Fewer manual entries", hi: "कम मैनुअल एंट्री" },
      { en: "Automatic reminders", hi: "ऑटोमैटिक रिमाइंडर" },
      { en: "Connected tools", hi: "जुड़े हुए टूल्स" },
    ],
  },
  {
    slug: "website-maintenance",
    name: { en: "Website Maintenance & Support", hi: "वेबसाइट मेंटेनेंस और सपोर्ट" },
    desc: { en: "Keep your site updated, secure and working well.", hi: "अपनी साइट अपडेट, सुरक्षित और सही चलाएँ।" },
    customer: { en: "Busy owners", hi: "व्यस्त मालिक" },
    benefits: [
      { en: "Updates & backups", hi: "अपडेट और बैकअप" },
      { en: "Security checks", hi: "सिक्योरिटी चेक" },
      { en: "Help when needed", hi: "ज़रूरत पर मदद" },
    ],
  },
];

// Dedicated service pages (subset with full content).
export const SERVICE_PAGES = {
  "website-development": {
    title: { en: "Business Website Development", hi: "बिजनेस वेबसाइट डेवलपमेंट" },
    intro: {
      en: "A website that clearly shows what you do and helps customers reach you — built mobile-friendly, in Hindi and English.",
      hi: "एक वेबसाइट जो साफ़ दिखाए कि आप क्या करते हैं और ग्राहकों को आप तक पहुँचने में मदद करे — मोबाइल-फ्रेंडली, हिंदी और अंग्रेज़ी में।",
    },
    includes: [
      { en: "Home, about, services and contact pages", hi: "होम, अबाउट, सेवा और संपर्क पेज" },
      { en: "Enquiry form with email to you", hi: "आपको ईमेल वाला एनक्वायरी फ़ॉर्म" },
      { en: "WhatsApp and call buttons", hi: "WhatsApp और कॉल बटन" },
      { en: "Basic on-page SEO", hi: "बेसिक ऑन-पेज SEO" },
    ],
    process: [
      { en: "Understand your business", hi: "आपके बिजनेस को समझना" },
      { en: "Design simple pages", hi: "साधारण पेज डिज़ाइन करना" },
      { en: "Build & test", hi: "बनाना और टेस्ट करना" },
      { en: "Launch with your content", hi: "आपके कंटेंट के साथ लॉन्च" },
    ],
  },
  "ecommerce-development": {
    title: { en: "E-commerce Development", hi: "ई-कॉमर्स डेवलपमेंट" },
    intro: {
      en: "Sell your products online with a store that is easy for customers to browse and buy from.",
      hi: "अपने प्रोडक्ट्स ऑनलाइन बेचें — ऐसा स्टोर जिसे देखना और खरीदना ग्राहकों के लिए आसान हो।",
    },
    includes: [
      { en: "Product catalogue with images", hi: "इमेज के साथ प्रोडक्ट कैटलॉग" },
      { en: "Cart and checkout", hi: "कार्ट और चेकआउट" },
      { en: "Payment gateway", hi: "पेमेंट गेटवे" },
      { en: "Order notifications", hi: "ऑर्डर नोटिफिकेशन" },
    ],
    process: [
      { en: "List your products", hi: "अपने प्रोडक्ट्स की लिस्ट" },
      { en: "Set up payments", hi: "पेमेंट सेटअप" },
      { en: "Build the store", hi: "स्टोर बनाना" },
      { en: "Test a real order", hi: "असल ऑर्डर टेस्ट" },
    ],
  },
  "web-application-development": {
    title: { en: "Custom Web Application Development", hi: "कस्टम वेब एप्लिकेशन डेवलपमेंट" },
    intro: {
      en: "When ready-made software does not fit, we build a tool that matches your exact workflow.",
      hi: "जब तैयार सॉफ्टवेयर फिट नहीं होता, तब हम ऐसा टूल बनाते हैं जो आपके बिल्कुल काम के हिसाब से हो।",
    },
    includes: [
      { en: "Custom screens & logic", hi: "कस्टम स्क्रीन और लॉजिक" },
      { en: "Login, roles & data", hi: "लॉगिन, रोल्स और डेटा" },
      { en: "Reports you need", hi: "आपकी ज़रूरत की रिपोर्ट्स" },
      { en: "Phone & desktop access", hi: "फ़ोन और डेस्कटॉप एक्सेस" },
    ],
    process: [
      { en: "Map your process", hi: "आपकी प्रक्रिया मैप करना" },
      { en: "Show a preview", hi: "प्रीव्यू दिखाना" },
      { en: "Build in stages", hi: "चरणों में बनाना" },
      { en: "Train & launch", hi: "ट्रेनिंग और लॉन्च" },
    ],
  },
  "hotel-management-software": {
    title: { en: "Hotel Management Software", hi: "होटल मैनेजमेंट सॉफ्टवेयर" },
    intro: {
      en: "Manage rooms, reservations and guest billing from one simple screen — used daily at a working hotel.",
      hi: "कमरे, रिज़र्वेशन और गेस्ट बिलिंग एक ही साधारण स्क्रीन से मैनेज करें — एक चलते होटल में रोज़ इस्तेमाल होता है।",
    },
    includes: [
      { en: "Room & rate management", hi: "कमरा और रेट मैनेजमेंट" },
      { en: "Reservation calendar", hi: "रिज़र्वेशन कैलेंडर" },
      { en: "Check-in / check-out & folio", hi: "चेक-इन/आउट और फ़ोलियो" },
      { en: "Billing & reports", hi: "बिलिंग और रिपोर्ट्स" },
    ],
    process: [
      { en: "Understand your property", hi: "अपनी प्रॉपर्टी समझना" },
      { en: "Set up rooms & rates", hi: "कमरे और रेट सेटअप" },
      { en: "Staff training", hi: "स्टाफ ट्रेनिंग" },
      { en: "Go live", hi: "लाइव जाना" },
    ],
  },
  "restaurant-pos-software": {
    title: { en: "Restaurant POS & Billing Software", hi: "रेस्टोरेंट POS और बिलिंग सॉफ्टवेयर" },
    intro: {
      en: "A fast Hindi/English billing counter with menu categories, KOT and bills — built for a working restaurant.",
      hi: "तेज़ हिंदी/अंग्रेज़ी बिलिंग काउंटर मेन्यू कैटगरी, KOT और बिल के साथ — चलते रेस्टोरेंट के लिए बना।",
    },
    includes: [
      { en: "Item codes for quick entry", hi: "तेज़ एंट्री के लिए आइटम कोड" },
      { en: "Menu categories", hi: "मेन्यू कैटगरीज़" },
      { en: "KOT & kitchen printing", hi: "KOT और किचन प्रिंटिंग" },
      { en: "Day-end reports", hi: "डे-एंड रिपोर्ट्स" },
    ],
    process: [
      { en: "Add your menu", hi: "अपना मेन्यू डालें" },
      { en: "Set tax & charges", hi: "टैक्स और चार्जेस सेट करें" },
      { en: "KOT & printer setup", hi: "KOT और प्रिंटर सेटअप" },
      { en: "Start billing", hi: "बिलिंग शुरू करें" },
    ],
  },
  "seo-services": {
    title: { en: "SEO & Website Optimization", hi: "SEO और वेबसाइट ऑप्टिमाइज़ेशन" },
    intro: {
      en: "Get found on Google and give visitors a fast, smooth experience on every device.",
      hi: "गूगल पर मिलें और हर डिवाइस पर तेज़, स्मूद अनुभव दें।",
    },
    includes: [
      { en: "Keyword & content help", hi: "कीवर्ड और कंटेंट मदद" },
      { en: "Page speed fixes", hi: "पेज स्पीड फ़िक्स" },
      { en: "Meta & structured data", hi: "मेटा और स्ट्रक्चर्ड डेटा" },
      { en: "Simple monthly report", hi: "सिंपल मासिक रिपोर्ट" },
    ],
    process: [
      { en: "Audit the site", hi: "साइट का ऑडिट" },
      { en: "Fix key issues", hi: "मुख्य समस्याएँ ठीक करना" },
      { en: "Improve content", hi: "कंटेंट सुधारना" },
      { en: "Track results", hi: "रिज़ल्ट ट्रैक करना" },
    ],
  },
};

export const PRODUCTS = [
  {
    slug: "hotelbill-pro",
    name: { en: "HotelBill Pro", hi: "HotelBill Pro" },
    tagline: { en: "Hotel front office & billing", hi: "होटल फ्रंट ऑफिस और बिलिंग" },
    descriptor: { en: "Hotel front office and billing in one app.", hi: "होटल फ्रंट ऑफिस और बिलिंग, एक ही ऐप में।" },
    description: {
      en: "Rooms, reservations, guest check-in and check-out, guest folios, restaurant bills and reports. Built for and used at Shree Mahamaya Hotel, installable as an app on phone or computer.",
      hi: "कमरे, रिज़र्वेशन, गेस्ट चेक-इन/आउट, गेस्ट फ़ोलियो, रेस्टोरेंट बिल और रिपोर्ट। श्री महामाया होटल के लिए बना और वहीं इस्तेमाल होता है; फ़ोन या कंप्यूटर पर ऐप की तरह इंस्टॉल हो सकता है।",
    },
    image: "/assets/proj-hotelbill.webp",
    liveUrl: "https://mahamayahotelbillingpallu.netlify.app",
    features: [
      { en: "Room management", hi: "कमरा मैनेजमेंट" },
      { en: "Reservation calendar", hi: "रिज़र्वेशन कैलेंडर" },
      { en: "Guest check-in / check-out", hi: "गेस्ट चेक-इन/आउट" },
      { en: "Billing & reports", hi: "बिलिंग और रिपोर्ट्स" },
    ],
    demoCategories: ["Dashboard Demo", "Room Management Demo", "Reservation Demo", "Billing Demo"],
  },
  {
    slug: "mahamaya-pos",
    name: { en: "Mahamaya POS", hi: "महामाया POS" },
    tagline: { en: "Restaurant POS in Hindi", hi: "हिंदी में रेस्टोरेंट POS" },
    descriptor: { en: "A fast restaurant POS in Hindi.", hi: "हिंदी में तेज़ रेस्टोरेंट POS।" },
    description: {
      en: "Billing counter for a working restaurant: item codes for quick entry, menu categories, KOT and bills, in Hindi. Built for Shree Mahamaya Hotel's restaurant.",
      hi: "चालू रेस्टोरेंट का बिलिंग काउंटर: तेज़ एंट्री के लिए आइटम कोड, मेन्यू कैटेगरी, KOT और बिल, हिंदी में। श्री महामाया होटल के रेस्टोरेंट के लिए बना।",
    },
    image: "/assets/proj-pos.webp",
    liveUrl: "https://mahamayapos.netlify.app",
    features: [
      { en: "Quick billing", hi: "तेज़ बिलिंग" },
      { en: "Menu management", hi: "मेन्यू मैनेजमेंट" },
      { en: "KOT & kitchen print", hi: "KOT और किचन प्रिंट" },
      { en: "Hindi interface", hi: "हिंदी इंटरफेस" },
    ],
    demoCategories: ["Billing Demo", "Menu Management Demo", "KOT Demo"],
  },
  {
    slug: "mahakhata",
    name: { en: "MahaKhata", hi: "महाखाता" },
    tagline: { en: "Hindi credit & ledger app", hi: "हिंदी उधार-खाता ऐप" },
    descriptor: { en: "A Hindi udhaar and khata ledger for shops.", hi: "दुकानों के लिए हिंदी उधार-खाता ऐप।" },
    description: {
      en: "Track customers, credit given and money received, expenses and reports from your phone, in Hindi.",
      hi: "ग्राहक, उधार, जमा, खर्च और रिपोर्ट, सब फ़ोन से और हिंदी में।",
    },
    image: "/assets/proj-khata.webp",
    liveUrl: "https://mahakhata-v1dz.vercel.app/",
    features: [
      { en: "Customer management", hi: "ग्राहक मैनेजमेंट" },
      { en: "Udhaar & jama tracking", hi: "उधार और जमा ट्रैकिंग" },
      { en: "Expense tracking", hi: "खर्च ट्रैकिंग" },
      { en: "Reports", hi: "रिपोर्ट्स" },
    ],
    demoCategories: ["Customer Management Demo", "Udhaar and Jama Demo", "Reports Demo"],
  },
];

export const PROCESS = [
  {
    step: "01",
    title: { en: "Tell us your idea", hi: "अपना आइडिया बताएँ" },
    text: { en: "Share what you need in simple words — no technical knowledge required.", hi: "अपनी ज़रूरत साधारण शब्दों में बताएँ — तकनीकी ज्ञान ज़रूरी नहीं।" },
  },
  {
    step: "02",
    title: { en: "Discuss requirements", hi: "ज़रूरतें बात करें" },
    text: { en: "We ask a few questions and suggest the simplest solution.", hi: "हम कुछ सवाल पूछते हैं और सबसे साधारण समाधान सुझाते हैं।" },
  },
  {
    step: "03",
    title: { en: "Design your solution", hi: "अपना समाधान डिज़ाइन करें" },
    text: { en: "You see the design early, before we build.", hi: "बनाने से पहले आप डिज़ाइन देख लेते हैं।" },
  },
  {
    step: "04",
    title: { en: "Development & testing", hi: "डेवलपमेंट और टेस्टिंग" },
    text: { en: "We build it and check it works on phone and computer.", hi: "हम इसे बनाते हैं और फ़ोन-कंप्यूटर पर चेक करते हैं।" },
  },
  {
    step: "05",
    title: { en: "Launch & support", hi: "लॉन्च और सपोर्ट" },
    text: { en: "Go live, then optional help whenever you need it.", hi: "लाइव जाएँ, फिर ज़रूरत पड़ने पर वैकल्पिक मदद।" },
  },
];

export const PRICING = [
  {
    name: { en: "Starter", hi: "स्टार्टर" },
    price: "₹5,000",
    note: { en: "One-page website", hi: "वन-पेज वेबसाइट" },
    includes: [
      { en: "Responsive one-page site", hi: "रेस्पॉन्सिव वन-पेज साइट" },
      { en: "Contact & enquiry form", hi: "संपर्क और एनक्वायरी फ़ॉर्म" },
      { en: "WhatsApp button", hi: "WhatsApp बटन" },
      { en: "Hindi & English option", hi: "हिंदी और अंग्रेज़ी विकल्प" },
    ],
    excludes: { en: "Domain & hosting charged separately", hi: "डोमेन और होस्टिंग अलग से" },
  },
  {
    name: { en: "Business", hi: "बिजनेस" },
    price: "₹10,000",
    note: { en: "Multi-page website", hi: "मल्टी-पेज वेबसाइट" },
    includes: [
      { en: "Several pages", hi: "कई पेज" },
      { en: "Enquiry form + email", hi: "एनक्वायरी फ़ॉर्म + ईमेल" },
      { en: "Basic on-page SEO", hi: "बेसिक ऑन-पेज SEO" },
      { en: "Hindi & English option", hi: "हिंदी और अंग्रेज़ी विकल्प" },
    ],
    excludes: { en: "Domain & hosting charged separately", hi: "डोमेन और होस्टिंग अलग से" },
    featured: true,
  },
  {
    name: { en: "Custom", hi: "कस्टम" },
    price: "₹15,000+",
    note: { en: "Booking / billing / custom app", hi: "बुकिंग/बिलिंग/कस्टम ऐप" },
    includes: [
      { en: "Custom features", hi: "कस्टम फ़ीचर्स" },
      { en: "Login & data", hi: "लॉगिन और डेटा" },
      { en: "Final quote after a call", hi: "कॉल के बाद फाइनल कोटेशन" },
      { en: "Training & support", hi: "ट्रेनिंग और सपोर्ट" },
    ],
    excludes: { en: "Domain, hosting & extras quoted separately", hi: "डोमेन, होस्टिंग और एक्स्ट्रा अलग कोट" },
  },
];

export const FAQ = [
  {
    q: { en: "How much does a website cost?", hi: "वेबसाइट की कीमत कितनी है?" },
    a: {
      en: "A one-page site starts at ₹5,000, a multi-page business site at ₹10,000, and a custom app from ₹15,000. Domain and hosting are charged separately.",
      hi: "वन-पेज साइट ₹5,000 से, मल्टी-पेज बिजनेस साइट ₹10,000 से, और कस्टम ऐप ₹15,000 से शुरू। डोमेन और होस्टिंग अलग से।",
    },
  },
  {
    q: { en: "How long does development take?", hi: "डेवलपमेंट में कितना समय लगता है?" },
    a: {
      en: "The timeline depends on the pages and features you need. We confirm a realistic timeline after discussing requirements.",
      hi: "टाइमलाइन आपके पेज और फ़ीचर्स पर निर्भर करती है। बातचीत के बाद हम वास्तविक टाइमलाइन तय करते हैं।",
    },
  },
  {
    q: { en: "Can I get a website in Hindi?", hi: "क्या मुझे हिंदी में वेबसाइट मिल सकती है?" },
    a: {
      en: "Yes. We build sites and apps in Hindi and English, and can show a language switch on the site.",
      hi: "हाँ। हम हिंदी और अंग्रेज़ी में साइट और ऐप बनाते हैं, और साइट पर भाषा बदलने का विकल्प भी दे सकते हैं।",
    },
  },
  {
    q: { en: "Can you build a custom mobile-friendly application?", hi: "क्या आप कस्टम मोबाइल-फ्रेंडली ऐप बना सकते हैं?" },
    a: {
      en: "Yes. We build web applications that work on phones, tablets and computers, and can be installed like an app.",
      hi: "हाँ। हम वेब एप्लिकेशन बनाते हैं जो फ़ोन, टैबलेट और कंप्यूटर पर चलते हैं, और ऐप की तरह इंस्टॉल हो सकते हैं।",
    },
  },
  {
    q: { en: "Do you provide maintenance?", hi: "क्या आप मेंटेनेंस देते हैं?" },
    a: {
      en: "Yes, as an optional service — updates, backups, security checks and help when you need it.",
      hi: "हाँ, वैकल्पिक सेवा के रूप में — अपडेट, बैकअप, सिक्योरिटी चेक और ज़रूरत पर मदद।",
    },
  },
  {
    q: { en: "Can I see a demo before ordering?", hi: "ऑर्डर से पहले क्या डेमो देख सकता हूँ?" },
    a: {
      en: "Yes. We can show you our existing products (HotelBill Pro, Mahamaya POS, MahaKhata) and a preview of your design before building.",
      hi: "हाँ। हम अपने मौजूदा प्रोडक्ट्स (HotelBill Pro, Mahamaya POS, MahaKhata) और बनाने से पहले आपके डिज़ाइन का प्रीव्यू दिखा सकते हैं।",
    },
  },
  {
    q: { en: "Can you upgrade my existing website?", hi: "क्या आप मेरी मौजूदा वेबसाइट अपग्रेड कर सकते हैं?" },
    a: {
      en: "Yes. Share your current site and what you want to improve; we will suggest the simplest path.",
      hi: "हाँ। अपनी मौजूदा साइट और सुधार बताएँ; हम सबसे साधारण रास्ता सुझाएँगे।",
    },
  },
  {
    q: { en: "How can I contact Cubic?", hi: "Cubic से संपर्क कैसे करूँ?" },
    a: {
      en: "Use the contact form or WhatsApp on this site and share your project details.",
      hi: "इस साइट का संपर्क फ़ॉर्म या WhatsApp इस्तेमाल करें और अपने प्रोजेक्ट की जानकारी साझा करें।",
    },
  },
];

export const ABOUT = {
  title: { en: "About Cubic", hi: "Cubic के बारे में" },
  body: {
    en: "Cubic is a digital development studio that builds websites and smart business applications for small businesses, shops, hotels and restaurants. We keep technology simple so owners can focus on their work.",
    hi: "Cubic एक डिजिटल डेवलपमेंट स्टूडियो है जो छोटे बिजनेस, दुकानों, होटल और रेस्टोरेंट के लिए वेबसाइट और स्मार्ट बिजनेस ऐप बनाता है। हम टेक्नोलॉजी को साधारण रखते हैं ताकि मालिक अपने काम पर ध्यान दे सकें।",
  },
  values: [
    { en: "Simple by design", hi: "डिज़ाइन से साधारण" },
    { en: "Honest pricing", hi: "ईमानदार कीमत" },
    { en: "Built for real use", hi: "असल इस्तेमाल के लिए" },
    { en: "Support you can reach", hi: "पहुँचने वाला सपोर्ट" },
  ],
};

export const CONTACT = {
  title: { en: "Contact Cubic", hi: "Cubic से संपर्क करें" },
  intro: {
    en: "Tell us about your project and the best way to reach you.",
    hi: "अपने प्रोजेक्ट और आपसे संपर्क के सबसे अच्छे तरीके के बारे में बताएँ।",
  },
  businessTypes: [
    { en: "Shop / Retail", hi: "दुकान / रिटेल" },
    { en: "Hotel / Guest house", hi: "होटल / गेस्ट हाउस" },
    { en: "Restaurant / Café", hi: "रेस्टोरेंट / कैफ़े" },
    { en: "Service business", hi: "सर्विस बिजनेस" },
    { en: "Other", hi: "अन्य" },
  ],
  services: [
    { en: "Business website", hi: "बिजनेस वेबसाइट" },
    { en: "E-commerce", hi: "ई-कॉमर्स" },
    { en: "Web application", hi: "वेब एप्लिकेशन" },
    { en: "Hotel software", hi: "होटल सॉफ्टवेयर" },
    { en: "Restaurant POS", hi: "रेस्टोरेंट POS" },
    { en: "SEO / Maintenance", hi: "SEO / मेंटेनेंस" },
  ],
  budgets: [
    { en: "Under ₹10,000", hi: "₹10,000 से कम" },
    { en: "₹10,000 – ₹25,000", hi: "₹10,000 – ₹25,000" },
    { en: "₹25,000 – ₹50,000", hi: "₹25,000 – ₹50,000" },
    { en: "₹50,000+", hi: "₹50,000+" },
  ],
};

// Seed blog posts (truthful, original). Rendered as static pages for SEO.
export const POSTS = [
  {
    slug: "why-small-business-needs-website",
    title: { en: "Why does a small business need a website?", hi: "छोटे बिजनेस को वेबसाइट क्यों चाहिए?" },
    category: { en: "Websites", hi: "वेबसाइट्स" },
    date: "2026-11-02",
    excerpt: {
      en: "A simple website works for you 24 hours a day — even when the shop is closed.",
      hi: "एक साधारी साइट 24 घंटे आपके लिए काम करती है — भले ही दुकान बंद हो।",
    },
    body: {
      en: "Many small businesses still rely only on word of mouth. A website does not replace that — it adds to it. Customers search on Google before they visit. If they cannot find you, they may choose someone else. A one-page site with your services, phone number and a WhatsApp button is enough to start. It is open all day, builds trust, and collects enquiries while you sleep.",
      hi: "कई छोटे बिजनेस सिर्फ वर्ड ऑफ माउथ पर निर्भर करते हैं। वेबसाइट उसे बदलती नहीं — उसमें जुड़ती है। ग्राहक आपके पास आने से पहले गूगल पर सर्च करते हैं। अगर वे आपको नहीं ढूँढ पाएँ, तो किसी और को चुन सकते हैं। आपकी सेवाओं, फ़ोन नंबर और WhatsApp बटन वाली वन-पेज साइट शुरुआत के लिए काफी है। वह पूरे दिन खुली रहती है, भरोसा बनाती है, और सोते समय भी एनक्वायरी लेती है।",
    },
  },
  {
    slug: "website-vs-mobile-app",
    title: { en: "Website vs mobile application", hi: "वेबसाइट बनाम मोबाइल ऐप" },
    category: { en: "Strategy", hi: "रणनीति" },
    date: "2026-11-18",
    excerpt: {
      en: "Start with a website. Move to an app only when you have a clear repeat-use need.",
      hi: "वेबसाइट से शुरू करें। ऐप की तरफ तभी जाएँ जब साफ़ रिपीट-यूज़ ज़रूरत हो।",
    },
    body: {
      en: "A website is faster and cheaper to build, works on any phone through the browser, and is easy to find on Google. A mobile app is better when customers use your tool every day, need to work offline, or want quick access from their home screen. For most small businesses, a mobile-friendly website is the right first step. We can later package it as an installable app if needed.",
      hi: "वेबसाइट बनाना तेज़ और सस्ता होता है, ब्राउज़र से किसी भी फ़ोन पर चलती है, और गूगल पर मिल जाती है। मोबाइल ऐप तब बेहतर है जब ग्राहक रोज़ इस्तेमाल करें, ऑफ़लाइन काम करना हो, या होम स्क्रीन से तेज़ एक्सेस चाहें। ज़्यादातर छोटे बिजनेस के लिए मोबाइल-फ्रेंडली वेबसाइट सही पहला कदम है। बाद में ज़रूरत हो तो इसे इंस्टॉलेबल ऐप बना सकते हैं।",
    },
  },
  {
    slug: "how-hotel-management-software-works",
    title: { en: "How hotel management software works", hi: "होटल मैनेजमेंट सॉफ्टवेयर कैसे काम करता है" },
    category: { en: "Products", hi: "प्रोडक्ट्स" },
    date: "2026-12-05",
    excerpt: {
      en: "One screen handles rooms, reservations, guests and billing — no paper register needed.",
      hi: "एक ही स्क्रीन कमरे, रिज़र्वेशन, गेस्ट और बिलिंग संभालती है — कागज़ की रजिस्टर की ज़रूरत नहीं।",
    },
    body: {
      en: "Hotel management software keeps room availability, bookings and guest records in one place. When a guest arrives, the front desk checks them in, assigns a room, and the system tracks their folio as they order food or services. At checkout, a single bill is generated. Managers see reports of occupancy and revenue without manual maths. Our HotelBill Pro works this way and is used daily at a working hotel.",
      hi: "होटल मैनेजमेंट सॉफ्टवेयर कमरे की उपलब्धता, बुकिंग और गेस्ट रिकॉर्ड एक ही जगह रखता है। गेस्ट आता है तो फ्रंट डेस्क चेक-इन करता है, कमरा असाइन करता है, और सिस्टम उनका फ़ोलियो ट्रैक करता है जैसे-जैसे वे खाना या सेवा लेते हैं। चेकआउट पर एक ही बिल बनता है। मैनेजर को ऑक्यूपेंसी और रेवेन्यू की रिपोर्ट बिना हाथ का हिसाब दिखती है। हमारा HotelBill Pro ऐसे ही काम करता है और एक चलते होटल में रोज़ इस्तेमाल होता है।",
    },
  },
  {
    slug: "benefits-of-restaurant-pos-software",
    title: { en: "Benefits of restaurant POS software", hi: "रेस्टोरेंट POS सॉफ्टवेयर के फायदे" },
    category: { en: "Products", hi: "प्रोडक्ट्स" },
    date: "2026-12-12",
    excerpt: {
      en: "Faster billing, fewer mistakes, and a clear view of your day's sales.",
      hi: "तेज़ बिलिंग, कम गलतियाँ, और दिन की बिक्री का साफ़ नज़ारा।",
    },
    body: {
      en: "A restaurant POS makes billing quick with item codes, sends KOTs to the kitchen, and prints clean bills. It reduces errors from handwriting and helps track which dishes sell best. At the end of the day, one report shows total sales, so you always know how the day went. Our Mahamaya POS is built in Hindi for everyday restaurant use.",
      hi: "रेस्टोरेंट POS आइटम कोड से बिलिंग तेज़ करता है, किचन को KOT भेजता है, और साफ़ बिल प्रिंट करता है। यह हाथ से लिखने की गलतियाँ कम करता है और बताता है कौन-सी डिश ज़्यादा बिकती है। दिन के अंत में एक रिपोर्ट कुल बिक्री दिखाती है, ताकि आपको पता चले दिन कैसा गया। हमारा Mahamaya POS रोज़ के रेस्टोरेंट इस्तेमाल के लिए हिंदी में बना है।",
    },
  },
  {
    slug: "how-digital-billing-helps-small-businesses",
    title: { en: "How digital billing helps small businesses", hi: "डिजिटल बिलिंग छोटे बिजनेस की कैसे मदद करती है" },
    category: { en: "Products", hi: "प्रोडक्ट्स" },
    date: "2026-12-20",
    excerpt: {
      en: "Track who owes you and what you received — from your phone, in Hindi.",
      hi: "कौन उधारी दे रहा है और क्या मिला — फ़ोन से, हिंदी में ट्रैक करें।",
    },
    body: {
      en: "Digital billing replaces the paper ledger. You record each customer's credit and payment on your phone, see the balance at a glance, and send reminders politely. It avoids forgotten entries and arguments about amounts. Our MahaKhata app is a simple Hindi ledger built for shops.",
      hi: "डिजिटल बिलिंग कागज़ की खाता-बही की जगह लेती है। आप अपने फ़ोन पर हर ग्राहक का उधार और भुगतान रिकॉर्ड करते हैं, बैलेंस एक नज़र में देखते हैं, और नरमी से रिमाइंडर भेजते हैं। इससे भूली हुई एंट्री और रकम को लेकर झगड़े बचते हैं। हमारा MahaKhata ऐप दुकानों के लिए बनी एक साधारण हिंदी खाता है।",
    },
  },
];

export const FOOTER = {
  note: {
    en: "Simple, honest digital solutions for small businesses.",
    hi: "छोटे बिजनेस के लिए साधारण, ईमानदार डिजिटल समाधान।",
  },
  groups: [
    {
      title: { en: "Services", hi: "सेवाएँ" },
      links: [
        { slug: "services/website-development", label: { en: "Website Development", hi: "वेबसाइट डेवलपमेंट" } },
        { slug: "services/ecommerce-development", label: { en: "E-commerce", hi: "ई-कॉमर्स" } },
        { slug: "services/web-application-development", label: { en: "Web Applications", hi: "वेब एप्लिकेशन" } },
        { slug: "services/hotel-management-software", label: { en: "Hotel Software", hi: "होटल सॉफ्टवेयर" } },
        { slug: "services/restaurant-pos-software", label: { en: "Restaurant POS", hi: "रेस्टोरेंट POS" } },
        { slug: "services/seo-services", label: { en: "SEO", hi: "SEO" } },
      ],
    },
    {
      title: { en: "Products", hi: "प्रोडक्ट्स" },
      links: [
        { slug: "products/hotelbill-pro", label: { en: "HotelBill Pro", hi: "HotelBill Pro" } },
        { slug: "products/mahamaya-pos", label: { en: "Mahamaya POS", hi: "महामाया POS" } },
        { slug: "products/mahakhata", label: { en: "MahaKhata", hi: "महाखाता" } },
        { slug: "products", label: { en: "All products", hi: "सभी प्रोडक्ट्स" } },
      ],
    },
    {
      title: { en: "Company", hi: "कंपनी" },
      links: [
        { slug: "about", label: { en: "About", hi: "हमारे बारे में" } },
        { slug: "portfolio", label: { en: "Our Work", hi: "हमारा काम" } },
        { slug: "videos", label: { en: "Video Gallery", hi: "वीडियो गैलरी" } },
        { slug: "blog", label: { en: "Blog", hi: "ब्लॉग" } },
        { slug: "contact", label: { en: "Contact", hi: "संपर्क" } },
        { slug: "privacy", label: { en: "Privacy Policy", hi: "प्राइवेसी पॉलिसी" } },
        { slug: "terms", label: { en: "Terms & Conditions", hi: "नियम और शर्तें" } },
      ],
    },
  ],
};

export const VIDEO_CATEGORIES = [
  ...new Set([
    "Application Demo",
    "Website Demo",
    "Hotel Software",
    "Restaurant Software",
    "Business Applications",
    "Tutorials",
    "Product Walkthroughs",
    ...PRODUCTS.flatMap((product) => product.demoCategories),
  ]),
];
