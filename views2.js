/* ============================================================
   Views 2 — lesson · quiz · teachers · teacher · packages · store
   ============================================================ */

VIEWS.lesson = function (r) {
  const c = course(r.params[0]) || DATA.courses[0];
  const ar = isAr();
  const all = flatLessons(c);
  const lid = r.params[1] || (S.progress[c.id] && S.progress[c.id].lesson) || all[0].id;
  const lsn = all.find(l => l.id === lid) || all[0];
  const idx = all.indexOf(lsn);
  const next = all[idx + 1];
  const tab = S.lessonTab || "next";
  const tabs = [
    ["next", ar ? "التالي" : "Next"],
    ["files", t("attachments")],
    ["quiz", t("quiz")],
    ["notes", t("notes")],
    ["rate", t("rate")],
    ["help", t("support")]
  ];
  let panel = "";
  if (tab === "next") {
    panel = next
      ? `<div class="card pad">
          <div class="spec">NEXT LESSON</div>
          <div class="nx-t">${esc(next.ar)}</div>
          <div class="row between" style="margin-top:10px">
            <button class="btn sm" data-act="openLesson" data-c="${c.id}" data-l="${next.id}">${ic("play")}<span>${esc(t("next"))}</span></button>
            <span class="mono muted" style="font-size:11px">${next.dur}</span>
          </div>
        </div>`
      : `<div class="card pad"><div class="spec">NEXT LESSON</div>
          <div class="nx-t">${esc(ar ? "مفيش دروس تانية في الكورس ده لحد الآن" : "No more lessons in this course yet")}</div>
          <button class="btn ghost sm" style="margin-top:10px" data-act="soon" data-what="${esc(ar ? "إشعار الدروس الجديدة" : "new lesson alerts")}">${ic("bell")}<span>${esc(ar ? "بلّغني بالجديد" : "Notify me")}</span></button></div>`;
  } else if (tab === "files") {
    panel = `<div class="card pad">
      <div class="spec">ATTACHMENTS · 3</div>
      ${[["ملخص الدرس — PDF", "1.2 MB", "PDF"], ["مسائل محلولة — PDF", "820 KB", "PDF"], ["ورقة عمل — DOCX", "340 KB", "DOCX"]].map(([n, s, k]) => `
        <div class="lrow">
          <span class="ico">${ic("note")}</span>
          <div class="grow"><div class="t">${esc(n)}</div><div class="s mono">${s} · ${k}</div></div>
          <button class="btn xs ghost" data-act="soon" data-what="${esc(ar ? "تحميل الملفات" : "file downloads")}">${ic("download")}</button>
        </div>`).join("")}
    </div>`;
  } else if (tab === "quiz") {
    panel = `<div class="card pad">
      <div class="row between"><span class="spec">QUIZ · ${DATA.quiz.qs.length} Q</span><span class="mono" style="font-size:10px;color:var(--muted)">10 MIN</span></div>
      <div class="nx-t" style="margin-top:6px">${esc(DATA.quiz.title)}</div>
      <div class="muted" style="font-size:11.5px;margin-top:4px">${esc(ar ? "أسئلة على الفصل الأول — تقدر تعيده أكتر من مرة." : "Chapter 1 questions — you can retake it.")}</div>
      <a class="btn" style="margin-top:12px" href="#/quiz/${c.id}" data-nav>${ic("check")}<span>${esc(ar ? "ابدأ الكويز" : "Start quiz")}</span></a>
    </div>`;
  } else if (tab === "notes") {
    panel = `<div class="card pad">
      <div class="row between"><span class="spec">MY NOTES</span><span class="mono" style="font-size:9px;color:var(--muted)">${esc(ar ? "بتتحفظ تلقائي" : "autosaved")}</span></div>
      <textarea class="inp" id="f-note" rows="5" style="margin-top:8px" placeholder="${esc(ar ? "اكتب ملاحظتك هنا…" : "Write your note…")}">${esc((S.notes[c.id] || {})[lsn.id] || "")}</textarea>
      <button class="btn ghost" style="margin-top:10px" data-act="saveNote" data-c="${c.id}" data-l="${lsn.id}">${ic("check")}<span>${esc(ar ? "حفظ الملاحظة" : "Save note")}</span></button>
    </div>`;
  } else if (tab === "rate") {
    const my = (S.ratings[c.id] || 0);
    panel = `<div class="card pad">
      <div class="spec">RATE THIS LESSON</div>
      <div class="row" style="gap:8px;margin-top:10px;justify-content:center">
        ${[1,2,3,4,5].map(n => `<button class="starbtn ${n <= my ? "on" : ""}" data-act="rate" data-id="${c.id}" data-n="${n}">${ic("star")}</button>`).join("")}
      </div>
      <div class="center muted" style="font-size:11px;margin-top:8px">${my ? esc(ar ? "شكرًا — تقييمك " + my + "/5" : "Thanks — " + my + "/5") : esc(ar ? "اضغط على النجمة للتقييم" : "Tap a star to rate")}</div>
    </div>`;
  } else {
    panel = `<div class="card pad">
      <div class="spec">SUPPORT</div>
      <div class="nx-t" style="margin-top:6px">${esc(ar ? "في مشكلة في الدرس؟" : "Something wrong with the lesson?")}</div>
      <textarea class="inp" rows="3" style="margin-top:8px" placeholder="${esc(ar ? "اكتب المشكلة…" : "Describe the issue…")}"></textarea>
      <div class="row" style="margin-top:10px;gap:8px">
        <button class="btn sm" data-act="soon" data-what="${esc(ar ? "إرسال تذاكر الدعم" : "support tickets")}">${ic("send")}<span>${esc(ar ? "إرسال" : "Send")}</span></button>
        <a class="btn sm ghost" href="#/support" data-nav>${ic("headset")}<span>${esc(t("support"))}</span></a>
      </div>
    </div>`;
  }
  return `
  <div class="player">
    <div class="pl-grid"></div>
    <button class="pl-play" data-act="soon" data-what="${esc(ar ? "تشغيل الفيديو" : "video playback")}">${ic("play")}</button>
    <div class="pl-top"><span class="mono">${c.code}</span><span class="mono">${esc(lsn.dur)}</span></div>
    <div class="pl-bar"><i style="width:34%"></i></div>
    <div class="pl-bot"><span class="mono">${pad2(idx + 1)}/${pad2(all.length)}</span><span class="mono">HD</span></div>
  </div>
  <div class="ls-h">
    <div class="spec">SEC.03 · LESSON ${pad2(idx + 1)}</div>
    <h1 class="ls-t">${esc(lsn.ar)}</h1>
    <div class="ls-sub">${esc(L(c.title, c.titleEn))} · ${esc(ar ? "الفصل: " : "Chapter: ")}${esc((c.chapters.find(ch => ch.lessons.indexOf(lsn) > -1) || {}).ar || "")}</div>
  </div>
  <div class="ltabs">${tabs.map(([k, lbl]) => `<button class="ltab ${tab === k ? "on" : ""}" data-act="ltab" data-id="${k}">${esc(lbl)}</button>`).join("")}</div>
  ${panel}
  <div class="row" style="gap:8px;margin-top:12px">
    <button class="btn ghost sm" ${idx === 0 ? "disabled" : ""} data-act="openLesson" data-c="${c.id}" data-l="${idx > 0 ? all[idx - 1].id : all[0].id}" style="flex:1">${esc(ar ? "السابق" : "Previous")}</button>
    <button class="btn sm" style="flex:1" data-act="completeLesson" data-c="${c.id}" data-l="${lsn.id}">${ic("check")}<span>${esc(ar ? "تم إتمام الدرس" : "Mark complete")}</span></button>
  </div>`;
};

/* ---------------- quiz ---------------- */
VIEWS.quiz = function (r) {
  const c = course(r.params[0]) || DATA.courses[0];
  const ar = isAr();
  const q = DATA.quiz;
  const st = S.quiz || { i: 0, answers: [], done: false };
  if (!st.done) {
    const item = q.qs[st.i] || q.qs[0];
    return `
    <div class="quiz-head">
      <div class="row between"><span class="spec">Q ${pad2(st.i + 1)} / ${pad2(q.qs.length)}</span><span class="mono" style="font-size:10px;color:var(--muted)">${c.code}</span></div>
      <div class="prog" style="margin-top:8px"><i style="width:${(st.i / q.qs.length) * 100}%"></i></div>
    </div>
    <div class="card pad tick" style="margin-top:12px">
      <div class="q-t">${esc(item.q)}</div>
      <div class="opts">
        ${item.opts.map((o, oi) => `
          <button class="opt ${st.answers[st.i] === oi ? "on" : ""}" data-act="answer" data-n="${oi}">
            <span class="opt-k mono">${"ABCD"[oi]}</span><span class="opt-t">${esc(o)}</span>
          </button>`).join("")}
      </div>
      <button class="btn" style="margin-top:14px" ${st.answers[st.i] == null ? "disabled" : ""} data-act="qnext">
        ${ic("arrowStart")}<span>${esc(st.i === q.qs.length - 1 ? (ar ? "سلّم وأشوف النتيجة" : "Submit") : (ar ? "السؤال التالي" : "Next question"))}</span>
      </button>
    </div>
    <div class="notice" style="margin-top:12px">${ic("info")}<span>${esc(ar ? "الكويز ده تجريبي — النتيجة بتتحفظ في المتصفح بس." : "Demo quiz — result is stored in your browser only.")}</span></div>`;
  }
  const score = st.answers.reduce((a, x, i) => a + (x === q.qs[i].ok ? 1 : 0), 0);
  const pct = Math.round((score / q.qs.length) * 100);
  const pass = pct >= 60;
  return `
  <div class="card pad result">
    <div class="res-ring" style="--p:${pct}">
      <div class="res-in"><b class="mono">${pct}%</b><span class="mono">${score}/${q.qs.length}</span></div>
    </div>
    <div class="res-t">${esc(pass ? (ar ? "نجحت — كمل" : "Passed") : (ar ? "محتاج مراجعة" : "Needs review"))}</div>
    <div class="res-s">${esc(ar ? "الكويز اتحفظ في سجلك التجريبي." : "Saved to your demo record.")}</div>
    <div class="row" style="gap:8px;margin-top:14px">
      <button class="btn ghost sm" style="flex:1" data-act="qretry">${esc(t("retry"))}</button>
      <a class="btn sm" style="flex:1" href="#/lesson/${c.id}/${flatLessons(c)[0].id}" data-nav>${esc(ar ? "ارجع للدرس" : "Back to lesson")}</a>
    </div>
  </div>
  <div class="sec-h"><span class="code">RV</span><h2>${esc(t("review"))}</h2><span class="line"></span></div>
  <div class="stack">
    ${q.qs.map((item, i) => {
      const mine = st.answers[i];
      const ok = mine === item.ok;
      return `<div class="card pad-sm rev ${ok ? "ok" : "bad"}">
        <div class="row between"><span class="spec">Q${pad2(i + 1)}</span><span class="tag ${ok ? "ok" : "warn"}">${ok ? (ar ? "صح" : "Correct") : (ar ? "غلط" : "Wrong")}</span></div>
        <div class="rev-q">${esc(item.q)}</div>
        <div class="rev-a"><b>${esc(ar ? "إجابتك: " : "Your answer: ")}</b>${esc(mine == null ? "—" : item.opts[mine])}</div>
        ${ok ? "" : `<div class="rev-a"><b>${esc(ar ? "الصح: " : "Correct: ")}</b>${esc(item.opts[item.ok])}</div>`}
        <div class="rev-w">${esc(item.why)}</div>
      </div>`;
    }).join("")}
  </div>`;
};

/* ---------------- teachers ---------------- */
VIEWS.teachers = function () {
  const ar = isAr();
  const view = S.teachersView || "grid";
  const subj = S.filterSubj || "all";
  const subs = ["all"].concat(DATA.teachers.map(x => x.subj).filter((v, i, a) => a.indexOf(v) === i));
  const list = DATA.teachers.filter(x => subj === "all" || x.subj === subj);
  return `
  <div class="row between" style="margin-bottom:10px">
    <span class="spec">${pad2(list.length)} LECTURERS</span>
    <div class="seg" style="width:96px">
      <button class="${view === "grid" ? "on" : ""}" data-act="tview" data-id="grid">${ic("grid")}</button>
      <button class="${view === "list" ? "on" : ""}" data-act="tview" data-id="list">${ic("list")}</button>
    </div>
  </div>
  <div class="chips">${subs.map(s => `<button class="chip ${subj === s ? "on" : ""}" data-act="subj" data-id="${esc(s)}">${esc(s === "all" ? t("all") : s)}</button>`).join("")}</div>
  <div class="${view === "grid" ? "grid2" : "stack"}" style="margin-top:12px">
    ${list.map(x => view === "grid" ? `
      <a class="tcard flat" href="#/teacher/${x.id}" data-nav>
        <div class="fig tcard-fig">${figure(x.fig, 66)}</div>
        <div class="tcard-t">${esc(L(x.ar, x.en))}</div>
        <div class="tcard-s">${esc(L(x.subj, x.subjEn))} · ${x.courses} ${esc(ar ? "كورس" : "courses")}</div>
        <div class="tcard-r">${stars(x.rating)}<b class="mono">${x.rating}</b></div>
      </a>` : `
      <a class="trow card" href="#/teacher/${x.id}" data-nav style="padding:10px 12px">
        <div class="fig" style="width:44px;height:44px">${figure(x.fig, 42)}</div>
        <div class="grow"><div class="trow-n">${esc(L(x.ar, x.en))} ${ic("verified", "vbadge")}</div>
          <div class="trow-s">${esc(L(x.subj, x.subjEn))} · ${x.students.toLocaleString("en-US")} ${esc(t("students"))}</div></div>
        <div class="trow-r">${stars(x.rating)}<b class="mono">${x.rating}</b></div>
      </a>`).join("")}
  </div>`;
};

VIEWS.teacher = function (r) {
  const x = teacher(r.params[0]) || DATA.teachers[0];
  const ar = isAr();
  const his = DATA.courses.filter(c => c.teacher === x.id);
  return `
  <div class="card pad tick tprof">
    <div class="row" style="gap:12px">
      <div class="fig tprof-fig">${figure(x.fig, 76)}</div>
      <div class="grow">
        <div class="spec">${x.code}</div>
        <div class="tprof-n">${esc(L(x.ar, x.en))} ${ic("verified", "vbadge")}</div>
        <div class="tprof-s">${esc(L(x.title, x.title))}</div>
        <div class="row" style="gap:6px;margin-top:5px">${stars(x.rating)}<b class="mono" style="font-size:11.5px">${x.rating}</b>
          <span class="tag">${esc(L(x.subj, x.subjEn))}</span></div>
      </div>
    </div>
    <div class="tprof-stats">
      <div><b class="mono">${x.courses}</b><span>${esc(ar ? "كورس" : "courses")}</span></div>
      <div><b class="mono">${x.students.toLocaleString("en-US")}</b><span>${esc(t("students"))}</span></div>
      <div><b class="mono">${x.years}</b><span>${esc(ar ? "سنة خبرة" : "years")}</span></div>
    </div>
  </div>

  <div class="sec-h"><span class="code">CR</span><h2>${esc(ar ? "كورساته" : "Courses")}</h2><span class="line"></span></div>
  <div class="stack">${his.length ? his.map(courseRow).join("") : `<div class="card pad muted">${esc(t("empty"))}</div>`}</div>

  <div class="sec-h"><span class="code">CT</span><h2>${esc(ar ? "تواصل" : "Contact")}</h2><span class="line"></span></div>
  <div class="card">
    <div class="lrow" style="padding-inline:12px"><span class="ico">${ic("send")}</span><div class="grow"><div class="t">${esc(ar ? "رسالة للمحاضر" : "Message")}</div><div class="s">${esc(ar ? "بيتم الرد خلال 24 ساعة" : "Replies within 24h")}</div></div>
      <button class="btn xs ghost" data-act="soon" data-what="${esc(ar ? "المراسلة المباشرة" : "direct messaging")}">${esc(ar ? "إرسال" : "Send")}</button></div>
    <div class="lrow" style="padding-inline:12px"><span class="ico">${ic("calendar")}</span><div class="grow"><div class="t">${esc(ar ? "حجز ساعة" : "Book a session")}</div><div class="s">${esc(ar ? "حصص فردية" : "1:1 sessions")}</div></div>
      <button class="btn xs ghost" data-act="soon" data-what="${esc(ar ? "حجز الحصص" : "session booking")}">${esc(t("soon"))}</button></div>
  </div>`;
};

/* ---------------- packages ---------------- */
VIEWS.packages = function () {
  const ar = isAr();
  return `
  <div class="pkg-hero">
    <div class="spec">SEC.06 · PACKAGES</div>
    <h1 class="hh" style="margin-top:4px">${esc(ar ? "باقات الاشتراك" : "Subscription packages")}</h1>
    <p class="muted" style="font-size:12px;margin-top:4px">${esc(ar ? "كل باقة بتفتح كورساتها كاملة لمدة الاشتراك، وفيها متابعة وامتحانات." : "Each package opens its courses for the full period, with tracking and exams.")}</p>
  </div>
  <div class="stack" style="margin-top:14px">
    ${DATA.packages.map(p => `
      <div class="card tick pkgfull">
        <div class="pkgfull-h">
          <span class="spec">${p.code}</span>
          <span class="tag">${esc(p.tag)}</span>
        </div>
        <div class="pkgfull-t">${esc(L(p.ar, p.en))}</div>
        <ul class="pkg-list">
          ${p.items.map(i => `<li>${ic("check")}<span>${esc(i)}</span></li>`).join("")}
        </ul>
        <div class="pkgfull-f">
          <div>
            ${money(p.price)}
            ${p.old ? `<div class="mono muted" style="font-size:10px;text-decoration:line-through">${moneyTxt(p.old)}</div>` : ""}
          </div>
          <button class="btn sm" data-act="pkgJoin" data-id="${p.id}">${esc(S.pkg === p.id ? (ar ? "مشترك" : "Active") : (ar ? "اشترك" : "Join"))}</button>
        </div>
        <div class="pkgfull-m"><b class="mono">${p.courses}</b> ${esc(ar ? "كورس" : "courses")} · <b class="mono">${p.months}</b> ${esc(ar ? "شهر" : "months")}</div>
      </div>`).join("")}
  </div>
  <div class="notice" style="margin-top:14px">${ic("shield")}<span>${esc(ar ? "الدفع بيتم من المحفظة أو فودافون كاش / إنستاباي — النسخة التجريبية مش بتسحب فلوس." : "Payment via wallet or mobile cash — the demo never charges.")}</span></div>
  <div class="footer"><div class="f2">PKG · ${esc(DATA.academy.nameEn)}</div></div>`;
};

/* ---------------- store ---------------- */
VIEWS.store = function () {
  const ar = isAr();
  const n = (S.cart || []).reduce((a, i) => a + i.qty, 0);
  const cats = ["all", "كتب", "مذكرات", "أدوات", "ملابس"];
  const list = DATA.products.filter(p => !S.storeCat || S.storeCat === "all" || p.cat === S.storeCat);
  return `
  <div class="row between" style="margin-bottom:10px">
    <div><div class="spec">SEC.07 · STORE</div><div style="font-weight:800;font-size:15px;margin-top:2px">${esc(ar ? "متجر الأكاديمية" : "Academy store")}</div></div>
    <button class="icon-btn" data-act="openCart" style="position:relative">${ic("bag")}
      ${n ? `<span class="cartdot mono">${n}</span>` : ""}</button>
  </div>
  <div class="chips">${cats.map(c => `<button class="chip ${(S.storeCat || "all") === c ? "on" : ""}" data-act="storeCat" data-id="${esc(c)}">${esc(c === "all" ? t("all") : c)}</button>`).join("")}</div>
  <div class="grid2" style="margin-top:12px">
    ${list.map(p => `
      <div class="card prod">
        <div class="prod-c"><span class="prod-code mono">${p.code}</span>${ic(GLYPH[p.glyph] || "book")}</div>
        <div class="prod-t">${esc(L(p.ar, p.en))}</div>
        <div class="row between" style="margin-top:6px">
          ${money(p.price)}
          <button class="btn xs" data-act="addCart" data-id="${p.id}">${ic("plus")}</button>
        </div>
      </div>`).join("")}
  </div>
  <div class="notice" style="margin-top:14px">${ic("info")}<span>${esc(ar ? "الاستلام من الأكاديمية أو توصيل — التوصيل بيتحسب في صفحة الدفع." : "Pickup at the academy or delivery, calculated at checkout.")}</span></div>`;
};
