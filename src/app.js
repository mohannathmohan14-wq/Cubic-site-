/* Cubic public site — no framework, no autoplay, no third-party video requests until clicked. */
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const esc = (value = "") => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const bi = (en, hi) => `<span class="bi"><span lang="en" data-lang="en">${esc(en)}</span><span lang="hi" data-lang="hi" hidden>${esc(hi || en)}</span></span>`;
  const getCookie = (name) => {
    const part = document.cookie.split(";").map((item) => item.trim()).find((item) => item.startsWith(`${name}=`));
    return part ? decodeURIComponent(part.slice(name.length + 1)) : "";
  };
  let csrf = getCookie("cubic_csrf");
  let currentLang = "en";

  async function request(path, options = {}) {
    const { json, ...init } = options;
    const method = String(init.method || "GET").toUpperCase();
    const headers = new Headers(init.headers || {});
    if (json !== undefined) {
      headers.set("Content-Type", "application/json");
      init.body = JSON.stringify(json);
    }
    const isWrite = !["GET", "HEAD", "OPTIONS"].includes(method);
    if (isWrite && !csrf) {
      // The session endpoint also issues the CSRF cookie for a first-time visitor.
      const sessionResponse = await fetch("/api/auth/session", { credentials: "same-origin" });
      const session = await sessionResponse.json().catch(() => ({}));
      if (session.csrf) csrf = session.csrf;
      else csrf = getCookie("cubic_csrf");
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

  function applyLanguage(lang, updateUrl = false) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;
    document.documentElement.dataset.lang = currentLang;
    $$(".bi > [data-lang]").forEach((node) => { node.hidden = node.dataset.lang !== currentLang; });
    $$("[data-ph-en][data-ph-hi]").forEach((node) => {
      node.setAttribute("placeholder", node.getAttribute(`data-ph-${currentLang}`) || "");
    });
    $$("option[data-en][data-hi]").forEach((option) => {
      option.textContent = option.dataset[currentLang];
    });
    const toggle = $("#langToggle");
    if (toggle) toggle.setAttribute("aria-label", currentLang === "en" ? "Switch to Hindi" : "Switch to English");
    const url = new URL(window.location.href);
    if (updateUrl) {
      if (currentLang === "hi") url.searchParams.set("lang", "hi");
      else url.searchParams.delete("lang");
      window.history.replaceState(null, "", url);
    }
    const absolute = `${window.location.origin}${url.pathname}${url.search}`;
    const canonical = $("link[rel=canonical]");
    if (canonical) canonical.setAttribute("href", absolute);
    const ogUrl = $("meta[property='og:url']");
    if (ogUrl) ogUrl.setAttribute("content", absolute);
    $$("link[rel=alternate][hreflang]").forEach((link) => {
      const hreflang = link.getAttribute("hreflang");
      link.setAttribute("href", `${window.location.origin}${url.pathname}${hreflang === "hi" ? "?lang=hi" : ""}`);
    });
    try { localStorage.setItem("cubic-lang", currentLang); } catch (_) {}
  }

  function initLanguage() {
    let saved = "";
    try { saved = localStorage.getItem("cubic-lang") || ""; } catch (_) {}
    const query = new URLSearchParams(window.location.search).get("lang");
    const initial = query === "hi" || query === "en" ? query : saved === "hi" ? "hi" : "en";
    applyLanguage(initial, Boolean(query) || initial === "hi");
    const toggle = $("#langToggle");
    if (toggle) toggle.addEventListener("click", () => applyLanguage(currentLang === "en" ? "hi" : "en", true));
  }

  function initTheme() {
    let saved = "dark";
    try { saved = localStorage.getItem("cubic-theme") || "dark"; } catch (_) {}
    const setTheme = (theme) => {
      document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
      const button = $("#themeToggle");
      if (button) {
        button.textContent = theme === "light" ? "Dark" : "Light";
        button.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
      }
      try { localStorage.setItem("cubic-theme", theme); } catch (_) {}
    };
    setTheme(saved);
    const button = $("#themeToggle");
    if (button) button.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  }

  function initNavigation() {
    const toggle = $("#navToggle");
    const links = $("#navLinks");
    if (!toggle || !links) return;
    const close = () => {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.addEventListener("click", (event) => { if (event.target.closest("a")) close(); });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") { close(); toggle.focus(); }
    });
  }

  function initAccordions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest(".accordion-head");
      if (!button) return;
      const body = document.getElementById(button.getAttribute("aria-controls"));
      if (!body) return;
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      body.hidden = open;
      const sign = $(".accordion-sign", button);
      if (sign) sign.textContent = open ? "+" : "−";
    });
  }

  function initEnquiryForm() {
    const form = $("#enquiryForm");
    if (!form) return;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const status = $("#formStatus");
      const button = $("button[type=submit]", form);
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      data.consent = form.elements.consent.checked;
      data.language = currentLang;
      if (button) button.disabled = true;
      if (status) { status.className = "form-status"; status.textContent = currentLang === "hi" ? "भेजा जा रहा है…" : "Sending…"; }
      try {
        const result = await request("/enquiries", { method: "POST", json: data });
        if (status) {
          status.className = "form-status success";
          status.textContent = currentLang === "hi"
            ? `आपकी एनक्वायरी मिल गई है। reference: ${result.reference || ""}`
            : `Thank you — your enquiry has been received. Reference: ${result.reference || ""}`;
        }
        form.reset();
      } catch (error) {
        if (status) {
          status.className = "form-status error";
          status.textContent = error.message || (currentLang === "hi" ? "भेजा नहीं जा सका। कृपया फिर कोशिश करें।" : "Could not send. Please try again.");
        }
      } finally {
        if (button) button.disabled = false;
      }
    });
  }

  const safeImage = (value) => {
    const url = String(value || "");
    return url.startsWith("/assets/") || url.startsWith("/api/files/") || /^https:\/\//i.test(url) ? url : "";
  };
  const safeExternal = (value) => /^https?:\/\//i.test(String(value || "")) ? String(value) : "";
  const knownProducts = new Set(["hotelbill-pro", "mahamaya-pos", "mahakhata"]);

  function projectCard(project) {
    const image = safeImage(project.image);
    const name = project.name || "Project";
    const nameHi = project.nameHi || name;
    const descriptor = project.descriptor || "";
    const descriptorHi = project.descriptorHi || descriptor;
    const slug = String(project.slug || "");
    const internal = knownProducts.has(slug) ? `/products/${encodeURIComponent(slug)}/` : "";
    const external = safeExternal(project.liveUrl || project.link);
    const link = internal || external;
    return `<article class="card portfolio-card">
      ${image ? `<img src="${esc(image)}" alt="${esc(name)}" loading="lazy" width="600" height="400">` : ""}
      <div class="portfolio-info"><h3>${bi(name, nameHi)}</h3><p>${bi(descriptor, descriptorHi)}</p>
      ${link ? `<a class="btn btn-outline" href="${esc(link)}"${external && !internal ? ' target="_blank" rel="noopener"' : ""}>${bi(internal ? "View project" : "Open project", internal ? "प्रोजेक्ट देखें" : "प्रोजेक्ट खोलें")}</a>` : ""}</div>
    </article>`;
  }

  async function initProjects() {
    const grid = $("[data-projects]");
    if (!grid) return;
    const status = $("[data-projects-status]");
    try {
      const data = await request("/projects");
      const projects = Array.isArray(data.projects) ? data.projects : [];
      grid.innerHTML = projects.length ? projects.map(projectCard).join("") : `<p class="video-empty">${bi("No published projects yet.", "अभी कोई पब्लिश्ड प्रोजेक्ट नहीं है।")}</p>`;
      if (status) status.textContent = "";
    } catch (_) {
      // The statically rendered real products remain usable if the API is offline.
      if (status) status.textContent = currentLang === "hi" ? "लाइव प्रोजेक्ट लिस्ट अभी उपलब्ध नहीं है; सेव किया गया कंटेंट दिख रहा है।" : "The live project list is unavailable; showing the saved page content.";
    }
  }

  function videoCard(video) {
    const title = video.title || "Video";
    const titleHi = video.titleHi || title;
    const description = video.description || "";
    const descriptionHi = video.descriptionHi || description;
    const provider = video.provider === "vimeo" ? "Vimeo" : "YouTube";
    return `<article class="card video-card">
      <div class="video-embed" data-video-embed>
        <button class="video-poster" type="button" data-load-video data-provider="${esc(provider.toLowerCase())}" data-video-id="${esc(video.videoId)}" data-title="${esc(title)}" aria-label="${esc(currentLang === "hi" ? `Load ${titleHi} वीडियो` : `Load ${title} video`)}">
          <span aria-hidden="true">▶</span><small>${bi("Load video — no autoplay", "वीडियो लोड करें — ऑटो-प्ले नहीं")}</small>
        </button>
      </div>
      <div class="video-card-body"><div class="video-meta">${esc(provider)} · ${esc(video.category || "Demo")}</div>
        <h3>${bi(title, titleHi)}</h3>${description || descriptionHi ? `<p>${bi(description, descriptionHi)}</p>` : ""}
      </div>
    </article>`;
  }

  function videoEmbedUrl(provider, id) {
    if (provider === "vimeo") return `https://player.vimeo.com/video/${encodeURIComponent(id)}?title=0&byline=0&portrait=0`;
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0`;
  }

  function initVideoLoading() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-load-video]");
      if (!button) return;
      const embed = button.closest("[data-video-embed]");
      if (!embed) return;
      const iframe = document.createElement("iframe");
      iframe.src = videoEmbedUrl(button.dataset.provider, button.dataset.videoId);
      iframe.title = button.dataset.title || "Video";
      iframe.loading = "lazy";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      // Deliberately no autoplay parameter: the visitor controls playback.
      iframe.allow = "clipboard-write; encrypted-media; picture-in-picture";
      embed.replaceChildren(iframe);
    });
  }

  const videoRequests = new Map();
  function fetchVideos(product = "") {
    const key = product || "all";
    if (!videoRequests.has(key)) {
      const query = product ? `?product=${encodeURIComponent(product)}` : "";
      videoRequests.set(key, request(`/videos${query}`).then((data) => Array.isArray(data.videos) ? data.videos : []).catch((error) => { videoRequests.delete(key); throw error; }));
    }
    return videoRequests.get(key);
  }

  function renderVideoList(container, videos) {
    if (!videos.length) {
      container.innerHTML = `<p class="video-empty">${bi("No videos have been published in this category yet.", "इस श्रेणी में अभी कोई वीडियो पब्लिश नहीं हुआ है।")}</p>`;
      return;
    }
    container.innerHTML = videos.map(videoCard).join("");
  }

  function initVideos() {
    initVideoLoading();
    const gallery = $("#videoGrid");
    let allVideos = [];
    let activeCategory = "";
    const paintGallery = () => {
      if (!gallery) return;
      renderVideoList(gallery, activeCategory ? allVideos.filter((video) => video.category === activeCategory) : allVideos);
    };
    const filters = $("#videoFilters");
    if (filters) filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-cat]");
      if (!button) return;
      activeCategory = button.dataset.cat || "";
      $$("[data-cat]", filters).forEach((chip) => {
        const active = chip === button;
        chip.classList.toggle("active", active);
        chip.setAttribute("aria-pressed", String(active));
      });
      paintGallery();
    });
    $$("[data-videos]").forEach((container) => {
      const product = container.dataset.product || "";
      if (container === gallery) {
        fetchVideos().then((videos) => { allVideos = videos; paintGallery(); }).catch(() => {
          container.innerHTML = `<p class="video-empty">${bi("Videos could not be loaded. Please refresh and try again.", "वीडियो लोड नहीं हो सके। पेज रिफ्रेश करके फिर कोशिश करें।")}</p>`;
        });
      } else {
        fetchVideos(product).then((videos) => renderVideoList(container, videos)).catch(() => {
          container.innerHTML = `<p class="video-empty">${bi("Demos could not be loaded. Please refresh and try again.", "डेमो लोड नहीं हो सके। पेज रिफ्रेश करके फिर कोशिश करें।")}</p>`;
        });
      }
    });
  }

  initLanguage();
  initTheme();
  initNavigation();
  initAccordions();
  initEnquiryForm();
  initProjects();
  initVideos();
})();
