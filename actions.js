/* ============================================================
   Actions — كل التفاعلات (event delegation)
   ============================================================ */

document.addEventListener("click", function (e) {
  const nav = e.target.closest("[data-nav]");
  const el = e.target.closest("[data-act]");
  if (el) {
    const act = el.getAttribute("data-act");
    const id = el.getAttribute("data-id");
    const n = el.getAttribute("data-n");
    const cid = el.getAttribute("data-c");
    const lid = el.getAttribute("data-l");
    const what = el.getAttribute("data-what");
    handle(act, { id, n, cid, lid, what, el });
    return;
  }
  if (nav) { /* native hash nav */ }
});

function handle(act, o) {
  const ar = isAr();
  switch (act) {
    case "back": history.length > 1 ? history.back() : go("#/home"); break;

    case "lang": S.lang = S.lang === "ar" ? "en" : "ar"; applyLook(); refresh(); break;
    case "setLang": S.lang = o.id; applyLook(); refresh(); break;
    case "theme": case "toggleTheme":
      S.theme = S.theme === "dark" ? "light" : "dark";
      applyLook(); save(); render(); break;
    case "accent": S.accent = o.id; applyLook(); save(); render(); break;
    case "toggleSw": o.el.classList.toggle("on"); break;

    case "splashGo": S.seenSplash = true; save(); go(S.auth ? "#/home" : "#/auth"); break;
    case "role": S.authRole = o.id; save(); render(); break;
    case "authMode": S.authMode = o.id; render(); break;
    case "doAuth": {
      const nm = (document.getElementById("f-name") || {}).value;
      S.auth = { name: (nm && nm.trim()) || (ar ? "أحمد محمود" : "Ahmed Mahmoud"), role: S.authRole || (S.auth && S.auth.role) || "student" };
      S.seenSplash = true; save(); go("#/home"); break;
    }
    case "quickDemo":
      S.auth = { name: ar ? "أحمد محمود" : "Ahmed Mahmoud", role: "student" };
      S.seenSplash = true; save(); go("#/home"); break;
    case "logout":
      openSheet(`<h3>${esc(ar ? "تسجيل الخروج؟" : "Sign out?")}</h3>
        <p class="muted" style="font-size:12px">${esc(ar ? "هترجع لشاشة الدخول، وبياناتك التجريبية بتفضل محفوظة." : "You'll go back to sign-in; demo data stays saved.")}</p>
        <div class="row" style="gap:8px;margin-top:14px">
          <button class="btn ghost sm" style="flex:1" data-act="closeSheet">${esc(ar ? "إلغاء" : "Cancel")}</button>
          <button class="btn sm" style="flex:1" data-act="logoutYes">${esc(t("logout"))}</button>
        </div>`);
      break;
    case "logoutYes":
      S.auth = null; S.seenSplash = true; save(); closeSheet(); go("#/auth"); break;

    case "cat": S.filterCat = o.id; save(); render(); break;
    case "subj": S.filterSubj = o.id; save(); render(); break;
    case "tview": S.teachersView = o.id; save(); render(); break;
    case "storeCat": S.storeCat = o.id; save(); render(); break;
    case "openSort":
      openSheet(`<h3>${esc(t("sort"))}</h3>
        <div class="stack">
          ${[["pop", ar ? "الأكثر شعبية" : "Most popular"], ["rate", ar ? "الأعلى تقييمًا" : "Top rated"], ["low", ar ? "الأقل سعرًا" : "Lowest price"], ["high", ar ? "الأعلى سعرًا" : "Highest price"]].map(([k, l]) => `
            <button class="lrow" style="width:100%;text-align:start" data-act="sortPick" data-id="${k}">
              <span class="ico">${ic(S.sort === k ? "check" : "sort")}</span>
              <div class="grow"><div class="t">${esc(l)}</div></div>
            </button>`).join("")}
        </div>`);
      break;
    case "sortPick": S.sort = o.id; save(); closeSheet(); render(); break;

    case "subscribe": {
      const c = course(o.id);
      openSheet(`<h3>${esc(ar ? "تأكيد الاشتراك" : "Confirm subscription")}</h3>
        <div class="card pad" style="margin-bottom:12px">
          <div class="spec">${c.code}</div>
          <div style="font-weight:800;margin:4px 0 8px">${esc(L(c.title, c.titleEn))}</div>
          <dl class="kv">
            <div><dt>${esc(t("price"))}</dt><dd style="font-family:var(--sans)">${money(c.price)}</dd></div>
            <div><dt>${esc(t("lessons"))}</dt><dd>${c.lessons}</dd></div>
            <div><dt>${esc(ar ? "المدة" : "Access")}</dt><dd class="ar">${esc(ar ? "12 شهر" : "12 months")}</dd></div>
          </dl>
        </div>
        <button class="btn" data-act="subscribeYes" data-id="${c.id}">${ic("check")}<span>${esc(ar ? "اشترك دلوقتي (تجريبي)" : "Subscribe now (demo)")}</span></button>
        <button class="btn ghost" style="margin-top:8px" data-act="closeSheet">${esc(ar ? "بعدين" : "Later")}</button>`);
      break;
    }
    case "subscribeYes": {
      const c = course(o.id);
      if (S.enrolled.indexOf(c.id) < 0) S.enrolled.push(c.id);
      S.progress[c.id] = S.progress[c.id] || { lesson: flatLessons(c)[0].id, pct: 4 };
      save(); closeSheet();
      toast(ar ? "تم الاشتراك — الكورس مفتوح (تجريبي)" : "Subscribed — course unlocked (demo)");
      render(); break;
    }
    case "lockedLesson": {
      const c = course(o.cid);
      openSheet(`<h3>${esc(ar ? "الدرس ده مقفول" : "This lesson is locked")}</h3>
        <p class="muted" style="font-size:12px">${esc(ar ? "اشترك في الكورس عشان تفتح كل الدروس والمرفقات." : "Subscribe to unlock all lessons and files.")}</p>
        <div class="row between" style="margin:12px 0">
          <span class="spec">${c.code}</span>${money(c.price)}
        </div>
        <button class="btn" data-act="subscribe" data-id="${c.id}">${esc(t("subscribe"))}</button>
        <button class="btn ghost" style="margin-top:8px" data-act="closeSheet">${esc(ar ? "إلغاء" : "Cancel")}</button>`);
      break;
    }
    case "openLesson": go("#/lesson/" + o.cid + "/" + o.lid); break;
    case "completeLesson": {
      const c = course(o.cid);
      const all = flatLessons(c);
      const i = all.findIndex(l => l.id === o.lid);
      S.completed[c.id] = S.completed[c.id] || [];
      if (S.completed[c.id].indexOf(o.lid) < 0) S.completed[c.id].push(o.lid);
      const pct = Math.min(100, Math.round(((i + 1) / all.length) * 100));
      S.progress[c.id] = { lesson: (all[i + 1] || all[i]).id, pct: pct };
      S.wallet += 5;
      save();
      toast(ar ? "تم — اتضاف 5 نقاط لمحفظتك" : "Done — 5 points added");
      render(); break;
    }
    case "ltab": S.lessonTab = o.id; save(); render(); break;
    case "saveNote": {
      const ta = document.getElementById("f-note");
      S.notes[o.cid] = S.notes[o.cid] || {};
      S.notes[o.cid][o.lid] = ta ? ta.value : "";
      save(); toast(ar ? "اتحفظت الملاحظة" : "Note saved"); break;
    }
    case "rate":
      S.ratings[o.id] = Number(o.n); save(); render();
      toast(ar ? "شكرًا على التقييم" : "Thanks for rating"); break;

    case "answer": {
      S.quiz = S.quiz || { i: 0, answers: [], done: false };
      S.quiz.answers[S.quiz.i] = Number(o.n);
      save(); render(); break;
    }
    case "qnext": {
      const q = DATA.quiz;
      S.quiz.i = Math.min(q.qs.length - 1, (S.quiz.i || 0) + 1);
      if (S.quiz.i === q.qs.length - 1 && S.quiz.answers[S.quiz.i] != null) S.quiz.done = true;
      save(); render(); break;
    }
    case "qretry": S.quiz = { i: 0, answers: [], done: false }; save(); render(); break;

    case "pkgJoin":
      S.pkg = o.id;
      save(); render();
      toast(ar ? "الباقة اتفعلت (تجريبي)" : "Package activated (demo)"); break;

    case "addCart": {
      S.cart = S.cart || [];
      const it = S.cart.find(x => x.id === o.id);
      if (it) it.qty++; else S.cart.push({ id: o.id, qty: 1 });
      save();
      toast(ar ? "اتضاف للسلة" : "Added to cart");
      render(); break;
    }
    case "openCart": {
      const items = S.cart || [];
      const total = items.reduce((a, i) => a + product(i.id).price * i.qty, 0);
      openSheet(`<h3>${esc(t("cart"))} · ${items.length}</h3>
        ${items.length ? items.map(i => {
          const p = product(i.id);
          return `<div class="lrow">
            <span class="ico">${ic(GLYPH[p.glyph] || "book")}</span>
            <div class="grow"><div class="t">${esc(L(p.ar, p.en))}</div><div class="s mono">${moneyTxt(p.price)} × ${i.qty}</div></div>
            <div class="row" style="gap:4px">
              <button class="btn xs ghost" data-act="cartQty" data-id="${p.id}" data-n="-1">−</button>
              <button class="btn xs ghost" data-act="cartQty" data-id="${p.id}" data-n="1">+</button>
            </div>
          </div>`;
        }).join("") + `<div class="row between" style="margin:14px 0 4px"><span class="spec">TOTAL</span><span style="font-weight:800">${moneyTxt(total)}</span></div>
        <button class="btn" style="margin-top:8px" data-act="soon" data-what="${esc(ar ? "الدفع" : "checkout")}">${esc(t("checkout"))}</button>`
        : `<div class="muted" style="font-size:12px">${esc(ar ? "السلة فاضية." : "Cart is empty.")}</div>`}
        <button class="btn ghost" style="margin-top:8px" data-act="closeSheet">${esc(ar ? "إغلاق" : "Close")}</button>`);
      break;
    }
    case "cartQty": {
      const it = (S.cart || []).find(x => x.id === o.id);
      if (!it) break;
      it.qty += Number(o.n);
      if (it.qty <= 0) S.cart = S.cart.filter(x => x.id !== o.id);
      save(); closeSheet(); render();
      setTimeout(() => handle("openCart", {}), 30);
      break;
    }

    case "unsave": S.saved = S.saved.filter(x => x !== o.id); save(); render(); break;
    case "readAll": S.notifRead = DATA.notifs.map(n => n.id); save(); render(); break;
    case "closeSheet": closeSheet(); break;
    case "soon": soon(o.what); break;
    default: break;
  }
}

/* live search */
document.addEventListener("input", function (e) {
  if (e.target && e.target.id === "f-q") {
    const v = e.target.value;
    clearTimeout(window.__qT);
    window.__qT = setTimeout(() => {
      S.q = v; save(); render();
      const inp = document.getElementById("f-q");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    }, 220);
  }
});

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeSheet();
});

boot();
