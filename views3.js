/* ============================================================
   Views 3 — account · myCourses · saved · notifications · wallet
             settings · support · admin
   ============================================================ */

VIEWS.account = function () {
  const ar = isAr();
  const name = (S.auth && S.auth.name) || (ar ? "أحمد محمود" : "Ahmed Mahmoud");
  const role = DATA.roles.find(r => r.id === ((S.auth && S.auth.role) || "student"));
  const items = [
    ["myCourses", "book", ar ? "كورساتي" : "My courses", S.enrolled.length + " " + (ar ? "كورس" : "courses")],
    ["saved", "bookmark", ar ? "المحفوظات" : "Saved", S.saved.length + " " + (ar ? "عنصر" : "items")],
    ["notifications", "bell", ar ? "الإشعارات" : "Notifications", (DATA.notifs.filter(n => n.unread && S.notifRead.indexOf(n.id) < 0).length) + " " + (ar ? "جديد" : "new")],
    ["wallet", "wallet", ar ? "المحفظة" : "Wallet", moneyTxt(S.wallet)],
    ["admin", "chart", ar ? "لوحة الأدمن" : "Admin dashboard", ar ? "تجريبي" : "demo"],
    ["support", "headset", ar ? "الدعم" : "Support", ar ? "رد خلال ساعة" : "1h reply"],
    ["settings", "gear", ar ? "الإعدادات" : "Settings", ""]
  ];
  return `
  <div class="card pad tick prof">
    <div class="row" style="gap:12px">
      <div class="fig prof-fig">${figure(1, 62)}</div>
      <div class="grow">
        <div class="spec">STD-1042 · ${esc(role ? (ar ? role.ar : role.en) : "")}</div>
        <div class="prof-n">${esc(name)}</div>
        <div class="prof-s mono">0100 123 4567</div>
      </div>
      <button class="icon-btn" data-act="soon" data-what="${esc(ar ? "تعديل البروفايل" : "profile editing")}">${ic("pen")}</button>
    </div>
    <div class="prof-stats">
      <div><b class="mono">${S.enrolled.length}</b><span>${esc(ar ? "كورسات" : "courses")}</span></div>
      <div><b class="mono">${DATA.stats.lessons}</b><span>${esc(ar ? "دروس" : "lessons")}</span></div>
      <div><b class="mono">${DATA.stats.points.toLocaleString("en-US")}</b><span>${esc(ar ? "نقاط" : "points")}</span></div>
    </div>
  </div>

  <div class="card" style="margin-top:12px">
    ${items.map(([route, icon, label, meta]) => `
      <a class="lrow" style="padding-inline:12px" href="#/${route}" data-nav>
        <span class="ico">${ic(icon)}</span>
        <div class="grow"><div class="t">${esc(label)}</div>${meta ? `<div class="s">${esc(meta)}</div>` : ""}</div>
        <span class="chev">${ic("chevEnd")}</span>
      </a>`).join("")}
  </div>

  <div class="card pad" style="margin-top:12px">
    <div class="row between"><span class="spec">QUICK</span><span class="mono" style="font-size:9px;color:var(--muted)">${esc(ar ? "اختصارات" : "shortcuts")}</span></div>
    <div class="grid3" style="margin-top:10px">
      <a class="qbtn" href="#/courses" data-nav>${ic("grid")}<span>${esc(t("courses"))}</span></a>
      <a class="qbtn" href="#/packages" data-nav>${ic("pkg")}<span>${esc(t("packages"))}</span></a>
      <a class="qbtn" href="#/store" data-nav>${ic("bag")}<span>${esc(t("store"))}</span></a>
    </div>
  </div>

  <button class="btn ghost" style="margin-top:14px" data-act="logout">${ic("logout")}<span>${esc(t("logout"))}</span></button>
  <div class="footer">
    <img src="logo.png" alt="">
    <div class="f1">${esc(DATA.academy.name)}</div>
    <div class="f2">${esc(DATA.academy.nameEn)} · BUILD D13</div>
  </div>`;
};

VIEWS.myCourses = function () {
  const ar = isAr();
  const list = S.enrolled.map(course).filter(Boolean);
  if (!list.length) return `<div class="card pad" style="text-align:center">
    <div class="muted">${esc(t("empty"))}</div>
    <a class="btn ghost sm" style="margin-top:10px" href="#/courses" data-nav>${esc(t("courses"))}</a></div>`;
  return `<div class="spec" style="margin-bottom:10px">${pad2(list.length)} ENROLLED</div>
  <div class="stack">
    ${list.map(c => {
      const pr = S.progress[c.id];
      const lsn = flatLessons(c).find(l => l.id === (pr && pr.lesson)) || flatLessons(c)[0];
      return `<div class="card pad">
        <div class="row" style="gap:10px">
          <div class="mini" style="width:84px">${coverHTML(c, {})}</div>
          <div class="grow">
            <div class="crow-code">${c.code}</div>
            <div class="crow-t">${esc(L(c.title, c.titleEn))}</div>
            <div class="crow-m mono">${c.lessons} ${esc(t("lessons"))} · ${c.hours} ${esc(t("hours"))}</div>
          </div>
        </div>
        <div class="row between" style="margin:10px 0 5px"><span class="spec">PROGRESS</span><span class="mono" style="font-size:11px;font-weight:700">${pr ? pr.pct : 0}%</span></div>
        <div class="prog"><i style="width:${pr ? pr.pct : 0}%"></i></div>
        <div class="row between" style="margin-top:10px">
          <span class="muted" style="font-size:11px">${esc(ar ? "آخر درس: " : "Last: ")}${esc(lsn ? lsn.ar : "")}</span>
          <a class="btn xs" href="#/lesson/${c.id}/${lsn ? lsn.id : "l1"}" data-nav>${ic("play")}<span>${esc(ar ? "كمّل" : "Resume")}</span></a>
        </div>
      </div>`;
    }).join("")}
  </div>`;
};

VIEWS.saved = function () {
  const ar = isAr();
  const list = S.saved.map(course).filter(Boolean);
  if (!list.length) return `<div class="card pad" style="text-align:center;color:var(--muted)">${esc(t("empty"))}</div>`;
  return `<div class="spec" style="margin-bottom:10px">${pad2(list.length)} SAVED</div>
  <div class="stack">${list.map(c => `
    <div class="card pad-sm row" style="gap:10px">
      <div class="mini" style="width:76px">${coverHTML(c, {})}</div>
      <a class="grow" href="#/course/${c.id}" data-nav>
        <div class="crow-code">${c.code}</div>
        <div class="crow-t" style="font-size:12.5px">${esc(L(c.title, c.titleEn))}</div>
        <div class="crow-f" style="margin-top:4px">${money(c.price)}</div>
      </a>
      <button class="icon-btn" data-act="unsave" data-id="${c.id}" aria-label="remove">${ic("x")}</button>
    </div>`).join("")}</div>`;
};

VIEWS.notifications = function () {
  const ar = isAr();
  const unread = DATA.notifs.filter(n => n.unread && S.notifRead.indexOf(n.id) < 0).length;
  return `<div class="row between" style="margin-bottom:10px">
    <span class="spec">${pad2(DATA.notifs.length)} NOTIFICATIONS · ${unread} NEW</span>
    <button class="btn xs ghost" data-act="readAll">${esc(ar ? "تحديد الكل كمقروء" : "Mark all read")}</button>
  </div>
  <div class="stack">${DATA.notifs.map(n => {
    const read = S.notifRead.indexOf(n.id) > -1 || !n.unread;
    return `<div class="card pad-sm notif ${read ? "" : "unread"}">
      <div class="row between"><span class="tag">${esc(n.kind)}</span><span style="font-size:9.5px;color:var(--muted)">${esc(n.t)}</span></div>
      <div class="notif-t">${esc(n.ar)}</div>
      ${read ? "" : `<span class="unread-dot"></span>`}
    </div>`;
  }).join("")}</div>`;
};

VIEWS.wallet = function () {
  const ar = isAr();
  return `
  <div class="card pad tick wallet">
    <div class="spec">BALANCE</div>
    <div class="wallet-n"><b class="mono">${S.wallet.toLocaleString("en-US")}</b><span>ج.م</span></div>
    <div class="row" style="gap:8px;margin-top:12px">
      <button class="btn sm" data-act="soon" data-what="${esc(ar ? "الشحن" : "top-up")}">${ic("plus")}<span>${esc(ar ? "شحن" : "Top up")}</span></button>
      <button class="btn sm ghost" data-act="soon" data-what="${esc(ar ? "كود الخصم" : "promo codes")}">${esc(ar ? "كود خصم" : "Promo")}</button>
    </div>
    <div class="wallet-m"><span class="mono">WALLET-1042</span> · ${esc(ar ? "آخر تحديث اليوم" : "updated today")}</div>
  </div>
  <div class="sec-h"><span class="code">TX</span><h2>${esc(ar ? "الحركة" : "Transactions")}</h2><span class="line"></span></div>
  <div class="card">
    ${DATA.wallet.map(w => `
      <div class="lrow" style="padding-inline:12px">
        <span class="ico">${ic(w.dir === "in" ? "plus" : "bag")}</span>
        <div class="grow"><div class="t">${esc(w.ar)}</div><div class="s">${esc(w.t)}</div></div>
        <span class="mono ${w.dir === "in" ? "pos" : "neg"}" style="font-weight:700;font-size:12px">${w.dir === "in" ? "+" : "−"}${Math.abs(w.amt)}</span>
      </div>`).join("")}
  </div>
  <div class="notice" style="margin-top:12px">${ic("info")}<span>${esc(ar ? "الرصيد تجريبي — مفيش فلوس حقيقية في النسخة دي." : "Demo balance — no real money in this build.")}</span></div>`;
};

VIEWS.settings = function () {
  const ar = isAr();
  return `
  <div class="card">
    <div class="lrow" style="padding-inline:12px">
      <span class="ico">${ic(S.theme === "dark" ? "moon" : "sun")}</span>
      <div class="grow"><div class="t">${esc(t("dark"))}</div><div class="s">${esc(ar ? "بيتحفظ على الجهاز" : "saved on this device")}</div></div>
      <button class="sw ${S.theme === "dark" ? "on" : ""}" data-act="toggleTheme" aria-label="dark mode"></button>
    </div>
    <div class="lrow" style="padding-inline:12px">
      <span class="ico">${ic("globe")}</span>
      <div class="grow"><div class="t">${esc(t("language"))}</div><div class="s">${S.lang === "ar" ? "العربية · RTL" : "EN · LTR"}</div></div>
      <div class="seg" style="width:104px">
        <button class="${S.lang === "ar" ? "on" : ""}" data-act="setLang" data-id="ar">ع</button>
        <button class="${S.lang === "en" ? "on" : ""}" data-act="setLang" data-id="en">EN</button>
      </div>
    </div>
  </div>

  <div class="sec-h"><span class="code">CL</span><h2>${esc(t("accent"))}</h2><span class="line"></span></div>
  <div class="card pad">
    <div class="swatches">
      ${Object.keys(ACCENTS).map(k => {
        const a = ACCENTS[k];
        return `<button class="swatch ${S.accent === k ? "on" : ""}" data-act="accent" data-id="${k}" style="--c:${a.light}">
          <i style="background:${a.light}"></i><span>${esc(ar ? a.ar : a.en)}</span></button>`;
      }).join("")}
    </div>
  </div>

  <div class="sec-h"><span class="code">NT</span><h2>${esc(ar ? "الإشعارات" : "Notifications")}</h2><span class="line"></span></div>
  <div class="card">
    ${[[ar ? "دروس جديدة" : "New lessons", "bell"], [ar ? "تذكير الكويزات" : "Quiz reminders", "clock"], [ar ? "عروض وباقات" : "Offers", "pkg"]].map(([lbl, icn], i) => `
      <div class="lrow" style="padding-inline:12px">
        <span class="ico">${ic(icn)}</span>
        <div class="grow"><div class="t">${esc(lbl)}</div></div>
        <button class="sw ${i < 2 ? "on" : ""}" data-act="toggleSw" aria-label="toggle"></button>
      </div>`).join("")}
  </div>

  <div class="card" style="margin-top:12px">
    <a class="lrow" style="padding-inline:12px" href="#/support" data-nav><span class="ico">${ic("headset")}</span><div class="grow"><div class="t">${esc(t("support"))}</div></div><span class="chev">${ic("chevEnd")}</span></a>
    <div class="lrow" style="padding-inline:12px"><span class="ico">${ic("shield")}</span><div class="grow"><div class="t">${esc(ar ? "الخصوصية والشروط" : "Privacy & terms")}</div></div>
      <button class="btn xs ghost" data-act="soon" data-what="${esc(ar ? "صفحة الشروط" : "terms page")}">${esc(t("soon"))}</button></div>
    <div class="lrow" style="padding-inline:12px"><span class="ico">${ic("info")}</span><div class="grow"><div class="t">${esc(ar ? "عن النسخة" : "About")}</div><div class="s">D13 · blueprint · 1.0.0</div></div></div>
  </div>
  <button class="btn ghost" style="margin-top:14px" data-act="logout">${ic("logout")}<span>${esc(t("logout"))}</span></button>`;
};

VIEWS.support = function () {
  const ar = isAr();
  return `
  <div class="card pad tick">
    <div class="spec">SEC.09 · SUPPORT</div>
    <div class="sup-t">${esc(ar ? "إحنا معاك" : "We're with you")}</div>
    <div class="muted" style="font-size:12px">${esc(ar ? "اختار طريقة التواصل الأسرع ليك." : "Pick the fastest way to reach us.")}</div>
    <div class="row" style="gap:8px;margin-top:12px">
      <button class="btn sm" data-act="soon" data-what="${esc(ar ? "الاتصال" : "calls")}">${ic("phone")}<span>${esc(ar ? "اتصال" : "Call")}</span></button>
      <button class="btn sm ghost" data-act="soon" data-what="${esc(ar ? "واتساب" : "WhatsApp")}">${ic("send")}<span>WhatsApp</span></button>
      <button class="btn sm ghost" data-act="soon" data-what="${esc(ar ? "البريد" : "email")}">${ic("mail")}<span>${esc(ar ? "بريد" : "Mail")}</span></button>
    </div>
  </div>

  <div class="card pad" style="margin-top:12px">
    <div class="spec">TICKET</div>
    <label class="field"><span class="lab">${esc(ar ? "الموضوع" : "Subject")}<i>SUBJ</i></span><input class="inp" placeholder="${esc(ar ? "مثال: فيديو مش بيفتح" : "e.g. video won't open")}"></label>
    <label class="field"><span class="lab">${esc(ar ? "التفاصيل" : "Details")}<i>BODY</i></span><textarea class="inp" rows="4" placeholder="${esc(ar ? "اكتب المشكلة بالتفصيل…" : "Describe it…")}"></textarea></label>
    <button class="btn" style="margin-top:12px" data-act="soon" data-what="${esc(ar ? "إرسال التذاكر" : "ticket sending")}">${ic("send")}<span>${esc(ar ? "إرسال" : "Send")}</span></button>
  </div>

  <div class="sec-h"><span class="code">CT</span><h2>${esc(ar ? "بيانات التواصل" : "Contact")}</h2><span class="line"></span></div>
  <div class="card">
    ${[[DATA.academy.support, ar ? "خط الدعم" : "Support line", "phone"], [DATA.academy.email, ar ? "البريد" : "Email", "mail"], [DATA.academy.hours, ar ? "مواعيد العمل" : "Hours", "clock"], [DATA.academy.address, ar ? "العنوان" : "Address", "map"]].map(([v, k, i]) => `
      <div class="lrow" style="padding-inline:12px"><span class="ico">${ic(i)}</span>
        <div class="grow"><div class="t">${esc(k)}</div><div class="s">${esc(v)}</div></div></div>`).join("")}
  </div>
  <div class="footer"><div class="f2">SUPPORT · ${esc(DATA.academy.nameEn)}</div></div>`;
};

VIEWS.admin = function () {
  const ar = isAr();
  const a = DATA.admin;
  const max = Math.max.apply(null, a.months.map(m => m[1]));
  return `
  <div class="row between" style="margin-bottom:12px">
    <div><div class="spec">SEC.10 · ADMIN</div><div style="font-weight:800;font-size:15px;margin-top:2px">${esc(ar ? "لوحة خفيفة" : "Light dashboard")}</div></div>
    <button class="btn xs ghost" data-act="soon" data-what="${esc(ar ? "تصدير التقارير" : "report export")}">${ic("download")}</button>
  </div>
  <div class="grid2">
    ${a.kpis.map(k => `
      <div class="card pad-sm kpi">
        <div class="kpi-l">${esc(k.ar)}</div>
        <div class="kpi-v"><b class="mono">${k.val}</b>${k.unit ? `<span class="mono">${k.unit}</span>` : ""}</div>
        <div class="kpi-d ${k.dir} mono">${k.delta}</div>
      </div>`).join("")}
  </div>

  <div class="sec-h"><span class="code">CH</span><h2>${esc(ar ? "الإيراد الشهري" : "Monthly revenue")}</h2><span class="line"></span><span class="spec">x1000 EGP</span></div>
  <div class="card pad">
    <div class="bars">
      ${a.months.map(([m, v]) => `
        <div class="bar">
          <div class="bar-v mono">${v}</div>
          <div class="bar-b" style="height:${Math.round((v / max) * 100)}%"></div>
          <div class="bar-l">${esc(m)}</div>
        </div>`).join("")}
    </div>
    <div class="row between" style="margin-top:10px"><span class="spec">TOTAL · 2,128K</span><span class="tag ok">+12.8%</span></div>
  </div>

  <div class="sec-h"><span class="code">ST</span><h2>${esc(ar ? "طلاب" : "Students")}</h2><span class="line"></span><a class="more" href="#/courses" data-nav>${esc(ar ? "بحث" : "Search")}</a></div>
  <div class="card">
    ${a.students.map(s => `
      <div class="lrow" style="padding-inline:12px">
        <span class="ico">${ic("user")}</span>
        <div class="grow">
          <div class="t">${esc(s.ar)}</div>
          <div class="s"><span class="mono">${s.code}</span> · <b class="mono">${s.courses}</b> ${esc(ar ? "كورسات" : "courses")}</div>
        </div>
        <div style="text-align:end">
          <div class="mono" style="font-size:11px;font-weight:700">${s.pct}%</div>
          <div class="prog" style="width:52px;margin-top:3px"><i style="width:${s.pct}%"></i></div>
        </div>
      </div>`).join("")}
  </div>
  <div class="notice" style="margin-top:12px">${ic("info")}<span>${esc(ar ? "اللوحة دي عرض تصميم ببيانات وهمية — مش متوصلة بأي باك إند." : "Design demo with mock data — not connected to any backend.")}</span></div>`;
};
