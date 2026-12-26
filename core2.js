/* ============================================================
   Router + shell (header / tabs / sheet / toast)
   ============================================================ */
const VIEWS = {};

const ROUTES = {
  splash:       { v: "splash",        code: "INIT.01", ar: "البداية",        en: "Start",       bare: true },
  auth:         { v: "auth",          code: "AUTH.02", ar: "الدخول",         en: "Sign in",     bare: true },
  home:         { v: "home",          code: "SEC.00",  ar: "الرئيسية",       en: "Home",        brand: true },
  courses:      { v: "courses",       code: "SEC.01",  ar: "الكورسات",       en: "Courses" },
  course:       { v: "course",        code: "SEC.02",  ar: "صفحة الكورس",    en: "Course" },
  lesson:       { v: "lesson",        code: "SEC.03",  ar: "مشغل الدرس",     en: "Lesson" },
  quiz:         { v: "quiz",          code: "SEC.04",  ar: "الكويز",         en: "Quiz" },
  teachers:     { v: "teachers",      code: "SEC.05",  ar: "المحاضرين",      en: "Lecturers" },
  teacher:      { v: "teacher",       code: "SEC.05",  ar: "المحاضر",        en: "Lecturer" },
  packages:     { v: "packages",      code: "SEC.06",  ar: "الباقات",        en: "Packages" },
  store:        { v: "store",         code: "SEC.07",  ar: "المتجر",         en: "Store" },
  account:      { v: "account",       code: "SEC.08",  ar: "الحساب",         en: "Account" },
  myCourses:    { v: "myCourses",     code: "SEC.08.1", ar: "كورساتي",       en: "My courses" },
  saved:        { v: "saved",         code: "SEC.08.2", ar: "المحفوظات",     en: "Saved" },
  notifications:{ v: "notifications", code: "SEC.08.3", ar: "الإشعارات",     en: "Notifications" },
  wallet:       { v: "wallet",        code: "SEC.08.4", ar: "المحفظة",       en: "Wallet" },
  settings:     { v: "settings",      code: "SEC.08.5", ar: "الإعدادات",     en: "Settings" },
  support:      { v: "support",       code: "SEC.09",  ar: "الدعم",         en: "Support" },
  admin:        { v: "admin",         code: "SEC.10",  ar: "لوحة الأدمن",   en: "Admin" }
};

const TABS = [
  { id: "home",     hash: "#/home",     icon: "home",  key: "home" },
  { id: "courses",  hash: "#/courses",  icon: "grid",  key: "courses" },
  { id: "packages", hash: "#/packages", icon: "pkg",   key: "packages" },
  { id: "store",    hash: "#/store",    icon: "bag",   key: "store" },
  { id: "account",  hash: "#/account",  icon: "user",  key: "account" }
];

function parseHash() {
  const raw = (location.hash || "#/splash").replace(/^#\/?/, "");
  const [name, ...params] = raw.split("/");
  const key = name || "splash";
  const route = ROUTES[key] ? key : "home";
  return { key, route, params, def: ROUTES[route] };
}

function go(hash, replace) {
  if (replace) location.replace(hash); else location.hash = hash;
}

function headerHTML(r) {
  const d = r.def;
  const ar = isAr();
  const title = d.brand ? (ar ? DATA.academy.name : DATA.academy.nameEn) : (ar ? d.ar : d.en);
  const code = d.code + (r.params[0] && r.def.v === "course" ? " · " + (course(r.params[0]) || {}).code : "");
  const back = !d.bare && !d.brand && r.key !== "home";
  return `
    ${back ? `<button class="back-btn" data-act="back" aria-label="${ar ? "رجوع" : "Back"}">${ic("arrowStart")}</button>`
            : `<div class="hdr-logo"><img src="logo-mark.png" alt=""></div>`}
    <div class="hdr-txt">
      <div class="hdr-title">${esc(title)}</div>
      <div class="hdr-code">${esc(code)}</div>
    </div>
    <div class="hdr-actions">
      <button class="icon-btn" data-act="lang" aria-label="language">${ic("globe")}</button>
      <button class="icon-btn" data-act="theme" aria-label="theme">${ic(S.theme === "dark" ? "sun" : "moon")}</button>
    </div>`;
}

function tabsHTML(r) {
  const active = TABS.find(t => t.id === r.key || (t.id === "courses" && ["course", "lesson", "quiz", "teachers", "teacher"].indexOf(r.key) > -1));
  return TABS.map(tb => `
    <a class="tab ${active && active.id === tb.id ? "on" : ""}" href="${tb.hash}" data-nav>
      ${ic(tb.icon)}<span>${esc(t(tb.key))}</span>
    </a>`).join("");
}

let lastY = 0;
function onScroll() {
  const y = window.scrollY || 0;
  const tabs = document.getElementById("tabs");
  if (!tabs) return;
  if (y > lastY + 8 && y > 80) tabs.classList.add("hide");
  else if (y < lastY - 6) tabs.classList.remove("hide");
  lastY = y;
}

function render() {
  const r = parseHash();
  if (!S.seenSplash && !S.auth && r.key !== "splash" && r.key !== "auth") { go("#/auth", true); return; }
  if (!S.auth && r.key !== "auth" && r.key !== "splash") { go("#/auth", true); return; }

  const hdr = document.getElementById("hdr");
  const main = document.getElementById("main");
  const tabs = document.getElementById("tabs");
  const d = r.def;

  hdr.style.display = d.bare ? "none" : "flex";
  hdr.innerHTML = d.bare ? "" : headerHTML(r);
  tabs.style.display = d.bare ? "none" : "grid";
  tabs.innerHTML = d.bare ? "" : tabsHTML(r);
  main.style.paddingTop = d.bare ? "0" : "calc(var(--hdr-h) + 14px)";

  const fn = VIEWS[d.v] || VIEWS.home;
  main.innerHTML = `<div class="view">${fn(r)}</div>`;
  document.title = (isAr() ? d.ar : d.en) + " · " + DATA.academy.name;

  if (!d.bare) window.scrollTo(0, 0);
  lastY = 0;
  tabs.classList.remove("hide");
  const activeTab = document.querySelector(".tab.on");
  if (activeTab) activeTab.classList.remove("hide");
}

function refresh() { save(); render(); }

/* ---------------- toast ---------------- */
let toastT = null;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("on");
  clearTimeout(toastT);
  toastT = setTimeout(() => el.classList.remove("on"), 1900);
}
function soon(what) { toast((isAr() ? "«" : "\"") + (what || (isAr() ? "دي" : "this")) + (isAr() ? "» قريبًا" : "\" is coming soon")); }

/* ---------------- sheet ---------------- */
function openSheet(html) {
  const w = document.getElementById("sheet");
  w.innerHTML = `<div class="sheet-bg" data-act="closeSheet"></div><div class="sheet"><div class="sheet-grab"></div>${html}</div>`;
  w.classList.add("on");
  w.setAttribute("aria-hidden", "false");
}
function closeSheet() {
  const w = document.getElementById("sheet");
  w.classList.remove("on");
  w.setAttribute("aria-hidden", "true");
  w.innerHTML = "";
}

/* ---------------- boot ---------------- */
function boot() {
  const q = new URLSearchParams(location.search);
  if (q.get("u") === "demo") {
    S.auth = S.auth || { name: isAr() ? "أحمد محمود" : "Ahmed Mahmoud", role: "student" };
    S.seenSplash = true;
    save();
  }
  applyLook();
  if (!location.hash) {
    if (S.auth) location.replace("#/home");
    else if (S.seenSplash) location.replace("#/auth");
    else location.replace("#/splash");
  }
  render();
  window.addEventListener("hashchange", render);
  window.addEventListener("scroll", onScroll, { passive: true });
}
