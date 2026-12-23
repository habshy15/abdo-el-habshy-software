/* ABDO EL HABSHY SOFTWARE — store UI, routing, ads & motion */
const APPS = window.APPS || [];
const SITE = window.SITE || {};
const ADS = SITE.ads || {};
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const Flip = window.Flip;
const animOn = !!gsap && !reduceMotion;

if (gsap) gsap.registerPlugin(...[ScrollTrigger, Flip].filter(Boolean));
if (animOn) document.documentElement.classList.add("js-anim");
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const url = (p = "") => (/^(https?:)?\/\//.test(p) || p.startsWith("/") || p.startsWith("data:") ? p : "/" + p);
const appUrl = (a) => `/app/${encodeURIComponent(a.id)}`;
const playUrl = (a) => `/play/${encodeURIComponent(a.id)}`;

/* ---------------- icons ---------------- */
const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ICONS = {
  bolt: P('<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>'),
  chart: P('<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>'),
  cpu: P('<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
  target: P('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  book: P('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>'),
  users: P('<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M16 4a3.5 3.5 0 0 1 0 7M22 21c0-3-1.5-5-4-5.6"/>'),
  shield: P('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
  offline: P('<path d="M2 2l20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2-1.5M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 11 5"/><circle cx="12" cy="20" r="1"/>'),
  star: P('<path d="m12 2 3 7 7 .6-5.3 4.7L18.4 22 12 18l-6.4 4 1.7-7.7L2 9.6 9 9z"/>'),
  eye: P('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  android: P('<path d="M5 10v6M19 10v6M7 9h10v8a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1zM9 18v3M15 18v3M7 9a5 5 0 0 1 10 0M8 4l1.5 2M16 4l-1.5 2"/><circle cx="10" cy="7" r=".4"/><circle cx="14" cy="7" r=".4"/>'),
  windows: P('<path d="M3 5.5 10.5 4.5v7H3zM13 4.2 21 3v8.5h-8zM3 12.5h7.5v7L3 18.5zM13 12.5h8V21l-8-1.2z"/>'),
  download: P('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/>'),
  tag: P('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
  disk: P('<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
  calendar: P('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>'),
  zoom: P('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/>'),
  github: P('<path d="M9 19c-4 1.5-4-2-6-2.5M15 22v-3.9a3.4 3.4 0 0 0-1-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 19 4.8 5 5 0 0 0 18.9 1S17.7.6 15 2.5a13.4 13.4 0 0 0-7 0C5.3.6 4.1 1 4.1 1A5 5 0 0 0 4 4.8 5.4 5.4 0 0 0 2.6 8.5c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-1 2.6V22"/>'),
  facebook: P('<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'),
  youtube: P('<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>'),
  email: P('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  play: P('<path d="M7 4.5v15l12.5-7.5z" fill="currentColor" stroke="none"/>'),
  expand: P('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  apple: P('<path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3-.79-1.55.02-2.97.9-3.77 2.28-1.61 2.79-.41 6.92 1.15 9.18.77 1.1 1.68 2.34 2.87 2.3 1.15-.05 1.59-.75 2.98-.75 1.39 0 1.78.75 3 .72 1.24-.02 2.02-1.12 2.78-2.23.87-1.28 1.230-2.520 1.250-2.580-.030-.010-2.390-.920-2.410-3.660zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.67-1.1 1.76-.96 2.79 1.01.08 2.05-.51 2.68-1.270z" fill="currentColor" stroke="none"/>'),
  globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>'),
  phone: P('<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
  laptop: P('<rect x="4" y="4.5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>'),
  all: P('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>'),
  grid: P('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
};
const icon = (k) => ICONS[k] || ICONS.star;

/* ---------------- app helpers ---------------- */
const accentOf = (a) => a.accent || "#8b6cff";
function appIcon(a, cls = "card-icon") {
  if (a.icon) return `<div class="${cls}"><img src="${esc(url(a.icon))}" alt="أيقونة ${esc(a.name)}" loading="lazy"></div>`;
  const ch = [...(a.name || "?").replace(/^ال/, "")][0];
  return `<div class="${cls} gen" style="--accent:${esc(accentOf(a))}" aria-hidden="true"><span>${esc(ch)}</span></div>`;
}
// الشكل القديم: os: "android" + downloadUrl (ملف APK) → androidUrl
APPS.forEach((a) => {
  if (a.os === "android" && a.downloadUrl && !a.androidUrl) {
    a.androidUrl = a.downloadUrl;
    a.apkFileName = a.apkFileName || a.fileName;
    delete a.downloadUrl;
  }
});
const isAndroid = (a) => a.os === "android" || (!a.downloadUrl && !!a.androidUrl);
const isNew = (a) => a.releasedAt && Date.now() - new Date(a.releasedAt).getTime() < 45 * 864e5;
const norm = (s = "") =>
  String(s).toLowerCase()
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
const haystack = (a) => norm([a.name, a.nameEn, a.tagline, a.category, ...(a.tags || [])].join(" "));

const playLabel = (app) => (app.play && app.play.cta) || "العب أونلاين";
function playBtn(app, cls = "btn btn-primary", label = playLabel(app)) {
  return app.play ? `<a class="${cls}" href="${playUrl(app)}" data-magnetic>${icon("play")}${label}</a>` : "";
}

/* ---------------- platforms ---------------- */
// الجهاز اللي فاتح الموقع
const UA = navigator.userAgent || "";
const DEVICE = /android/i.test(UA) ? "android"
  : /iphone|ipad|ipod/i.test(UA) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) ? "ios"
  : "desktop";
const PLATS = {
  windows: { label: "ويندوز", icon: "windows" },
  android: { label: "أندرويد", icon: "android" },
  ios: { label: "آيفون", icon: "apple" },
  web: { label: "أونلاين", icon: "globe" },
};
function platsOf(a) {
  const s = new Set(a.platforms || []);
  if (a.downloadUrl) s.add("windows");
  if (a.androidUrl) s.add("android");
  if (a.iosUrl) s.add("ios");
  if (a.play) s.add("web");
  return ["android", "ios", "windows", "web"].filter((p) => s.has(p));
}
const forMobile = (a) => platsOf(a).some((p) => p === "android" || p === "ios" || p === "web");
const forPC = (a) => platsOf(a).some((p) => p === "windows" || p === "web");
const platChips = (a) => platsOf(a).map((p) => `<span class="chip plat">${icon(PLATS[p].icon)}${PLATS[p].label}</span>`).join("");

const isFile = (u) => /\.(exe|msi|apk|zip)(\?|$)/i.test(u);
const linkAttrs = (u, fileName) => isFile(u) ? `${fileName ? `download="${esc(fileName)}"` : "download"} rel="noopener"` : `target="_blank" rel="noopener"`;

// كل طرق الحصول على التطبيق، مترتبة حسب جهاز الزائر
function getOptions(app) {
  const o = [];
  if (app.androidUrl) o.push({ key: "android", href: app.androidUrl, icon: "android", title: "تحميل لأندرويد", file: app.apkFileName,
    sub: /play\.google/.test(app.androidUrl) ? "من Google Play"
      : [DEVICE === "desktop" && "للموبايل", app.version && "v" + app.version, app.apkSize || app.size, "APK"].filter(Boolean).join(" · ") });
  if (app.iosUrl) o.push({ key: "ios", href: app.iosUrl, icon: "apple", title: "تحميل لآيفون", sub: "من App Store" });
  if (app.downloadUrl) o.push({ key: "windows", href: app.downloadUrl, icon: "windows", title: "تحميل لويندوز", file: app.fileName,
    sub: [DEVICE !== "desktop" && "للكمبيوتر", app.version && "v" + app.version, app.winSize || app.size].filter(Boolean).join(" · ") });
  const rank = (k) => (k === DEVICE ? 0 : DEVICE === "desktop" ? (k === "windows" ? 0 : 2) : k === "windows" ? 3 : 1);
  return o.sort((a, b) => rank(a.key) - rank(b.key));
}

function downloadBtn(app, cls = "btn btn-primary", label = "تحميل") {
  const best = getOptions(app)[0];
  if (!best) return `<span class="${cls}" aria-disabled="true" title="رابط التحميل قريبًا">قريبًا</span>`;
  return `<a class="${cls}" href="${esc(best.href)}" ${linkAttrs(best.href, best.file)}>${label}</a>`;
}

/* ---------------- smooth scroll (Lenis) ---------------- */
let lenis = null;
if (animOn && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
  if (ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToEl = (el, immediate = false) => {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -80, immediate, duration: 1.4 });
  else el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
};
const scrollToY = (y) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : window.scrollTo(0, y));

/* ======================================================================
   Ads (Google AdSense)
   ====================================================================== */
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname) || location.hostname.endsWith(".localhost");
const adsLive = !!(ADS.enabled && /^ca-pub-\d+$/.test(ADS.client || ""));
const showPh = ADS.showPlaceholders === true || (ADS.showPlaceholders === "local" && isLocal);
const adSlotId = (name) => (ADS.slots || {})[name];
const adWillShow = (name) => (adsLive && adSlotId(name)) || showPh;

function ensureAdScript() {
  if (document.querySelector('script[src*="adsbygoogle.js"]')) return;
  const s = document.createElement("script");
  s.async = true;
  s.crossOrigin = "anonymous";
  s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADS.client}`;
  document.head.appendChild(s);
}

function mountAds(root = document) {
  $$("[data-ad]", root).forEach((el) => {
    if (el.dataset.mounted) return;
    const name = el.dataset.ad;
    const slot = adSlotId(name);
    el.dataset.mounted = "1";
    // بانرات الجناب بتظهر على الشاشات الواسعة بس (مفيش مكان على الموبايل)
    if (window.innerWidth < (+el.dataset.adMinWidth || 0)) { el.hidden = true; return; }
    if (adsLive && slot) {
      ensureAdScript();
      el.innerHTML = `<span class="ad-label">إعلان</span>
        <ins class="adsbygoogle" style="display:block" data-ad-client="${esc(ADS.client)}" data-ad-slot="${esc(slot)}"
             data-ad-format="auto" data-full-width-responsive="true"></ins>`;
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { console.warn(e); }
    } else if (showPh) {
      el.classList.add("is-placeholder");
      el.innerHTML = `<span class="ad-label">إعلان</span>
        <div class="ad-ph"><b>مساحة إعلانية</b><small dir="ltr">${esc(name)}</small></div>`;
    } else {
      el.hidden = true;
    }
  });
}

/* ======================================================================
   Static bits
   ====================================================================== */
$("#year").textContent = new Date().getFullYear();
if (!canHover) $(".hero-hint").textContent = "المس أي أيقونة ✦";
$("#hero-sub").textContent = SITE.taglineAr || "";
$("#hero-count").textContent = `${APPS.length === 2 ? "تطبيقين" : `${APPS.length} ${APPS.length > 10 || APPS.length < 3 ? "تطبيق" : "تطبيقات"}`} للموبايل والكمبيوتر — مجانًا`;

const featured = APPS.find((a) => a.featured) || APPS[0];
if (featured) {
  $("#hero-featured").href = featured.play ? playUrl(featured) : appUrl(featured);
  $("#hero-featured").textContent = featured.play ? (featured.play.cta ? `${featured.play.cta}` : `العب ${featured.name} أونلاين`) : `حمّل ${featured.name}`;
} else $("#hero-featured").remove();

// marquee — steady speed (~45px/s), seamless loop
(() => {
  const words = ["ABDO EL HABSHY SOFTWARE", ...APPS.slice(0, 6).map((a) => a.name), "MOBILE APPS", "WINDOWS APPS", "ANDROID", "صُنع في مصر"];
  const one = words
    .map((w) => `<span class="${/[؀-ۿ]/.test(w) ? "ar" : ""}">${esc(w)}</span><span><i>✦</i></span>`)
    .join("");
  const track = $("#marquee");
  track.innerHTML = one;
  const reps = Math.max(1, Math.ceil((window.innerWidth * 1.2) / (track.scrollWidth || 1)));
  const half = one.repeat(reps);
  track.innerHTML = half + half; // animation moves exactly one half → no jump
  requestAnimationFrame(() => track.style.setProperty("--marquee-dur", `${track.scrollWidth / 2 / 45}s`));
})();

// social
(() => {
  const L = SITE.links || {};
  const labels = { github: "GitHub", facebook: "Facebook", youtube: "YouTube", email: "إيميل" };
  $("#social").innerHTML = Object.entries(L)
    .filter(([, v]) => v)
    .map(([k, v]) => {
      const href = k === "email" && !v.startsWith("mailto:") ? `mailto:${v}` : v;
      return `<a class="btn btn-ghost" data-magnetic href="${esc(href)}" target="_blank" rel="noopener"><span style="width:20px;height:20px;display:inline-flex">${icon(k)}</span>${labels[k] || k}</a>`;
    })
    .join("");
})();

/* ======================================================================
   Store: featured banner + filterable grid
   ====================================================================== */
function featuredHTML(a) {
  const shot = (a.screenshots || [])[0];
  return `
  <article class="featured" data-reveal style="--accent:${esc(accentOf(a))}">
    <div class="ft-text">
      <span class="ft-badge">★ التطبيق المميز</span>
      <div class="ft-head">
        ${appIcon(a, "card-icon ft-icon")}
        <div>
          <h3>${esc(a.name)}</h3>
          <span class="en" dir="ltr">${esc(a.nameEn || "")}</span>
        </div>
      </div>
      <p>${esc(a.tagline)}</p>
      <div class="chips">
        ${a.category ? `<span class="chip">${icon("grid")}${esc(a.category)}</span>` : ""}
        ${platChips(a)}
      </div>
      <div class="ft-actions">
        ${a.play ? playBtn(a, "btn btn-primary") + `<a class="btn btn-ghost" href="${appUrl(a)}">اعرف أكتر</a>`
                  : `<a class="btn btn-primary" href="${appUrl(a)}" data-magnetic>اعرف أكتر</a>${downloadBtn(a, "btn btn-ghost")}`}
      </div>
    </div>
    <a class="ft-media" href="${appUrl(a)}" aria-label="تفاصيل ${esc(a.name)}">
      ${shot ? `<img src="${esc(url(shot.src))}" alt="${esc(shot.caption || a.name)}" loading="lazy">` : appIcon(a, "ft-bigicon")}
    </a>
  </article>`;
}

function cardHTML(app) {
  return `
  <div class="card-wrap" data-reveal data-flip-id="${esc(app.id)}" data-id="${esc(app.id)}">
    <article class="app-card" data-tilt style="--accent:${esc(accentOf(app))}">
      <div class="card-glare"></div>
      <div class="card-inner">
        <a class="card-link" href="${appUrl(app)}" aria-label="تفاصيل ${esc(app.name)}"></a>
        <div class="badges">
          ${isNew(app) ? `<span class="badge new">جديد</span>` : ""}
          ${app.demo ? `<span class="badge demo">تجريبي</span>` : ""}
        </div>
        <div class="card-top">
          ${appIcon(app)}
          <div class="card-title">
            <h3>${esc(app.name)}</h3>
            <span class="en" dir="ltr">${esc(app.nameEn || "")}</span>
          </div>
        </div>
        <p class="card-desc">${esc(app.tagline)}</p>
        <div class="chips">
          ${app.category ? `<span class="chip">${icon("grid")}${esc(app.category)}</span>` : ""}
          ${platChips(app)}
        </div>
        <div class="card-actions">
          <a class="btn btn-ghost btn-sm" href="${appUrl(app)}">التفاصيل</a>
          ${app.play ? playBtn(app, "btn btn-primary btn-sm") : downloadBtn(app, "btn btn-primary btn-sm")}
        </div>
      </div>
    </article>
  </div>`;
}

const grid = $("#apps-grid");
if (featured) $("#featured").innerHTML = featuredHTML(featured);

grid.innerHTML =
  APPS.map(cardHTML).join("") +
  (adWillShow("in_feed") ? `<div class="card-wrap ad-cell" data-flip-id="__ad"><div class="ad-slot ad-card" data-ad="in_feed"></div></div>` : "") +
  `<div class="card-wrap soon-cell" data-reveal data-flip-id="__soon">
    <article class="app-card soon" data-tilt>
      <div class="card-glare"></div>
      <div class="card-inner">
        <div class="soon-plus">+</div>
        <h3>تطبيقات جديدة قريبًا</h3>
        <p>في حاجات كتير بتتطبخ… تابعني.</p>
      </div>
    </article>
  </div>`;

const cardEls = Object.fromEntries($$(".card-wrap[data-id]", grid).map((el) => [el.dataset.id, el]));
const adCell = $(".ad-cell", grid);
const soonCell = $(".soon-cell", grid);
const store = { q: "", cat: "all", sort: "new", plat: "all" };

// فلتر الجهاز: الكل / موبايل / كمبيوتر
const PLAT_FILTERS = [
  { k: "all", label: "الكل", icon: "all", test: () => true },
  { k: "mobile", label: "موبايل", icon: "phone", test: forMobile },
  { k: "pc", label: "كمبيوتر", icon: "laptop", test: forPC },
];
$("#plats").innerHTML = PLAT_FILTERS.map((f, i) =>
  `<button class="plat-btn${i ? "" : " active"}" role="tab" aria-selected="${!i}" data-plat="${f.k}">${icon(f.icon)}<span>${f.label}</span></button>`).join("");
$("#plats").addEventListener("click", (e) => {
  const b = e.target.closest(".plat-btn");
  if (!b) return;
  $$(".plat-btn", $("#plats")).forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
  store.plat = b.dataset.plat;
  applyStore();
});

// categories
(() => {
  const counts = {};
  APPS.forEach((a) => a.category && (counts[a.category] = (counts[a.category] || 0) + 1));
  const cats = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  $("#cats").innerHTML =
    `<button class="cat active" role="tab" aria-selected="true" data-cat="all">الكل <i>${APPS.length}</i></button>` +
    cats.map(([c, n]) => `<button class="cat" role="tab" aria-selected="false" data-cat="${esc(c)}">${esc(c)} <i>${n}</i></button>`).join("");
})();

function applyStore(animate = true) {
  const q = norm(store.q.trim());
  const pf = PLAT_FILTERS.find((f) => f.k === store.plat) || PLAT_FILTERS[0];
  const list = APPS.filter((a) => pf.test(a) && (store.cat === "all" || a.category === store.cat) && (!q || haystack(a).includes(q)));
  list.sort((a, b) =>
    store.sort === "name" ? a.name.localeCompare(b.name, "ar") : String(b.releasedAt || "").localeCompare(String(a.releasedAt || ""))
  );
  const state = animate && animOn && Flip ? Flip.getState($$(".card-wrap", grid)) : null;

  const shown = new Set(list.map((a) => a.id));
  Object.entries(cardEls).forEach(([id, el]) => (el.style.display = shown.has(id) ? "" : "none"));
  list.forEach((a, i) => (cardEls[a.id].style.order = i * 2));
  const after = Math.max(1, ADS.inFeedAfter || 6);
  if (adCell) {
    adCell.style.display = list.length > after ? "" : "none";
    adCell.style.order = after * 2 - 1;
  }
  const filtering = !!q || store.cat !== "all" || store.plat !== "all";
  soonCell.style.display = filtering ? "none" : "";
  soonCell.style.order = 99999;

  $("#empty").hidden = list.length > 0;
  $("#result-count").textContent = filtering ? `${list.length} نتيجة` : "";

  if (state) {
    Flip.from(state, {
      duration: 0.6, ease: "power3.inOut", absolute: true, scale: false, nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.35 }),
      onComplete: () => ScrollTrigger?.refresh(),
    });
  } else ScrollTrigger?.refresh();
}

$("#cats").addEventListener("click", (e) => {
  const b = e.target.closest(".cat");
  if (!b) return;
  $$(".cat", $("#cats")).forEach((x) => { x.classList.toggle("active", x === b); x.setAttribute("aria-selected", x === b); });
  store.cat = b.dataset.cat;
  applyStore();
});
let searchT;
$("#search").addEventListener("input", (e) => {
  clearTimeout(searchT);
  searchT = setTimeout(() => { store.q = e.target.value; applyStore(); }, 140);
});
$("#sort").addEventListener("change", (e) => { store.sort = e.target.value; applyStore(); });
$("#reset-filters").addEventListener("click", () => {
  $("#search").value = ""; store.q = ""; store.cat = "all"; store.plat = "all";
  $$(".plat-btn", $("#plats")).forEach((x, i) => { x.classList.toggle("active", i === 0); x.setAttribute("aria-selected", i === 0); });
  $$(".cat", $("#cats")).forEach((x, i) => { x.classList.toggle("active", i === 0); x.setAttribute("aria-selected", i === 0); });
  applyStore();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName) && !homeView.hidden) {
    e.preventDefault();
    scrollToEl($("#apps"));
    setTimeout(() => $("#search").focus({ preventScroll: true }), 300);
  }
});
applyStore(false);

/* ======================================================================
   Detail page
   ====================================================================== */
function relatedApps(app, n = 3) {
  const same = APPS.filter((a) => a.id !== app.id && a.category === app.category);
  const rest = APPS.filter((a) => a.id !== app.id && a.category !== app.category);
  return [...same, ...rest].slice(0, n);
}

function detailHTML(app) {
  const shots = app.screenshots || [];
  const pl = platsOf(app);
  const phoneOnly = (pl.includes("android") || pl.includes("ios")) && !pl.includes("windows");
  const info = [
    ["phone", "متاح على", platsOf(app).map((p) => PLATS[p].label).join(" · ")],
    [platsOf(app).includes("windows") ? "windows" : platsOf(app).includes("android") ? "android" : "globe", "النظام", app.platform],
    ["offline", "الاتصال", app.offline === undefined ? "" : app.offline ? "يشتغل من غير إنترنت" : "يحتاج إنترنت"],
    ["tag", "الإصدار", app.version ? `v${app.version}` : ""],
    ["disk", "الحجم", app.size],
    ["shield", "التوقيع", app.signed ? "ملف موقّع رقميًا" : ""],
    ["calendar", "تاريخ الإصدار", app.released],
  ].filter((r) => r[2]);

  // أزرار التحميل لكل نظام (الأنسب لجهاز الزائر الأول)
  const big = () => {
    const opts = getOptions(app);
    const playFirst = app.play && (DEVICE !== "desktop" || !opts.some((o) => o.key === "windows"));
    const btns = opts.map((o, i) =>
      `<a class="btn ${i === 0 && !playFirst ? "btn-primary" : "btn-ghost"} btn-download" data-magnetic href="${esc(o.href)}" ${linkAttrs(o.href, o.file)}>
        <span class="ico">${icon(o.icon)}</span><span>${o.title}<small>${esc(o.sub)}</small></span></a>`);
    const play = app.play ? `<a class="btn ${playFirst || !opts.length ? "btn-primary" : "btn-ghost"} btn-download" data-magnetic href="${playUrl(app)}"><span class="ico">${icon("play")}</span><span>${esc(playLabel(app))}<small>في المتصفح — من غير تحميل</small></span></a>` : "";
    if (!opts.length && !app.play) return `<span class="btn btn-primary btn-download" aria-disabled="true"><span class="ico">${icon("download")}</span><span>التحميل قريبًا<small>الرابط هيتفعل قريب</small></span></span>`;
    return playFirst ? play + btns.join("") : btns.join("") + play;
  };

  const related = relatedApps(app);

  return `
  <article class="detail" style="--accent:${esc(accentOf(app))}">
    <a href="/#apps" class="back-link" data-nav="apps">→ كل التطبيقات</a>

    <header class="d-hero">
      <div class="d-icon-wrap" data-reveal>${appIcon(app, "d-icon")}</div>
      <div data-reveal>
        ${app.category ? `<p class="d-cat">${esc(app.category)}${app.demo ? " · تطبيق تجريبي" : ""}</p>` : ""}
        <h1 class="d-title">${esc(app.name)}</h1>
        ${app.nameEn ? `<div class="d-title-en" dir="ltr">${esc(app.nameEn)}</div>` : ""}
        <p class="d-tagline">${esc(app.tagline)}</p>
        <div class="d-cta">
          ${big()}
          ${shots.length ? `<button class="btn btn-ghost" data-magnetic data-open-gallery>شوف الصور</button>` : ""}
        </div>
      </div>
    </header>

    ${info.length ? `<dl class="info-grid">${info
      .map(([ic, k, v]) => `<div class="info" data-reveal><dt>${icon(ic)}${esc(k)}</dt><dd ${/^[\w.\s/()+-]+$/.test(v) ? 'dir="ltr" style="text-align:right"' : ""}>${esc(v)}</dd></div>`)
      .join("")}</dl>` : ""}

    ${(app.features || []).length ? `
    <section class="d-block">
      <h2 data-reveal>المميزات <span>✦</span></h2>
      <div class="features">
        ${app.features.map((f) => `<div class="feature" data-reveal><div class="f-ico">${icon(f.icon)}</div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`).join("")}
      </div>
    </section>` : ""}

    <div class="ad-slot ad-banner d-ad" data-ad="detail_mid"></div>

    ${shots.length ? `
    <section class="d-block" id="gallery">
      <h2 data-reveal>من جوّه التطبيق</h2>
      <div class="gallery count-${shots.length}${phoneOnly ? " phone" : ""}">
        ${shots.map((s, i) => `
          <figure class="shot" data-reveal tabindex="0" role="button" data-shot="${i}" aria-label="تكبير: ${esc(s.caption || "")}">
            <img src="${esc(url(s.src))}" alt="${esc(s.caption || app.name)}" loading="lazy">
            <span class="zoom">${icon("zoom")}</span>
            ${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}
          </figure>`).join("")}
      </div>
    </section>` : ""}

    <section class="d-block two-col">
      <div data-reveal>
        <h2 class="sub-h">عن ${esc(app.name)}</h2>
        <div class="prose">${(app.description || []).map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      </div>
      <div data-reveal>
        ${(app.requirements || []).length ? `<h2 class="sub-h sm">متطلبات التشغيل</h2>
        <ul class="req">${app.requirements.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
        ${(app.install || []).length ? `<h2 class="sub-h sm">${esc(app.installTitle || "طريقة التثبيت")}</h2>
        <ol class="req steps">${app.install.map((r) => `<li>${esc(r)}</li>`).join("")}</ol>` : ""}
        ${(app.changelog || []).length ? `<div class="changelog"><h3>سجل التحديثات</h3>${app.changelog
          .map((c) => `<div class="cl-item"><b dir="ltr">v${esc(c.version)}</b> <span class="muted">— ${esc(c.date || "")}</span><ul>${(c.notes || []).map((n) => `<li>${esc(n)}</li>`).join("")}</ul></div>`)
          .join("")}</div>` : ""}
      </div>
    </section>

    <section class="cta-band" data-reveal>
      <div>
        <h2>جاهز تجرّب ${esc(app.name)}؟</h2>
        <p>${platsOf(app).map((p) => PLATS[p].label).join(" · ")}</p>
      </div>
      <div class="d-cta">${big()}</div>
    </section>

    <div class="ad-slot ad-banner d-ad" data-ad="detail_bottom"></div>

    ${related.length ? `
    <section class="d-block">
      <h2 data-reveal>تطبيقات <span>تانية</span> ممكن تعجبك</h2>
      <div class="apps-grid related">${related.map(cardHTML).join("")}</div>
    </section>` : ""}
  </article>`;
}

/* ---------------- play online page ---------------- */
function playHTML(app) {
  const p = app.play;
  return `
  <article class="play-page" style="--accent:${esc(accentOf(app))}">
    <div class="play-top">
      <div class="play-title">
        <a href="${appUrl(app)}" class="back-link">→ عن ${esc(app.name)}</a>
        <h1>${esc(p.title || app.name)}</h1>
      </div>
      <div class="play-tools">
        ${canInstall(app) ? `<button class="btn btn-primary btn-sm" data-install>${icon("download")}ثبّتها على الموبايل</button>` : ""}
        <button class="btn btn-ghost btn-sm" data-fullscreen>${icon("expand")}ملء الشاشة</button>
        ${app.downloadUrl ? `<a class="btn btn-ghost btn-sm" href="${esc(app.downloadUrl)}" download="${esc(app.fileName || "")}" rel="noopener">${icon("download")}${isAndroid(app) ? "نسخة الموبايل" : "نسخة الكمبيوتر"}</a>` : ""}
      </div>
    </div>

    <div class="play-layout">
      <aside class="play-side"><div class="ad-slot ad-sky" data-ad="play_right" data-ad-min-width="1520"></div></aside>
      <div class="play-stage" id="play-stage">
        <div class="play-loading"><span class="spinner"></span>${esc(p.loading || "بيحمّل اللعبة…")}</div>
        <iframe src="${esc(url(p.src))}" title="${esc(p.title || app.name)}" allow="fullscreen${p.mic ? "; microphone; autoplay" : ""}"></iframe>
        <button class="play-exit" type="button" data-exit-immersive aria-label="اخرج من ملء الشاشة" title="اخرج من ملء الشاشة">✕</button>
        <div class="play-tip" role="status" hidden></div>
      </div>
      <aside class="play-side"><div class="ad-slot ad-sky" data-ad="play_left" data-ad-min-width="1520"></div></aside>
    </div>

    <div class="ad-slot ad-banner" data-ad="play_bottom"></div>

    <section class="play-info">
      ${p.note ? `<p>${esc(p.note)}</p>` : ""}
      <p><a href="${appUrl(app)}">كل مميزات ${esc(app.name)} وصورها ←</a></p>
      ${(p.licenses || []).length ? `<p class="small-links">${p.licenses.map((l) => `<a href="${esc(/^https?:/.test(l.href) ? l.href : url(l.href))}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(" · ")}</p>` : ""}
    </section>
  </article>`;
}

/* ---------------- privacy page ---------------- */
function privacyHTML() {
  const email = (SITE.links || {}).email;
  return `
  <article class="detail legal">
    <a href="/" class="back-link" data-nav="top">→ الرئيسية</a>
    <h1 class="d-title" data-reveal>سياسة الخصوصية</h1>
    <p class="muted" data-reveal>آخر تحديث: ${new Date().getFullYear()}</p>
    <div class="prose" data-reveal>
      <p>الموقع ده (${esc(SITE.brand)}) بيعرض تطبيقات موبايل وويندوز للتحميل. الصفحة دي بتوضح إيه البيانات اللي ممكن تتجمع وإزاي بتتستخدم.</p>
      <h2>البيانات اللي بنجمعها</h2>
      <p>إحنا مش بنطلب منك تسجيل ولا بنجمع اسمك أو إيميلك من الموقع. التطبيقات نفسها ليها صفحاتها وسياساتها الخاصة في المتاجر.</p>
      <h2>الإعلانات وملفات تعريف الارتباط (Cookies)</h2>
      <p>ممكن الموقع يعرض إعلانات من Google AdSense. جوجل وشركاؤها بيستخدموا ملفات تعريف الارتباط علشان يعرضوا إعلانات مبنية على زياراتك السابقة للموقع ده أو لمواقع تانية.</p>
      <p>استخدام جوجل لملفات تعريف الارتباط الإعلانية بيخليها هي وشركاءها يعرضوا إعلانات بناءً على زياراتك. تقدر تقفل الإعلانات المخصصة من <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">إعدادات الإعلانات في جوجل</a>، وتعرف أكتر من <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener">صفحة جوجل عن الإعلانات</a>.</p>
      <h2>روابط خارجية</h2>
      <p>ملفات التحميل ممكن تكون مستضافة على خدمات زي GitHub وGoogle Play وApp Store، وليها سياسات خصوصية خاصة بيها.</p>
      <h2>تواصل</h2>
      <p>لو عندك أي سؤال عن الخصوصية ${email ? `ابعت على <a href="mailto:${esc(email)}">${esc(email)}</a>` : "تواصل معانا من قسم التواصل في الصفحة الرئيسية"}.</p>
    </div>
  </article>`;
}

/* ======================================================================
   Motion helpers
   ====================================================================== */
function attachTilt(root = document) {
  if (!canHover || reduceMotion) return;
  $$("[data-tilt]", root).forEach((el) => {
    if (el._tilt) return;
    el._tilt = true;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", `${(0.5 - y) * 14}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 16}deg`);
      el.style.setProperty("--gx", `${x * 100}%`);
      el.style.setProperty("--gy", `${y * 100}%`);
      el.classList.add("is-tilting");
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.classList.remove("is-tilting");
    });
  });
}

function attachMagnetic(root = document) {
  if (!canHover || !animOn) return;
  $$("[data-magnetic]", root).forEach((el) => {
    if (el._mag) return;
    el._mag = true;
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * 0.25);
      yTo((e.clientY - r.top - r.height / 2) * 0.35);
    });
    el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
  });
}

function setupReveals(root) {
  const els = $$("[data-reveal]", root);
  if (!animOn || !ScrollTrigger) { els.forEach((e) => (e.style.opacity = 1)); return []; }
  gsap.set(els, { opacity: 0, y: 50 });
  return ScrollTrigger.batch(els, {
    start: "top 92%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.07, overwrite: true }),
  });
}

/* ---------------- home intro & parallax ---------------- */
function splitChars(el) {
  const text = el.textContent;
  el.textContent = "";
  [...text].forEach((ch) => {
    const s = document.createElement("span");
    s.className = "char";
    s.textContent = ch === " " ? " " : ch;
    el.appendChild(s);
  });
}
$$(".hero-title .split").forEach(splitChars);

if (animOn) {
  const tl = gsap.timeline({ delay: 0.15 });
  tl.from(".hero-title .char", { yPercent: 115, rotateX: -80, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.035 })
    .from(".eyebrow", { y: 20, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.2)
    .from(".hero-sub", { y: 24, opacity: 0, duration: 0.9, ease: "power3.out" }, 0.7)
    .from(".hero-actions > *", { y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 }, 0.85)
    .from(".site-header", { y: -30, opacity: 0, duration: 0.8, ease: "power3.out" }, 0.4)
    .from([".hero-hint", ".scroll-cue"], { opacity: 0, duration: 1 }, 1.3);

  gsap.to("[data-parallax-hero]", {
    yPercent: -18, opacity: 0.15, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
  });
  $$("[data-speed]").forEach((el) => {
    gsap.fromTo(el, { yPercent: 120 * +el.dataset.speed }, {
      yPercent: -120 * +el.dataset.speed, ease: "none",
      scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

}
setupReveals($("#home-view"));
attachTilt();
attachMagnetic();
mountAds($("#home-view"));

const header = $(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (canHover) {
  let raf = 0, mx = 0, my = 0;
  window.addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => {
      document.body.style.setProperty("--mx", mx + "px");
      document.body.style.setProperty("--my", my + "px");
      raf = 0;
    });
  }, { passive: true });
}

/* ---------------- 3D hero ---------------- */
let hero3d = null;
(async () => {
  try {
    const t = document.createElement("canvas");
    if (!(t.getContext("webgl2") || t.getContext("webgl"))) throw new Error("no webgl");
    const mod = await import("./hero3d.js");
    hero3d = mod.initHero($("#hero-canvas"), { hoverTarget: $(".hero"), reduceMotion });
    if (!$("#home-view").hidden) hero3d.resume(); else hero3d.pause();
  } catch (err) {
    console.warn("3D hero disabled:", err);
    document.documentElement.classList.add("no-webgl");
  }
})();

// قائمة الموبايل
const menuBtn = $(".menu-btn");
const setMenu = (open) => {
  header.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
};
menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("menu-open")));
$(".nav").addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("pointerdown", (e) => { if (!e.target.closest(".site-header")) setMenu(false); });

/* ---------------- lightbox ---------------- */
const lb = $("#lightbox");
const lbImg = $("img", lb);
const lbCap = $("figcaption", lb);
const lbCount = $(".lb-count", lb);
let lbList = [], lbIndex = 0, lastFocus = null;

function lbShow(i, dir = 0) {
  lbIndex = (i + lbList.length) % lbList.length;
  const s = lbList[lbIndex];
  lbImg.src = url(s.src);
  lbImg.alt = s.caption || "";
  lbCap.textContent = s.caption || "";
  lbCount.textContent = `${lbIndex + 1} / ${lbList.length}`;
  if (animOn) gsap.fromTo(lbImg, { opacity: 0, x: dir * -60, scale: 0.96 }, { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: "power3.out" });
}
function lbOpen(list, i) {
  lbList = list; lastFocus = document.activeElement;
  lb.hidden = false; lenis?.stop(); document.body.style.overflow = "hidden";
  if (animOn) gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.35 });
  lbShow(i);
  $(".lb-close", lb).focus();
}
function lbClose() {
  const done = () => { lb.hidden = true; lenis?.start(); document.body.style.overflow = ""; lastFocus?.focus?.(); };
  if (animOn) gsap.to(lb, { opacity: 0, duration: 0.25, onComplete: done }); else done();
}
$(".lb-close", lb).addEventListener("click", lbClose);
$(".lb-next", lb).addEventListener("click", () => lbShow(lbIndex + 1, 1));
$(".lb-prev", lb).addEventListener("click", () => lbShow(lbIndex - 1, -1));
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-figure")) lbClose(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") lbClose();
  if (e.key === "ArrowLeft") lbShow(lbIndex + 1, 1);
  if (e.key === "ArrowRight") lbShow(lbIndex - 1, -1);
});
let sx = null;
lb.addEventListener("pointerdown", (e) => (sx = e.clientX));
lb.addEventListener("pointerup", (e) => {
  if (sx == null) return;
  const dx = e.clientX - sx; sx = null;
  if (Math.abs(dx) > 50) dx < 0 ? lbShow(lbIndex + 1, 1) : lbShow(lbIndex - 1, -1);
});

/* ======================================================================
   Router — clean URLs: /  /app/<id>  /privacy
   ====================================================================== */
const homeView = $("#home-view");
const pageView = $("#page-view");
const wipe = $(".page-wipe");
const metaDesc = $('meta[name="description"]');
const defaultDesc = metaDesc.content;
let pageTriggers = [];
let firstRoute = true;
let homeScrollY = 0;

// old links like /#/app/shatranga → /app/shatranga
if (location.hash.startsWith("#/app/")) history.replaceState(null, "", "/app/" + location.hash.slice(6));

const wipeIn = () =>
  animOn
    ? gsap.fromTo(wipe, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, ease: "power4.inOut" }).then()
    : Promise.resolve();
const wipeOut = () =>
  animOn
    ? gsap.fromTo(wipe, { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "power4.inOut" }).then()
    : Promise.resolve();

function parseRoute() {
  const p = location.pathname.replace(/\/+$/, "") || "/";
  const m = p.match(/^\/app\/([^/]+)$/);
  if (m) return { view: "app", id: decodeURIComponent(m[1]) };
  const pm = p.match(/^\/play\/([^/]+)$/);
  if (pm) return { view: "play", id: decodeURIComponent(pm[1]) };
  if (p === "/privacy") return { view: "privacy" };
  return { view: "home", section: location.hash.slice(1) };
}

function showPage(html, title, desc) {
  pageTriggers.forEach((t) => t.kill());
  pageView.innerHTML = html;
  homeView.hidden = true;
  pageView.hidden = false;
  hero3d?.pause();
  document.title = title;
  metaDesc.content = desc || defaultDesc;
  scrollToY(0);
  pageTriggers = setupReveals(pageView);
  attachTilt(pageView);
  attachMagnetic(pageView);
  mountAds(pageView);
}

let routing = false;
async function route({ restore = false } = {}) {
  if (routing) return;
  routing = true;
  imm.user = imm.game = false;
  applyImmersive();
  const r = parseRoute();
  const wasHome = !homeView.hidden;
  const changingView = firstRoute || r.view !== "home" || !wasHome;

  if (wasHome && r.view !== "home") homeScrollY = window.scrollY;
  if (changingView && !firstRoute) await wipeIn();

  if (r.view === "app") {
    const app = APPS.find((a) => a.id === r.id);
    if (!app) { routing = false; history.replaceState(null, "", "/"); return route(); }
    showPage(detailHTML(app), `${app.name} — ${SITE.brand}`, `${app.name}: ${app.tagline}`);
    $$("[data-shot]", pageView).forEach((el) => {
      const open = () => lbOpen(app.screenshots, +el.dataset.shot);
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open()));
    });
    $("[data-open-gallery]", pageView)?.addEventListener("click", () => scrollToEl($("#gallery")));
  } else if (r.view === "play") {
    const app = APPS.find((a) => a.id === r.id && a.play);
    if (!app) { routing = false; history.replaceState(null, "", "/"); return route(); }
    showPage(playHTML(app), `${app.play.title || app.name} — ${SITE.brand}`, `${app.play.title || app.name}: ${app.tagline}`);
    const stage = $("#play-stage");
    const frame = $("iframe", stage);
    frame.addEventListener("load", () => stage.classList.add("ready"), { once: true });
    if (canInstall(app)) {
      $("[data-install]", pageView)?.addEventListener("click", () => installGame(stage));
      frame.addEventListener("load", () => showInstall(true)); // the game's own menu has the button too
    }
    $("[data-fullscreen]", pageView)?.addEventListener("click", () => toggleFullscreen(stage));
    $("[data-exit-immersive]", pageView)?.addEventListener("click", () => setImmersive("user", false));
    setHomeScreenApp(app);
    if (STANDALONE) setImmersive("user", true); // opened from the Home Screen icon: the game is the whole app
  } else if (r.view === "privacy") {
    showPage(privacyHTML(), `سياسة الخصوصية — ${SITE.brand}`);
  } else {
    pageTriggers.forEach((t) => t.kill());
    pageTriggers = [];
    pageView.hidden = true;
    pageView.innerHTML = "";
    homeView.hidden = false;
    hero3d?.resume();
    document.title = SITE.brand;
    metaDesc.content = defaultDesc;
    if (changingView) scrollToY(restore ? homeScrollY : 0);
  }
  if (r.view !== "play") setHomeScreenApp(null);
  ScrollTrigger?.refresh();

  if (changingView && !firstRoute) await wipeOut();

  if (r.view === "home" && r.section && !restore) {
    const target = document.getElementById(r.section);
    if (target) setTimeout(() => scrollToEl(target, firstRoute), firstRoute ? 300 : 50);
  }
  firstRoute = false;
  routing = false;
}

function navigate(href) {
  if (href === location.pathname + location.hash) return;
  history.pushState(null, "", href);
  route();
}

document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a");
  if (!a) return;

  // section links (التطبيقات / عن البراند / تواصل)
  if (a.dataset.nav) {
    e.preventDefault();
    const sec = a.dataset.nav;
    if (!homeView.hidden) {
      sec === "top" ? scrollToEl(document.body) : scrollToEl(document.getElementById(sec));
      history.replaceState(null, "", sec === "top" ? "/" : `/#${sec}`);
    } else {
      history.pushState(null, "", sec === "top" ? "/" : `/#${sec}`);
      route();
    }
    return;
  }
  // internal page links
  const href = a.getAttribute("href");
  if (!href || !href.startsWith("/") || href.startsWith("//") || a.hasAttribute("download") || a.target === "_blank") return;
  e.preventDefault();
  navigate(href);
});

window.addEventListener("popstate", () => route({ restore: parseRoute().view === "home" && homeView.hidden }));

// a game in the play page can ask for the whole screen on phones (where real full screen isn't there, like iPhone)
window.addEventListener("message", (e) => {
  if (e.origin !== location.origin || !e.data || !["play:immersive", "play:install"].includes(e.data.type)) return;
  const frame = $("#play-stage iframe");
  if (!frame || e.source !== frame.contentWindow) return;
  if (e.data.type === "play:install") return void installGame($("#play-stage"));
  setImmersive("game", e.data.on);
});
/* ---------------- full screen on the play page ----------------
   Computer, Android, iPad: the browser's real full screen, same as always.
   iPhone has none for pages, so there (only) the button makes the game cover the whole page,
   and the real thing is the Home Screen icon.
   The game itself can also ask to cover the page while playing on a phone ("play:immersive"). */
const imm = { user: false, game: false };
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const IS_ANDROID = /Android/i.test(navigator.userAgent);
const STANDALONE = (IS_IOS && navigator.standalone === true) ||
  ((IS_IOS || IS_ANDROID) && !document.fullscreenElement && matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches);
function applyImmersive() {
  const on = imm.user || imm.game, root = document.documentElement;
  if (IS_IOS && on !== root.classList.contains("ios-cover")) {
    // iPhone/iPad cut a covering layer to the height of the page behind it, so there the page itself becomes the game
    if (on) imm.scrollY = window.scrollY;
    root.classList.toggle("ios-cover", on);
    lenis?.resize();
    scrollToY(on ? 0 : imm.scrollY);
  }
  document.body.classList.toggle("play-immersive", on);
  document.body.classList.toggle("play-imm-user", imm.user && !imm.game && !(IS_ANDROID && STANDALONE)); // the ✕ only shows when the person turned it on
}
function setImmersive(who, on) {
  imm[who] = !!on;
  applyImmersive();
  if (!imm.user || imm.game) { const tip = $(".play-tip"); if (tip) tip.hidden = true; } // the tip goes once the game starts
}
function toggleFullscreen(stage) {
  const real = stage.requestFullscreen || stage.webkitRequestFullscreen;
  if (!IS_IOS || (real && (document.fullscreenEnabled || document.webkitFullscreenEnabled))) {
    if (document.fullscreenElement) document.exitFullscreen();
    else real?.call(stage);
    return;
  }
  // iPhone
  if (imm.user) return setImmersive("user", false);
  setImmersive("user", true);
  homeScreenTip(stage);
}
// iPhone in Safari: say once or twice how to get rid of the Safari bars for real
function homeScreenTip(stage) {
  if (!IS_IOS || STANDALONE || !/Version\/.*Safari\//.test(navigator.userAgent)) return; // not inside TikTok, Facebook…
  let n = 0;
  try { n = +localStorage.getItem("homeScreenTip") || 0; localStorage.setItem("homeScreenTip", n + 1); } catch { /* fine */ }
  if (n >= 3) return;
  const tip = $(".play-tip", stage);
  const share = P('<path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/>');
  tip.innerHTML = `<p>📱 علشان شرايط سفاري تختفي خالص: دوس زرار المشاركة ${share} وبعدين <b>«إضافة إلى الشاشة الرئيسية»</b>، وافتح اللعبة من الأيقونة اللي هتظهر.</p><button type="button">تمام</button>`;
  tip.hidden = false;
  $("button", tip).addEventListener("click", () => (tip.hidden = true));
  clearTimeout(tip._t);
  tip._t = setTimeout(() => (tip.hidden = true), 14000);
}
/* ---------------- put a game on the phone's home screen ----------------
   Only for games with play.install in apps-data.js, only on phones, and not inside the installed app itself.
   Android (Chrome, Edge…): the browser hands us its own install window (beforeinstallprompt).
   iPhone, and browsers without that window: we show where the browser's own button is. */
let installPrompt = null;
function canInstall(app) {
  return !!(app.play && app.play.install) && (IS_IOS || IS_ANDROID) && !STANDALONE;
}
function showInstall(on) {
  const b = $("[data-install]");
  if (b) b.hidden = !on;
  $("#play-stage iframe")?.contentWindow?.postMessage({ type: "play:can-install", on }, location.origin);
}
window.addEventListener("beforeinstallprompt", (e) => {
  if (!IS_ANDROID) return;
  e.preventDefault(); // our button opens it
  installPrompt = e;
});
window.addEventListener("appinstalled", () => {
  installPrompt = null;
  showInstall(false);
  const stage = $("#play-stage");
  if (stage) installTip(stage, "✅ اللعبة بتنزل على شاشة موبايلك… افتحها من الأيقونة.", "✅ The game is being added to your phone… open it from its icon.");
});
async function installGame(stage) {
  for (let i = 0; i < 12 && IS_ANDROID && !installPrompt; i++) await new Promise((r) => setTimeout(r, 100)); // tapped very early
  if (installPrompt) {
    const e = installPrompt;
    installPrompt = null; // each one works once; the browser sends another if the person says no
    try { await e.prompt(); return; } catch { /* show them the way instead */ }
  }
  const ua = navigator.userAgent;
  if (/; wv\)|FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|Bytedance|Snapchat/i.test(ua) || (IS_IOS && !/Safari\//.test(ua))) {
    const [ar, en] = IS_IOS ? ["سفاري", "Safari"] : ["كروم", "Chrome"];
    return installTip(stage, `📲 مش هينفع من جوه التطبيق ده. افتح القايمة ⋯ واختار <b>«فتح في المتصفح»</b> (${ar})، ودوس الزرار ده تاني هناك.`,
      `📲 It can’t be done inside this app. Open the ⋯ menu, choose <b>“Open in browser”</b> (${en}), then tap this button again there.`);
  }
  if (IS_IOS) {
    const share = P('<path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/>');
    return installTip(stage, `📲 دوس زرار المشاركة ${share} في المتصفح (لو مش باين دوس ⋯ الأول)، وبعدين <b>«إضافة إلى الشاشة الرئيسية»</b>.`,
      `📲 Tap the browser’s Share button ${share} (if you can’t see it, tap ⋯ first), then <b>“Add to Home Screen”</b>.`);
  }
  installTip(stage, "📲 افتح قايمة المتصفح (⋮ أو ☰) ودوس <b>«إضافة إلى الشاشة الرئيسية»</b> أو <b>«تثبيت»</b>. ولو ثبّتها قبل كده هتلاقيها وسط تطبيقاتك.",
    "📲 Open the browser menu (⋮ or ☰) and tap <b>“Add to Home screen”</b> or <b>“Install”</b>. Already installed? Look among your apps.");
}
// says it in the language the game is showing
function installTip(stage, ar, en) {
  let english = false;
  try { english = $("iframe", stage).contentDocument.documentElement.lang === "en"; } catch { /* Arabic then */ }
  const tip = $(".play-tip", stage);
  tip.dir = english ? "ltr" : "rtl";
  tip.innerHTML = `<p>${english ? en : ar}</p><button type="button">${english ? "OK" : "تمام"}</button>`;
  tip.hidden = false;
  $("button", tip).addEventListener("click", () => (tip.hidden = true));
  clearTimeout(tip._t);
  tip._t = setTimeout(() => (tip.hidden = true), 20000);
  stage.scrollIntoView({ block: "nearest" });
}
// Android: the file that tells the browser this page can be installed (only while the game's page is open)
function setInstallFile(app) {
  if (!IS_ANDROID) return;
  $('link[rel="manifest"]', document.head)?.remove();
  installPrompt = null;
  if (!app?.play?.install) return;
  const l = document.createElement("link");
  l.rel = "manifest";
  l.href = url(app.play.install.manifest);
  document.head.append(l);
}
// name + icon the iPhone uses when the play page is added to the Home Screen
function setHomeScreenApp(app) {
  setInstallFile(app);
  if (!IS_IOS) return;
  const head = document.head;
  let title = $('meta[name="apple-mobile-web-app-title"]', head);
  let icon = $('link[rel="apple-touch-icon"]', head);
  if (!app) { title?.remove(); icon?.remove(); return; }
  if (!title) { title = document.createElement("meta"); title.name = "apple-mobile-web-app-title"; head.append(title); }
  title.content = app.name;
  if (!app.icon) { icon?.remove(); return; }
  if (!icon) { icon = document.createElement("link"); icon.rel = "apple-touch-icon"; head.append(icon); }
  icon.href = url(app.play?.install?.appleIcon || app.icon);
}

route();
