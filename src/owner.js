/* Cubic owner dashboard — vanilla JS, same-origin API and existing session cookies. */
(() => {
  "use strict";
  const app = document.getElementById("owner-app");
  if (!app) return;
  const esc = (value = "") => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const getCookie = (name) => {
    const part = document.cookie.split(";").map((item) => item.trim()).find((item) => item.startsWith(`${name}=`));
    return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
  };
  let csrf = getCookie("cubic_csrf");
  const state = { section: "overview", overview: null, videos: [], projectForm: null, videoForm: null, notice: "" };
  let categories = ["Application Demo", "Website Demo", "Hotel Software", "Restaurant Software", "Business Applications", "Tutorials", "Product Walkthroughs"];
  const productOptions = [{ value: "", label: "General / all products" }, { value: "hotelbill-pro", label: "HotelBill Pro" }, { value: "mahamaya-pos", label: "Mahamaya POS" }, { value: "mahakhata", label: "MahaKhata" }];
  const sections = [
    ["overview", "Overview"], ["projects", "Projects"], ["videos", "Videos"],
    ["services", "Services"], ["blog", "Blog"], ["enquiries", "Enquiries"],
    ["settings", "Settings"], ["seo", "SEO"],
  ];

  async function api(path, options = {}) {
    const { json, ...init } = options;
    const method = String(init.method || "GET").toUpperCase();
    const headers = new Headers(init.headers || {});
    if (json !== undefined) {
      headers.set("Content-Type", "application/json");
      init.body = JSON.stringify(json);
    }
    const isWrite = !["GET", "HEAD", "OPTIONS"].includes(method);
    if (isWrite && !csrf) {
      const sessionResponse = await fetch("/api/auth/session", { credentials: "same-origin" });
      const session = await sessionResponse.json().catch(() => ({}));
      csrf = session.csrf || getCookie("cubic_csrf");
    }
    if (isWrite && csrf) headers.set("x-cubic-csrf", csrf);
    const response = await fetch(`/api${path}`, { ...init, method, headers, credentials: "same-origin" });
    const data = await response.json().catch(() => ({}));
    if (data.csrf) csrf = data.csrf;
    if (!response.ok) {
      const error = new Error(data.error || `Request failed (${response.status}).`);
      error.status = response.status;
      throw error;
    }
    return data;
  }

  const input = (name, label, value = "", type = "text", required = false) =>
    `<div class="field"><label>${esc(label)}<input name="${esc(name)}" type="${esc(type)}" value="${esc(value)}"${required ? " required" : ""}></label></div>`;
  const textarea = (name, label, value = "") =>
    `<div class="field"><label>${esc(label)}<textarea name="${esc(name)}">${esc(value)}</textarea></label></div>`;
  const select = (name, label, values, selected = "") =>
    `<div class="field"><label>${esc(label)}<select name="${esc(name)}">${values.map((item) => {
      const value = typeof item === "string" ? item : item.value;
      const text = typeof item === "string" ? item : item.label;
      return `<option value="${esc(value)}"${String(selected) === String(value) ? " selected" : ""}>${esc(text)}</option>`;
    }).join("")}</select></label></div>`;
  const check = (name, label, checked = false) =>
    `<label class="check"><input type="checkbox" name="${esc(name)}"${checked ? " checked" : ""}> ${esc(label)}</label>`;
  const safeLink = (value) => {
    const url = String(value || "");
    return (url.startsWith("/") && !url.startsWith("//")) || /^https?:\/\//i.test(url) ? url : "";
  };
  const date = (value) => value ? String(value).slice(0, 10) : "—";
  const listText = (value) => Array.isArray(value) ? value.join(", ") : String(value || "");

  function authPage(mode, error = "") {
    const setup = mode === "setup";
    app.innerHTML = `<main class="owner-auth"><section class="card">
      <a class="brand" href="/">Cubic<span class="brand-dot">.</span></a>
      <h1>${setup ? "Create the first owner account" : "Owner sign in"}</h1>
      <p>${setup ? "Set up the private dashboard once. The setup key is kept only on your server." : "Use the owner email and password you saved."}</p>
      ${error ? `<p class="owner-error" role="alert">${esc(error)}</p>` : ""}
      <form class="owner-form" data-auth-form="${setup ? "setup" : "login"}">
        ${setup ? input("name", "Owner name", "", "text", true) : ""}
        ${input("email", "Email", "", "email", true)}
        ${input("password", "Password", "", "password", true)}
        ${setup ? input("setupKey", "Private setup key", "", "password", true) : ""}
        <div class="owner-status ${error ? "error" : ""}" role="status" aria-live="polite"></div>
        <div class="form-actions"><button class="btn btn-primary" type="submit">${setup ? "Create owner account" : "Sign in"}</button><a class="btn btn-ghost" href="/">Back to website</a></div>
      </form>
    </section></main>`;
  }

  function fatal(error) {
    app.innerHTML = `<main class="owner-auth"><section class="card"><h1>Dashboard unavailable</h1><p class="owner-error" role="alert">${esc(error.message || "The server could not be reached.")}</p><p>Check that the Netlify API function is deployed, then try again.</p><button class="btn btn-primary" data-action="retry">Try again</button> <a class="btn btn-ghost" href="/">Back to website</a></section></main>`;
  }

  function notice() {
    return state.notice ? `<p class="owner-status success" role="status">${esc(state.notice)}</p>` : "";
  }

  function projectForm(project) {
    return `<form class="owner-form owner-form-card" data-form="project" data-id="${esc(project.id || "")}">
      <h2>${project.id ? "Edit project" : "Add a project"}</h2><p>Published projects appear in the public portfolio. Drafts stay private.</p>
      <div class="form-row">${input("name", "Project name (English)", project.name, "text", true)}${input("nameHi", "Project name (Hindi)", project.nameHi)}</div>
      <div class="form-row">${input("descriptor", "Short description (English)", project.descriptor)}${input("descriptorHi", "Short description (Hindi)", project.descriptorHi)}</div>
      ${textarea("description", "Full description (English)", project.description)}${textarea("descriptionHi", "Full description (Hindi)", project.descriptionHi)}
      <div class="form-row">${input("category", "Category", project.category)}${input("type", "Type", project.type)}${input("year", "Year", project.year)}${input("liveUrl", "Live project URL", project.liveUrl, "url")}</div>
      ${input("image", "Image URL or uploaded image path", project.image)}${input("tags", "Tags (comma separated)", listText(project.tags))}${input("stack", "Technology (comma separated)", listText(project.stack))}
      <div class="field"><label>Replace image (JPG, PNG or WebP, max 4.5 MB)<input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp"></label></div>
      <div class="form-row">${select("status", "Visibility", ["draft", "published"], project.status || "draft")}${check("featured", "Feature this project", !!project.featured)}</div>
      <div class="owner-status" role="status" aria-live="polite"></div><div class="form-actions"><button class="btn btn-primary" type="submit">Save project</button><button class="btn btn-ghost" type="button" data-action="cancel-project">Cancel</button></div>
    </form>`;
  }

  function projectItem(project) {
    const link = safeLink(project.liveUrl || project.link);
    return `<article class="owner-list-item"><h3>${esc(project.name || "Untitled")} <span class="owner-badge ${esc(project.status)}">${esc(project.status || "draft")}</span>${project.featured ? '<span class="owner-badge">featured</span>' : ""}</h3>
      <p>${esc(project.descriptor || "")}</p><p class="owner-small">${esc(project.category || "")} ${project.year ? `· ${esc(date(project.year))}` : ""}</p>
      <div class="owner-card-actions">${link ? `<a class="btn btn-ghost" href="${esc(link)}" target="_blank" rel="noopener">Open live project</a>` : ""}<button class="btn btn-outline" data-action="edit-project" data-id="${esc(project.id)}">Edit</button><button class="btn btn-ghost" data-action="delete-project" data-id="${esc(project.id)}">Delete</button></div></article>`;
  }

  function projectsSection() {
    const projects = state.overview.projects || [];
    return `<section class="owner-section"><div class="owner-section-head"><h2>Projects</h2><button class="btn btn-primary" data-action="new-project">+ Add project</button></div>${notice()}${state.projectForm ? projectForm(state.projectForm) : ""}<div class="owner-list">${projects.length ? projects.map(projectItem).join("") : '<p class="owner-empty">No projects yet. Add your first real project.</p>'}</div></section>`;
  }

  function videoForm(video) {
    const cats = categories.includes(video.category) || !video.category ? categories : [video.category, ...categories];
    const products = productOptions.some((item) => item.value === (video.product || "")) ? productOptions : [{ value: video.product, label: video.product }, ...productOptions];
    return `<form class="owner-form owner-form-card" data-form="video" data-id="${esc(video.id || "")}">
      <h2>${video.id ? "Edit video" : "Add a video"}</h2><p>Paste a YouTube or Vimeo link. The player loads only after a visitor clicks it; videos are never uploaded to Blobs.</p>
      <div class="form-row">${input("title", "Title (English)", video.title, "text", true)}${input("titleHi", "Title (Hindi)", video.titleHi)}</div>
      ${input("url", "YouTube or Vimeo URL", video.url || "", "url", true)}
      <div class="form-row">${select("category", "Category", cats, video.category || categories[0])}${select("product", "Related product", products, video.product || "")}</div>
      ${textarea("description", "Description (English)", video.description)}${textarea("descriptionHi", "Description (Hindi)", video.descriptionHi)}
      <div class="form-row">${select("status", "Visibility", ["draft", "published"], video.status || "draft")}${check("featured", "Feature this video", !!video.featured)}</div>
      <div class="owner-status" role="status" aria-live="polite"></div><div class="form-actions"><button class="btn btn-primary" type="submit">Save video</button><button class="btn btn-ghost" type="button" data-action="cancel-video">Cancel</button></div>
    </form>`;
  }

  function videoItem(video) {
    return `<article class="owner-list-item"><h3>${esc(video.title || "Untitled video")} <span class="owner-badge ${esc(video.status)}">${esc(video.status || "draft")}</span></h3><p>${esc(video.provider || "")} · ${esc(video.category || "Uncategorised")}${video.product ? ` · ${esc(video.product)}` : ""}</p><p class="owner-small">${esc(video.url || "")}</p><div class="owner-card-actions"><button class="btn btn-outline" data-action="edit-video" data-id="${esc(video.id)}">Edit</button><button class="btn btn-ghost" data-action="delete-video" data-id="${esc(video.id)}">Delete</button>${video.status === "published" ? `<a class="btn btn-ghost" href="/videos/" target="_blank" rel="noopener">View gallery</a>` : ""}</div></article>`;
  }

  function videosSection() {
    return `<section class="owner-section"><div class="owner-section-head"><h2>Videos</h2><button class="btn btn-primary" data-action="new-video">+ Add video</button></div>${notice()}<p class="owner-note">Only published videos appear in the public gallery. YouTube uses the privacy-enhanced nocookie player; neither provider is contacted until a visitor loads a video.</p>${state.videoForm ? videoForm(state.videoForm) : ""}<div class="owner-list">${state.videos.length ? state.videos.map(videoItem).join("") : '<p class="owner-empty">No videos yet. Add a YouTube or Vimeo link to create the first demo.</p>'}</div></section>`;
  }

  function servicesSection() {
    const services = state.overview.services || [];
    return `<section class="owner-section"><div class="owner-section-head"><h2>Services</h2><a class="btn btn-ghost" href="/services/" target="_blank" rel="noopener">View public page</a></div>${notice()}<p class="owner-note">These are the real services shared by the public site and this dashboard. Static service pages are generated from the same content source at build time.</p><div class="owner-grid">${services.map((service) => `<article class="owner-card card"><h3>${esc(service.name?.en || service.name || "Service")}</h3><p>${esc(service.desc?.en || service.desc || "")}</p>${service.slug && service.detail ? `<a href="/services/${esc(service.slug)}/" target="_blank" rel="noopener">Open service page →</a>` : ""}</article>`).join("")}</div></section>`;
  }

  function blogSection() {
    const posts = state.overview.posts || [];
    return `<section class="owner-section"><div class="owner-section-head"><h2>Blog</h2><a class="btn btn-ghost" href="/blog/" target="_blank" rel="noopener">View public page</a></div>${notice()}<p class="owner-note">Original, crawlable articles are generated from the shared content source. No testimonials or invented results are included.</p><div class="owner-list">${posts.map((post) => `<article class="owner-list-item"><h3>${esc(post.title?.en || post.title || "Post")}</h3><p>${esc(post.date || "")} · ${esc(post.category?.en || post.category || "")}</p><p>${esc(post.excerpt?.en || post.excerpt || "")}</p><a href="/blog/${esc(post.slug)}/" target="_blank" rel="noopener">Read article →</a></article>`).join("")}</div></section>`;
  }

  function enquiryItem(enquiry) {
    const statusOptions = ["new", "read", "contacted", "archived"];
    const contact = enquiry.email ? `<a href="mailto:${esc(enquiry.email)}">${esc(enquiry.email)}</a>` : "No email supplied";
    return `<article class="owner-list-item"><h3>${esc(enquiry.name || "Enquiry")} <span class="owner-badge ${esc(enquiry.status)}">${esc(enquiry.status || "new")}</span></h3><p>${esc(enquiry.reference || "")} · ${esc(date(enquiry.created))} · ${esc(enquiry.service || "General")}</p><p>${contact}${enquiry.whatsapp ? ` · WhatsApp ${esc(enquiry.whatsapp)}` : ""}</p>
      <details class="owner-details"><summary>View enquiry and notes</summary><dl><dt>Message</dt><dd>${esc(enquiry.details || "")}</dd><dt>Business</dt><dd>${esc(enquiry.business || enquiry.company || "—")}</dd><dt>Budget</dt><dd>${esc(enquiry.budget || "—")}</dd><dt>Email status</dt><dd>${esc(enquiry.mailStatus || "unknown")} ${enquiry.mailError ? `— ${esc(enquiry.mailError)}` : ""}</dd></dl>
      <form class="owner-form" data-form="enquiry" data-id="${esc(enquiry.id)}">${select("status", "Status", statusOptions, enquiry.status || "new")}${textarea("notes", "Private notes", enquiry.notes || "")}<div class="owner-status" role="status" aria-live="polite"></div><div class="form-actions"><button class="btn btn-primary" type="submit">Save enquiry</button><button class="btn btn-ghost" type="button" data-action="resend-enquiry" data-id="${esc(enquiry.id)}">Resend email</button></div></form></details></article>`;
  }

  function enquiriesSection() {
    const enquiries = state.overview.enquiries || [];
    return `<section class="owner-section"><div class="owner-section-head"><h2>Enquiries</h2><button class="btn btn-ghost" data-action="refresh">Refresh inbox</button></div>${notice()}<p class="owner-muted">${enquiries.length} enquir${enquiries.length === 1 ? "y" : "ies"} saved in Blobs. Email delivery is separate, so a mail failure never loses the enquiry.</p><div class="owner-list">${enquiries.length ? enquiries.map(enquiryItem).join("") : '<p class="owner-empty">No enquiries yet.</p>'}</div></section>`;
  }

  function settingsSection() {
    const settings = state.overview.settings || {};
    return `<section class="owner-section"><div class="owner-section-head"><h2>Settings</h2></div>${notice()}<form class="owner-form owner-form-card" data-form="settings"><h2>Enquiry email</h2><p>Resend is configured on the server: <strong>${state.overview.mail?.configured ? "yes" : "not yet"}</strong>. Recipients can be up to five comma-separated email addresses.</p>${input("recipients", "Recipient email addresses", settings.recipients || "")}<div class="form-row">${check("emailEnabled", "Send enquiry emails", settings.emailEnabled !== false)}${check("showConcepts", "Show concept projects (not recommended)", settings.showConcepts === true)}</div><div class="owner-status" role="status" aria-live="polite"></div><div class="form-actions"><button class="btn btn-primary" type="submit">Save settings</button></div></form></section>`;
  }

  function seoSection() {
    return `<section class="owner-section"><div class="owner-section-head"><h2>SEO & crawling</h2></div>${notice()}<p class="owner-note">The sitemap and robots.txt are generated for the domain being visited. The owner panel is excluded from indexing.</p><div class="owner-seo-links"><a href="/sitemap.xml" target="_blank" rel="noopener"><span>Sitemap.xml<small> All public static routes with language alternates</small></span><span>Open →</span></a><a href="/robots.txt" target="_blank" rel="noopener"><span>Robots.txt<small> API and owner-panel exclusions</small></span><span>Open →</span></a></div><div class="owner-grid"><article class="owner-card card"><h3>On every public page</h3><p>Unique title and description, canonical URL, Open Graph tags, JSON-LD where relevant, and English/Hindi/x-default alternates.</p></article><article class="owner-card card"><h3>Privacy & security</h3><p>Owner page: noindex, nofollow and no-store. API responses: noindex. Security headers and a video-safe Content Security Policy are set in Netlify.</p></article></div><p class="owner-small" id="seo-route-count"></p></section>`;
  }

  function overviewSection() {
    const o = state.overview;
    return `<section class="owner-section"><div class="owner-section-head"><h2>Welcome back</h2><button class="btn btn-ghost" data-action="refresh">Refresh data</button></div>${notice()}<div class="owner-grid three"><article class="owner-card card"><h3>${(o.projects || []).length}</h3><p>Projects saved</p><button class="btn btn-outline" data-section="projects">Manage projects</button></article><article class="owner-card card"><h3>${state.videos.length}</h3><p>Videos saved</p><button class="btn btn-outline" data-section="videos">Manage videos</button></article><article class="owner-card card"><h3>${(o.enquiries || []).length}</h3><p>Enquiries saved</p><button class="btn btn-outline" data-section="enquiries">Open inbox</button></article></div><p class="owner-note">These are live counts from your saved data, not marketing statistics. Use the sections above to manage the actual website content.</p></section>`;
  }

  function sectionContent() {
    return ({ overview: overviewSection, projects: projectsSection, videos: videosSection, services: servicesSection, blog: blogSection, enquiries: enquiriesSection, settings: settingsSection, seo: seoSection })[state.section]();
  }

  function renderDashboard() {
    const title = sections.find(([key]) => key === state.section)?.[1] || "Dashboard";
    app.innerHTML = `<div class="owner-shell"><aside class="owner-sidebar"><a class="brand" href="/">Cubic<span class="brand-dot">.</span></a><nav aria-label="Dashboard sections">${sections.map(([key, label]) => `<button class="owner-nav-button${state.section === key ? " active" : ""}" data-section="${key}" aria-current="${state.section === key ? "page" : "false"}">${label}<span aria-hidden="true">→</span></button>`).join("")}</nav><div class="owner-sidebar-bottom"><a href="/" target="_blank" rel="noopener">View website ↗</a><button class="btn btn-ghost" data-action="logout">Log out</button></div></aside><main class="owner-main"><div class="owner-topbar"><div><h1>${title}</h1><p>Signed in as ${esc(state.overview ? "owner" : "")}</p></div><div class="owner-topbar-actions"><button class="btn btn-ghost" data-action="refresh">Refresh</button></div></div><div id="owner-section">${sectionContent()}</div></main></div>`;
    if (state.section === "seo") loadRouteCount();
  }

  async function loadRouteCount() {
    const target = document.getElementById("seo-route-count");
    if (!target) return;
    try {
      const response = await fetch("/sitemap.xml", { credentials: "same-origin" });
      const text = await response.text();
      const count = (text.match(/<url>/g) || []).length;
      target.textContent = response.ok ? `${count} public URLs are currently listed in the sitemap.` : "The sitemap could not be read.";
    } catch (_) { target.textContent = "The sitemap could not be read."; }
  }

  async function loadDashboard() {
    const [overview, videoData] = await Promise.all([api("/admin/overview"), api("/admin/videos")]);
    state.overview = overview;
    if (Array.isArray(overview.videoCategories) && overview.videoCategories.length) categories = overview.videoCategories;
    state.videos = Array.isArray(videoData.videos) ? videoData.videos : [];
    renderDashboard();
  }

  function formError(form, message, success = false) {
    const status = form.querySelector(".owner-status");
    if (status) { status.textContent = message; status.className = `owner-status ${success ? "success" : "error"}`; }
  }
  function busy(form, value) {
    const button = form.querySelector("button[type=submit]");
    if (button) button.disabled = value;
  }
  function split(value) { return String(value || "").split(",").map((item) => item.trim()).filter(Boolean); }

  async function uploadImage(file) {
    const data = new FormData();
    data.append("image", file);
    const result = await api("/admin/uploads", { method: "POST", body: data });
    return result.url;
  }

  app.addEventListener("submit", async (event) => {
    const form = event.target.closest("form");
    if (!form) return;
    event.preventDefault();
    const auth = form.dataset.authForm;
    if (auth) {
      busy(form, true); formError(form, "Please wait…");
      const data = Object.fromEntries(new FormData(form).entries());
      try {
        const result = await api(`/auth/${auth}`, { method: "POST", json: data });
        if (result.user) { state.notice = ""; await loadDashboard(); }
      } catch (error) { formError(form, error.message); }
      finally { busy(form, false); }
      return;
    }
    const kind = form.dataset.form;
    if (!kind) return;
    busy(form, true); formError(form, "Saving…");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      if (kind === "project") {
        const id = form.dataset.id;
        data.featured = form.elements.featured.checked;
        data.tags = split(data.tags); data.stack = split(data.stack);
        if (data.imageFile && data.imageFile.size) data.image = await uploadImage(data.imageFile);
        delete data.imageFile;
        await api(id ? `/admin/projects/${encodeURIComponent(id)}` : "/admin/projects", { method: id ? "PUT" : "POST", json: data });
        state.projectForm = null; state.notice = "Project saved.";
      } else if (kind === "video") {
        const id = form.dataset.id;
        data.featured = form.elements.featured.checked;
        await api(id ? `/admin/videos/${encodeURIComponent(id)}` : "/admin/videos", { method: id ? "PUT" : "POST", json: data });
        state.videoForm = null; state.notice = "Video saved.";
      } else if (kind === "enquiry") {
        const id = form.dataset.id;
        await api(`/admin/enquiries/${encodeURIComponent(id)}`, { method: "PATCH", json: { status: data.status, notes: data.notes } });
        state.notice = "Enquiry updated.";
      } else if (kind === "settings") {
        data.emailEnabled = form.elements.emailEnabled.checked;
        data.showConcepts = form.elements.showConcepts.checked;
        await api("/admin/settings", { method: "PUT", json: data });
        state.notice = "Settings saved.";
      }
      await loadDashboard();
    } catch (error) { formError(form, error.message); }
    finally { busy(form, false); }
  });

  app.addEventListener("click", async (event) => {
    const sectionButton = event.target.closest("[data-section]");
    if (sectionButton) {
      state.section = sectionButton.dataset.section;
      state.projectForm = null; state.videoForm = null; state.notice = "";
      renderDashboard();
      return;
    }
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    try {
      if (action === "retry") return init();
      if (action === "refresh") { state.notice = ""; await loadDashboard(); return; }
      if (action === "logout") {
        await api("/auth/logout", { method: "POST", json: {} });
        state.overview = null; state.videos = [];
        state.section = "overview"; state.projectForm = null; state.videoForm = null; state.notice = "";
        // Logout clears the owner cookies. Establish a fresh guest session and
        // CSRF token before showing the login form.
        await api("/auth/session");
        authPage("login");
        return;
      }
      if (action === "new-project") { state.projectForm = { status: "draft" }; renderDashboard(); return; }
      if (action === "cancel-project") { state.projectForm = null; renderDashboard(); return; }
      if (action === "edit-project") { state.projectForm = (state.overview.projects || []).find((item) => item.id === id) || {}; renderDashboard(); return; }
      if (action === "delete-project") {
        if (!window.confirm("Delete this project? This cannot be undone.")) return;
        await api(`/admin/projects/${encodeURIComponent(id)}`, { method: "DELETE" }); state.notice = "Project deleted."; await loadDashboard(); return;
      }
      if (action === "new-video") { state.videoForm = { status: "draft", category: categories[0] }; renderDashboard(); return; }
      if (action === "cancel-video") { state.videoForm = null; renderDashboard(); return; }
      if (action === "edit-video") { state.videoForm = state.videos.find((item) => item.id === id) || {}; renderDashboard(); return; }
      if (action === "delete-video") {
        if (!window.confirm("Delete this video? This cannot be undone.")) return;
        await api(`/admin/videos/${encodeURIComponent(id)}`, { method: "DELETE" }); state.notice = "Video deleted."; await loadDashboard(); return;
      }
      if (action === "resend-enquiry") { await api(`/admin/enquiries/${encodeURIComponent(id)}/resend`, { method: "POST", json: {} }); state.notice = "Email delivery was attempted. Check the enquiry status."; await loadDashboard(); return; }
    } catch (error) { state.notice = ""; window.alert(error.message || "The request failed."); }
  });

  async function init() {
    try {
      const session = await api("/auth/session");
      if (!session.initialized) return authPage("setup");
      if (!session.user) return authPage("login");
      await loadDashboard();
    } catch (error) { fatal(error); }
  }

  init();
})();
