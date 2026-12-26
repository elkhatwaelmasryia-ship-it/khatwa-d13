/* ============================================================
   Views 1 — splash · auth · home · courses · course
   ============================================================ */

VIEWS.splash = function () {
  return `<div class="splash" data-act="splashGo">
    <div class="sp-grid"></div>
    <div class="sp-in">
      <div class="sp-code"><span>INIT.01</span><span>${isAr() ? "تحميل المخطط" : "LOADING SCHEMATIC"}</span></div>
      <div class="sp-plate"><img src="logo.png" alt="${esc(DATA.academy.name)}"></div>
      <div class="sp-tag">${esc(isAr() ? DATA.academy.tagline : "Every step builds your future")}</div>
      <div class="sp-line"><i></i></div>
      <div class="sp-dim"><span></span><b>390 × 844</b><span></span></div>
    </div>
    <div class="sp-foot">
      <div class="tblock sp-title">
        <div class="tb-row">
          <div class="tb-cell"><span>PROJECT</span><b>AL-KHOTWA ACADEMY</b></div>
          <div class="tb-cell"><span>SHEET</span><b>D13 / 01</b></div>
        </div>
        <div class="tb-row">
          <div class="tb-cell"><span>SCALE</span><b>1:1</b></div>
          <div class="tb-cell"><span>DATE</span><b>26.12.2026</b></div>
        </div>
      </div>
    </div>
  </div>`;
};

VIEWS.auth = function () {
  const role = S.authRole || (S.auth && S.auth.role) || "student";
  const mode = S.authMode || "login";
  const ar = isAr();
  return `<div class="auth">
    <div class="auth-top">
      <div class="auth-plate"><img src="logo.png" alt=""></div>
      <div class="auth-code">AUTH.02 · ${esc(ar ? "تسجيل / دخول" : "AUTH / SIGN IN")}</div>
      <h1 class="auth-h">${esc(ar ? "أهلاً بيك في الخطوة" : "Welcome to Al-Khotwa")}</h1>
      <p class="auth-p">${esc(ar ? "اختار دورك وابدأ من حيث ما وقفت." : "Pick your role and pick up where you left off.")}</p>
    </div>

    <div class="dim"><i>${esc(ar ? "الدور" : "ROLE")}</i></div>
    <div class="roles">
      ${DATA.roles.map(r => `
        <button class="role ${r.id === role ? "on" : ""}" data-act="role" data-id="${r.id}">
          <span class="role-ico">${ic(r.icon)}</span>
          <span class="role-t">${esc(ar ? r.ar : r.en)}</span>
          <span class="role-c">${r.code}</span>
        </button>`).join("")}
    </div>

    <div class="dim"><i>${esc(ar ? "الدخول" : "ACCESS")}</i></div>
    <div class="seg" style="margin-bottom:4px">
      <button class="${mode === "login" ? "on" : ""}" data-act="authMode" data-id="login">${esc(t("login"))}</button>
      <button class="${mode === "signup" ? "on" : ""}" data-act="authMode" data-id="signup">${esc(t("signup"))}</button>
    </div>

    <div class="card pad">
      ${mode === "signup" ? `<label class="field"><span class="lab">${esc(ar ? "الاسم" : "Name")}<i>NAME</i></span>
        <input class="inp" id="f-name" value="أحمد محمود" autocomplete="name"></label>` : ""}
      <label class="field"><span class="lab">${esc(ar ? "رقم الموبايل" : "Mobile")}<i>TEL</i></span>
        <input class="inp" id="f-phone" inputmode="tel" value="0100 123 4567"></label>
      <label class="field"><span class="lab">${esc(ar ? "كلمة المرور" : "Password")}<i>PASS</i></span>
        <input class="inp" id="f-pass" type="password" value="••••••••"></label>
      <button class="btn" data-act="doAuth" style="margin-top:14px">
        ${ic("check")}<span>${esc(mode === "signup" ? (ar ? "أنشئ الحساب" : "Create account") : (ar ? "دخول" : "Sign in"))}</span>
      </button>
      <div class="notice" style="margin-top:12px">${ic("info")}<span>${esc(t("demo"))}</span></div>
    </div>

    <div class="auth-alt">
      <button class="btn-ghostline" data-act="quickDemo">${esc(ar ? "دخول سريع كطالب (بدون بيانات)" : "Quick demo sign-in")}</button>
    </div>
    <div class="footer"><div class="f2">${esc(DATA.academy.nameEn)} · ${esc(DATA.academy.address)}</div></div>
  </div>`;
};

/* ---------------- course card ---------------- */
function coverHTML(c, opts) {
  opts = opts || {};
  const lk = opts.lock;
  return `<div class="cover">
    <div class="glyph">${ic(GLYPH[c.glyph] || "atom")}</div>
    <span class="cnum">${c.code}</span>
    ${lk ? `<span class="lock">${ic("lock")}${esc(t("locked"))}</span>` : ""}
    <span class="ccode">${esc(c.cat)}</span>
  </div>`;
}

function courseCard(c) {
  const en = enrolled(c.id);
  const pr = S.progress[c.id];
  return `<a class="ccard" href="#/course/${c.id}" data-nav>
    ${coverHTML(c, { lock: !en && !isFree(c) })}
    <div class="ccard-b">
      <div class="ccard-t">${esc(L(c.title, c.titleEn))}</div>
      <div class="ccard-m">
        <span><b class="mono">${c.lessons}</b> ${esc(t("lessons"))}</span>
        <span class="dot off"></span>
        <span><b class="mono">${c.hours}</b> ${esc(t("hours"))}</span>
      </div>
      <div class="ccard-f">
        ${en ? `<span class="tag ok">${esc(t("subscribed"))}</span>` : money(c.price)}
        <span class="rate">${stars(c.rating)}<b class="mono">${c.rating}</b></span>
      </div>
      ${pr ? `<div class="prog" style="margin-top:9px"><i style="width:${pr.pct}%"></i></div>` : ""}
    </div>
  </a>`;
}

function courseRow(c) {
  const en = enrolled(c.id);
  return `<a class="crow" href="#/course/${c.id}" data-nav>
    <div class="crow-c mini">${coverHTML(c, { lock: !en && !isFree(c) })}</div>
    <div class="grow">
      <div class="crow-code"><span class="mono">${c.code}</span> · ${esc(c.cat)}</div>
      <div class="crow-t">${esc(L(c.title, c.titleEn))}</div>
      <div class="crow-m"><b class="mono">${c.lessons}</b> ${esc(t("lessons"))} · <b class="mono">${c.hours}</b> ${esc(t("hours"))} · ${stars(c.rating)}<b class="mono" style="font-size:11px">${c.rating}</b></div>
      <div class="crow-f">${en ? `<span class="tag ok">${esc(t("subscribed"))}</span>` : money(c.price)}</div>
    </div>
  </a>`;
}

/* ---------------- home ---------------- */
VIEWS.home = function () {
  const ar = isAr();
  const name = (S.auth && S.auth.name) || (ar ? "أحمد" : "Ahmed");
  const first = course("c1");
  const pr = S.progress.c1 || { lesson: "l1", pct: 0 };
  const lsn = flatLessons(first).find(l => l.id === pr.lesson) || flatLessons(first)[0];
  const list = DATA.courses.slice(0, 4);
  return `
  <div class="home-hero">
    <div class="row between">
      <div>
        <div class="spec">DASHBOARD · 26.12</div>
        <h1 class="hh">${esc(ar ? "مساء الخير، " : "Good evening, ")}${esc(name)}</h1>
      </div>
      <a class="icon-btn" href="#/notifications" data-nav>${ic("bell")}</a>
    </div>
    <div class="statstrip">
      <div><b class="mono">${DATA.stats.hours}</b><span>${esc(ar ? "ساعة مشاهدة" : "hours")}</span></div>
      <div><b class="mono">${DATA.stats.lessons}</b><span>${esc(ar ? "درس مكتمل" : "lessons")}</span></div>
      <div><b class="mono">${DATA.stats.streak}</b><span>${esc(ar ? "يوم متواصل" : "day streak")}</span></div>
    </div>
  </div>

  <div class="sec-h"><span class="code">01</span><h2>${esc(t("continue"))}</h2><span class="line"></span></div>
  <div class="card tick cont">
    <div class="cont-top">
      <div class="cont-c mini">${coverHTML(first, {})}</div>
      <div class="grow">
        <div class="crow-code"><span class="mono">${first.code}</span></div>
        <div class="cont-t">${esc(L(first.title, first.titleEn))}</div>
        <div class="cont-l">${ic("play")}<span>${esc(lsn.ar)}</span></div>
      </div>
    </div>
    <div class="cont-prog">
      <div class="row between" style="margin-bottom:5px">
        <span class="spec">PROGRESS</span><span class="mono" style="font-size:11px;font-weight:700">${pr.pct}%</span>
      </div>
      <div class="prog"><i style="width:${pr.pct}%"></i></div>
      <div class="ruler">${[0,10,20,30,40,50,60,70,80,90,100].map(v=>`<span class="${v%50===0?"maj":""}" style="inset-inline-start:${v}%"></span>`).join("")}</div>
      <div class="row between" style="margin-top:8px">
        <span class="mono" style="font-size:9.5px;color:var(--muted)">${lsn.dur}</span>
        <a class="btn sm" href="#/lesson/${first.id}/${lsn.id}" data-nav>${ic("play")}<span>${esc(ar ? "كمّل" : "Resume")}</span></a>
      </div>
    </div>
  </div>

  <div class="sec-h"><span class="code">02</span><h2>${esc(t("courses"))}</h2><span class="line"></span><a class="more" href="#/courses" data-nav>${esc(t("viewAll"))}</a></div>
  <div class="grid2">${list.map(courseCard).join("")}</div>

  <div class="sec-h"><span class="code">03</span><h2>${esc(t("packages"))}</h2><span class="line"></span><a class="more" href="#/packages" data-nav>${esc(t("viewAll"))}</a></div>
  <div class="hscroll">
    ${DATA.packages.map(p => `
      <a class="pkgcard" href="#/packages" data-nav>
        <div class="pkg-tag">${esc(p.tag)}</div>
        <div class="pkg-code">${p.code}</div>
        <div class="pkg-t">${esc(L(p.ar, p.en))}</div>
        <div class="pkg-m"><b class="mono">${p.courses}</b> ${esc(ar ? "كورسات" : "courses")} · <b class="mono">${p.months}</b> ${esc(ar ? "شهر" : "mo")}</div>
        <div class="pkg-f">${money(p.price)}</div>
      </a>`).join("")}
  </div>

  <div class="sec-h"><span class="code">04</span><h2>${esc(t("teachers"))}</h2><span class="line"></span><a class="more" href="#/teachers" data-nav>${esc(t("viewAll"))}</a></div>
  <div class="hscroll">
    ${DATA.teachers.slice(0, 5).map(x => `
      <a class="tcard" href="#/teacher/${x.id}" data-nav>
        <div class="fig tcard-fig">${figure(x.fig, 62)}</div>
        <div class="tcard-t">${esc(L(x.ar, x.en))}</div>
        <div class="tcard-s">${esc(L(x.subj, x.subjEn))}</div>
        <div class="tcard-r">${stars(x.rating)}<b class="mono">${x.rating}</b></div>
      </a>`).join("")}
  </div>

  <div class="sec-h"><span class="code">05</span><h2>${esc(t("store"))}</h2><span class="line"></span><a class="more" href="#/store" data-nav>${esc(t("viewAll"))}</a></div>
  <div class="hscroll">
    ${DATA.products.slice(0, 4).map(p => `
      <a class="scard" href="#/store" data-nav>
        <div class="scard-c">${ic(GLYPH[p.glyph] || "book")}</div>
        <div class="scard-t">${esc(L(p.ar, p.en))}</div>
        <div class="scard-p">${money(p.price)}</div>
      </a>`).join("")}
  </div>

  <div class="footer">
    <img src="logo.png" alt="">
    <div class="f1">${esc(DATA.academy.name)} · ${esc(DATA.academy.address)}</div>
    <div class="tblock" style="margin-top:10px">
      <div class="tb-row">
        <div class="tb-cell"><span>SHEET</span><b>D13 / HOME</b></div>
        <div class="tb-cell"><span>DRAWN</span><b>BLUEPRINT · 1:1</b></div>
      </div>
      <div class="tb-row">
        <div class="tb-cell"><span>ACADEMY</span><b>AL-KHOTWA</b></div>
        <div class="tb-cell"><span>REV</span><b>01 · 26.12</b></div>
      </div>
    </div>
  </div>`;
};

/* ---------------- courses ---------------- */
VIEWS.courses = function () {
  const ar = isAr();
  const cats = ["all", "ثانوي", "تمريض", "برمجة", "لغات", "رياضيات", "مساحة", "ضيافة"];
  const q = (S.q || "").trim();
  let list = DATA.courses.filter(c => S.filterCat === "all" || c.cat === S.filterCat);
  if (q) list = list.filter(c => (c.title + " " + c.titleEn + " " + c.code).toLowerCase().indexOf(q.toLowerCase()) > -1);
  const sorters = {
    pop: (a, b) => b.students - a.students,
    rate: (a, b) => b.rating - a.rating,
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price
  };
  list = list.slice().sort(sorters[S.sort] || sorters.pop);
  return `
  <div class="searchbar">
    <span class="sb-ico">${ic("search")}</span>
    <input class="inp" id="f-q" placeholder="${esc(t("search"))}" value="${esc(q)}">
    <button class="icon-btn" data-act="openSort">${ic("sort")}</button>
  </div>
  <div class="chips">${cats.map(c => `<button class="chip ${S.filterCat === c ? "on" : ""}" data-act="cat" data-id="${esc(c)}">${esc(c === "all" ? t("all") : c)}</button>`).join("")}</div>
  <div class="row between" style="margin:12px 2px 10px">
    <span class="spec">${pad2(list.length)} RESULTS</span>
    <span class="spec rtl">${esc(ar ? "ترتيب: " : "Sort: ")}${esc(sortLabel(S.sort))}</span>
  </div>
  <div class="stack">${list.length ? list.map(courseRow).join("") : `<div class="card pad" style="text-align:center;color:var(--muted)">${esc(t("empty"))}</div>`}</div>`;
};
function sortLabel(k) {
  const ar = isAr();
  const m = { pop: [ "الأكثر شعبية", "Most popular" ], rate: [ "الأعلى تقييمًا", "Top rated" ], low: [ "الأقل سعرًا", "Lowest price" ], high: [ "الأعلى سعرًا", "Highest price" ] };
  return (m[k] || m.pop)[ar ? 0 : 1];
}

/* ---------------- course page ---------------- */
VIEWS.course = function (r) {
  const c = course(r.params[0]) || DATA.courses[0];
  const ar = isAr();
  const en = enrolled(c.id);
  const tc = teacher(c.teacher);
  const pr = S.progress[c.id];
  return `
  <div class="cp-hero">
    ${coverHTML(c, { lock: !en && !isFree(c) })}
    <div class="cp-code"><span class="mono">${c.code}</span> · ${esc(c.cat)} · ${esc(c.level)}</div>
    <h1 class="cp-h">${esc(L(c.title, c.titleEn))}</h1>
    <p class="cp-sum">${esc(L(c.summary, c.summary))}</p>
    <div class="row between" style="margin-top:10px">
      <div class="row" style="gap:6px">${stars(c.rating)}<b class="mono" style="font-size:12px">${c.rating}</b>
        <span class="muted" style="font-size:11px">· <span class="mono">${c.reviews}</span> ${esc(ar ? "تقييم" : "reviews")}</span></div>
      <span style="font-size:10.5px;color:var(--muted)"><b class="mono">${c.students.toLocaleString("en-US")}</b> ${esc(t("students"))}</span>
    </div>
  </div>

  <a class="trow" href="#/teacher/${tc.id}" data-nav>
    <div class="fig" style="width:44px;height:44px">${figure(tc.fig, 42)}</div>
    <div class="grow">
      <div class="trow-n">${esc(L(tc.ar, tc.en))} ${ic("verified", "vbadge")}</div>
      <div class="trow-s">${esc(L(tc.title, tc.title))}</div>
    </div>
    <span class="chev">${ic("chevEnd")}</span>
  </a>

  <div class="card pad" style="margin-top:12px">
    <dl class="kv">
      <div><dt>${esc(t("price"))}</dt><dd style="font-family:var(--sans)">${en ? `<span class="tag ok">${esc(t("subscribed"))}</span>` : money(c.price)}</dd></div>
      <div><dt>${esc(t("lessons"))}</dt><dd>${c.lessons}</dd></div>
      <div><dt>${esc(t("hours"))}</dt><dd>${c.hours}</dd></div>
      <div><dt>${esc(ar ? "المستوى" : "Level")}</dt><dd class="ar">${esc(c.level)}</dd></div>
      <div><dt>${esc(ar ? "آخر تحديث" : "Updated")}</dt><dd class="ar">${esc(c.updated)}</dd></div>
    </dl>
  </div>

  ${en ? `<div class="card pad" style="margin-top:12px">
      <div class="row between" style="margin-bottom:8px"><span class="spec">PROGRESS</span><span class="mono" style="font-size:11px;font-weight:700">${pr ? pr.pct : 0}%</span></div>
      <div class="prog"><i style="width:${pr ? pr.pct : 0}%"></i></div>
      <a class="btn" style="margin-top:12px" href="#/lesson/${c.id}/${pr ? pr.lesson : "l1"}" data-nav>${ic("play")}<span>${esc(t("continue"))}</span></a>
    </div>`
    : `<button class="btn" style="margin-top:12px" data-act="subscribe" data-id="${c.id}">
        ${ic("lock")}<span>${esc(t("subscribe"))} — ${moneyTxt(c.price)}</span>
      </button>
      ${c.old ? `<div class="center muted" style="margin-top:7px;font-size:11px">${esc(ar ? "بدل " : "was ")}<span class="mono" style="text-decoration:line-through">${moneyTxt(c.old)}</span></div>` : ""}`}

  <div class="sec-h"><span class="code">CH</span><h2>${esc(ar ? "المحتوى" : "Curriculum")}</h2><span class="line"></span>
    <span class="spec">${c.chapters.length} CH · ${c.lessons} LSN</span></div>
  <div class="stack">
    ${c.chapters.map((ch, ci) => `
      <div class="card chap">
        <div class="chap-h">
          <span class="chap-n mono">CH.${pad2(ci + 1)}</span>
          <span class="chap-t">${esc(ch.ar)}</span>
          <span class="chap-c mono">${ch.lessons.length}</span>
        </div>
        ${ch.lessons.map(l => {
          const locked = !en && !l.free;
          return `<button class="les ${locked ? "locked" : ""}" data-act="${locked ? "lockedLesson" : "openLesson"}" data-c="${c.id}" data-l="${l.id}">
            <span class="les-ico">${locked ? ic("lock") : ic("play")}</span>
            <span class="les-t">${esc(l.ar)}</span>
            ${l.free && !en ? `<span class="tag">${esc(ar ? "معاينة" : "Preview")}</span>` : ""}
            <span class="les-d mono">${l.dur}</span>
          </button>`;
        }).join("")}
      </div>`).join("")}
  </div>

  <div class="card pad" style="margin-top:14px">
    <div class="row between"><span class="spec">RATING</span><span class="mono" style="font-weight:700">${c.rating}/5</span></div>
    <div class="row" style="gap:10px;margin-top:8px">
      <div class="rating-big mono">${c.rating}</div>
      <div class="grow">
        ${stars(c.rating)}
        <div class="muted" style="font-size:11px;margin-top:2px">${c.reviews} ${esc(ar ? "تقييم من الطلاب" : "student ratings")}</div>
      </div>
    </div>
    <div class="rbars">${[ [5, 78], [4, 15], [3, 5], [2, 1], [1, 1] ].map(([s, p]) => `
      <div class="rbar"><span class="mono">${s}</span><i><b style="width:${p}%"></b></i><span class="mono">${p}%</span></div>`).join("")}</div>
  </div>

  <div class="sec-h"><span class="code">RT</span><h2>${esc(ar ? "تقييمات الطلاب" : "Student reviews")}</h2><span class="line"></span></div>
  <div class="stack">
    ${[["ملك سامي", "STD-1088", 5, "شرح واضح جدًا وبيحل مسائل كتير، الدرس بيخلص وأنا فاهم."],
       ["يوسف عادل", "STD-1103", 4, "المراجعة النهائية أحسن حاجة في الكورس. محتاج بس ملفات PDF أكتر."]].map(([n, id, s, txt]) => `
      <div class="card pad-sm">
        <div class="row between"><span style="font-weight:700;font-size:12px">${esc(n)}</span><span class="mono" style="font-size:9px;color:var(--muted)">${id}</span></div>
        <div class="row" style="gap:4px;margin:4px 0 5px">${stars(s)}</div>
        <div style="font-size:11.5px;color:var(--ink-2)">${esc(txt)}</div>
      </div>`).join("")}
  </div>

  ${en ? "" : `<button class="btn dark" style="margin-top:14px" data-act="subscribe" data-id="${c.id}">${ic("lock")}<span>${esc(t("subscribe"))} — ${moneyTxt(c.price)}</span></button>`}
  <div class="footer"><div class="f2">${c.code} · ${esc(DATA.academy.nameEn)}</div></div>`;
};
