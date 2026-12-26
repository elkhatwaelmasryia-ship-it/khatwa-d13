/* ============================================================
   Core — الحالة، التخزين، الأيقونات، الرسوم، الترجمة، المساعدات
   ============================================================ */
const SK = "khatwa_d13";

const DEF = {
  seenSplash: false,
  auth: null,              // {name, role}
  theme: "light",
  accent: "blue",
  lang: "ar",
  enrolled: ["c1", "c4"],
  progress: { c1: { lesson: "l3", pct: 46 }, c4: { lesson: "l1", pct: 12 } },
  completed: { c1: ["l1", "l2"] },
  saved: ["c2", "c6"],
  notes: {},
  ratings: {},
  notifRead: [],
  wallet: 640,
  cart: [],
  orders: [],
  quiz: { i: 0, answers: [], done: false },
  lessonTab: "next",
  coursesView: "grid",
  teachersView: "grid",
  filterCat: "all",
  sort: "pop"
};

let S = load();

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(SK) || "{}");
    return Object.assign({}, DEF, raw);
  } catch (e) { return Object.assign({}, DEF); }
}
function save() {
  try { localStorage.setItem(SK, JSON.stringify(S)); } catch (e) {}
}

/* ---------------- accents ---------------- */
const ACCENTS = {
  blue:    { ar: "أزرق مخطط", en: "Blueprint", light: "#1257B8", dark: "#3D8CEA", soft: "#E4EDFB", softDark: "#0F3358" },
  cyan:    { ar: "سماوي",     en: "Cyan",      light: "#0B6E82", dark: "#35B4C9", soft: "#DFF2F5", softDark: "#0A2C36" },
  indigo:  { ar: "نيلي",      en: "Indigo",    light: "#3B3FA8", dark: "#8A8EF0", soft: "#E8E9FB", softDark: "#1B1E48" },
  rust:    { ar: "صدأ",       en: "Rust",      light: "#A6432F", dark: "#E88266", soft: "#FBE9E4", softDark: "#3A1A13" },
  green:   { ar: "أخضر هندسي", en: "Green",    light: "#146B4B", dark: "#4FC08F", soft: "#E2F3EA", softDark: "#0C2A20" },
  amber:   { ar: "عسلي",      en: "Amber",     light: "#9A6512", dark: "#E2AF55", soft: "#FAEFD9", softDark: "#31220B" }
};

function applyLook() {
  const dark = S.theme === "dark";
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  document.documentElement.setAttribute("dir", S.lang === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", S.lang);
  const a = ACCENTS[S.accent] || ACCENTS.blue;
  const root = document.documentElement.style;
  root.setProperty("--accent", dark ? a.dark : a.light);
  root.setProperty("--accent-ink", dark ? a.dark : a.light);
  root.setProperty("--accent-soft", dark ? a.softDark : a.soft);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#06182A" : (S.accent === "blue" ? "#0A2440" : a.light));
}

/* ---------------- i18n ---------------- */
const I18N = {
  home: ["الرئيسية", "Home"], courses: ["الكورسات", "Courses"], packages: ["الباقات", "Packages"],
  store: ["المتجر", "Store"], account: ["الحساب", "Account"], splash: ["البداية", "Start"],
  login: ["تسجيل الدخول", "Sign in"], signup: ["حساب جديد", "Sign up"], role: ["اختار دورك", "Choose your role"],
  continue: ["أكمل المشاهدة", "Continue watching"], myCourses: ["كورساتي", "My courses"],
  saved: ["المحفوظات", "Saved"], notifications: ["الإشعارات", "Notifications"], wallet: ["المحفظة", "Wallet"],
  settings: ["الإعدادات", "Settings"], support: ["الدعم", "Support"], admin: ["لوحة الأدمن", "Admin"],
  teachers: ["المحاضرين", "Lecturers"], teacher: ["المحاضر", "Lecturer"], course: ["الكورس", "Course"],
  lesson: ["الدرس", "Lesson"], quiz: ["الكويز", "Quiz"], search: ["ابحث عن كورس أو محاضر", "Search courses or lecturers"],
  subscribe: ["اشترك في الكورس", "Subscribe"], subscribed: ["أنت مشترك", "Subscribed"], free: ["مجاني", "Free"],
  locked: ["مقفول", "Locked"], open: ["مفتوح", "Open"], soon: ["قريبًا", "Coming soon"],
  all: ["الكل", "All"], sort: ["ترتيب", "Sort"], filters: ["فلاتر", "Filters"], rating: ["التقييم", "Rating"],
  lessons: ["درس", "lessons"], hours: ["ساعة", "hours"], students: ["طالب", "students"], price: ["السعر", "Price"],
  buy: ["اشتري", "Buy"], cart: ["السلة", "Cart"], checkout: ["إتمام الشراء", "Checkout"],
  dark: ["الوضع الليلي", "Dark mode"], accent: ["لون الأكسنت", "Accent colour"], language: ["اللغة", "Language"],
  logout: ["تسجيل الخروج", "Sign out"], next: ["الدرس التالي", "Next lesson"], notes: ["ملاحظات", "Notes"],
  attachments: ["مرفقات", "Attachments"], rate: ["تقييم", "Rate"], result: ["النتيجة", "Result"],
  review: ["مراجعة", "Review"], retry: ["أعد المحاولة", "Try again"], empty: ["لا يوجد شيء هنا بعد", "Nothing here yet"],
  viewAll: ["الكل", "All"], hoursShort: ["س", "h"], min: ["د", "m"], stats: ["إحصائياتك", "Your stats"],
  offers: ["العروض", "Offers"], kpis: ["مؤشرات", "KPIs"], demo: ["نسخة تجريبية — بيانات وهمية", "Demo — mock data"]
};
function t(k) { const v = I18N[k]; return v ? (S.lang === "ar" ? v[0] : v[1]) : k; }
function L(ar, en) { return S.lang === "ar" ? ar : (en || ar); }
function isAr() { return S.lang === "ar"; }

/* ---------------- helpers ---------------- */
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function money(n) { return `<span class="price"><b>${Number(n).toLocaleString("en-US")}</b><span>ج.م</span></span>`; }
function moneyTxt(n) { return Number(n).toLocaleString("en-US") + " ج.م"; }
function pad2(n) { return String(n).padStart(2, "0"); }
function course(id) { return DATA.courses.find(c => c.id === id); }
function teacher(id) { return DATA.teachers.find(x => x.id === id); }
function pkg(id) { return DATA.packages.find(p => p.id === id); }
function product(id) { return DATA.products.find(p => p.id === id); }
function enrolled(id) { return S.enrolled.indexOf(id) > -1; }
function isFree(c) { return c.price === 0; }
function flatLessons(c) { const out = []; c.chapters.forEach(ch => ch.lessons.forEach(l => out.push(l))); return out; }
function stars(r, size) {
  const full = Math.round(r);
  let h = "";
  for (let i = 1; i <= 5; i++) h += `<svg class="${i <= full ? "" : "off"}" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"/></svg>`;
  return `<span class="stars">${h}</span>`;
}

/* ---------------- icons ---------------- */
const P = {
  home: '<path d="M3 10.6 12 3l9 7.6V21h-6v-6.4H9V21H3z"/>',
  grid: '<path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z"/>',
  pkg: '<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
  bag: '<path d="M6 8h12l-1 12H7zM9 8V6a3 3 0 0 1 6 0v2"/>',
  user: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M4.5 21c0-3.9 3.4-6 7.5-6s7.5 2.1 7.5 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
  filter: '<path d="M3 6h18M6.5 12h11M10.5 18h3"/>',
  sort: '<path d="M7 4v16M7 20l-3-3M17 20V4M17 4l3 3"/>',
  lock: '<path d="M6 11h12v10H6zM9 11V8a3 3 0 0 1 6 0v3"/>',
  play: '<path d="M8 5l12 7-12 7z"/>',
  arrowStart: '<path d="M9 5l7 7-7 7"/>',
  chevEnd: '<path d="M9 5l7 7-7 7"/>',
  check: '<path d="M4 12.5l5 5L20 6.5"/>',
  bell: '<path d="M6 16V10a6 6 0 1 1 12 0v6l2 3H4zM10 21h4"/>',
  wallet: '<path d="M3 7h18v12H3zM3 7l3-3h12l3 3M16 13h2.5"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H5.5A1.5 1.5 0 0 1 4 18.5zM20 14h-3v6h1.5A1.5 1.5 0 0 0 20 18.5z"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  book: '<path d="M5 4h9a4 4 0 0 1 4 4v12H8a3 3 0 0 1-3-3z"/><path d="M18 16H8"/>',
  note: '<path d="M6 3h9l4 4v14H6zM15 3v4h4"/>',
  download: '<path d="M12 4v10M12 14l-4-4M12 14l4-4M5 19h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 2"/>',
  users: '<path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M2.5 20c0-3.4 2.9-5.5 6.5-5.5s6.5 2.1 6.5 5.5"/><path d="M16.5 5.6a3 3 0 0 1 0 5.8M18 20c0-2.3-.7-3.9-1.8-4.9"/>',
  verified: '<path d="M12 3l2.2 2.1 3.1-.4.4 3.1L20 10l-1.6 2.4.9 3-3 .9-1.3 2.8-2.9-1.2-2.9 1.2L8.9 16l-3-.9.9-3L5 10l2.3-2.2.4-3.1 3.1.4z"/><path d="M9 11.6l2 2 4-4"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.6 3 14.4 0 18M12 3c-3 3.6-3 14.4 0 18"/>',
  cap: '<path d="M2 9l10-4.5L22 9l-10 4.5z"/><path d="M6 11.2V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.8"/>',
  board: '<path d="M3 4h18v12H3zM8 20h8M12 16v4"/>',
  code: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>',
  atom: '<circle cx="12" cy="12" r="2.2"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
  pulse: '<path d="M2 12h4l2.5-6 3.5 12 2.5-6H22"/>',
  flask: '<path d="M9 3h6M10 3v6L5 19a1 1 0 0 0 .9 1.5h12.2A1 1 0 0 0 19 19l-5-10V3"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
  curve: '<path d="M3 4v16h18"/><path d="M3 18c6 0 6-12 12-12 3 0 4 2 6 2"/>',
  map: '<path d="M9 4l6 2 6-2v14l-6 2-6-2-6 2V6z"/><path d="M9 4v14M15 6v14"/>',
  plane: '<path d="M2 13l20-6-7 13-3-5z"/>',
  ruler: '<path d="M3 9l6-6 12 12-6 6z"/><path d="M7.5 7.5l2 2M11 4l2 2M4 11l2 2"/>',
  calc: '<path d="M5 3h14v18H5zM8 7h8M8 12h2M12 12h2M16 12h.01M8 16h2M12 16h2M16 16h.01"/>',
  shirt: '<path d="M8 4l4 2 4-2 5 3-2 4-2-1v10H7V10L5 11 3 7z"/>',
  share: '<path d="M12 3v12M12 3l-4 4M12 3l4 4M5 14v6h14v-6"/>',
  calendar: '<path d="M4 6h16v15H4zM4 10h16M8 3v4M16 3v4"/>',
  mail: '<path d="M3 6h18v12H3z"/><path d="M3 6l9 7 9-7"/>',
  phone: '<path d="M6 3h3l2 5-2 2a12 12 0 0 0 5 5l2-2 5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
  logout: '<path d="M15 4h5v16h-5M10 8l-4 4 4 4M6 12h9"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6h.01"/>',
  send: '<path d="M3 12l18-8-7 18-3-7z"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  star: '<path d="M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"/>'
};
function ic(name, cls) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="${cls || ""}">${P[name] || P.info}</svg>`;
}
const GLYPH = { atom: "atom", pulse: "pulse", flask: "flask", code: "code", pen: "pen", curve: "curve", map: "map", plane: "plane", book: "book", note: "note", ruler: "ruler", calc: "calc", shirt: "shirt", head: "headset" };

/* ---------------- technical figure (line-art portrait) ---------------- */
function figure(seed, size) {
  const v = seed % 4;
  const hair = [
    '<path d="M18 26c0-9 6-15 14-15s14 6 14 15c0 4-1 7-2 9h-4c1-3 1-6 1-8 0-5-4-8-9-8s-9 3-9 8c0 2 0 5 1 8h-4c-1-2-2-5-2-9z"/>',
    '<path d="M17 24c2-8 8-13 15-13s13 5 15 13c-3-1-5-3-6-5-4 4-14 5-18 1-2 2-3 3-6 4z"/>',
    '<path d="M16 34V24c0-9 7-15 16-15s16 6 16 15v10c-2 1-4 1-5-1V24c-4 2-18 2-22 0v9c-1 2-3 2-5 1z"/>',
    '<path d="M19 25c0-8 6-13 13-13s13 5 13 13c0 3-1 5-2 7h-3c1-2 1-4 1-6 0-4-4-7-9-7s-9 3-9 7c0 2 0 4 1 6h-3c-1-2-2-4-2-7z"/>'
  ][v];
  const face = '<circle cx="32" cy="27" r="9.5"/><path d="M32 36.5v3"/>';
  const glasses = v === 3 ? '<path d="M25.5 26.5h5M33.5 26.5h5M30.5 26.5h3"/><circle cx="27.5" cy="26.5" r="2.2"/><circle cx="36.5" cy="26.5" r="2.2"/>' : '<path d="M28.5 26.5h.01M35.5 26.5h.01"/>';
  const body = '<path d="M12 64c1-9 8-16 20-16s19 7 20 16"/><path d="M32 48v-8"/><path d="M24 42l8 6 8-6"/>';
  return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="width:${size}px;height:${size}px">
    <g opacity=".9">${hair}${face}${glasses}${body}</g></svg>`;
}
