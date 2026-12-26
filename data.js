/* ============================================================
   الخطوة أكاديمي — بلوبرنت هندسي · بيانات تجريبية
   كل الأسماء والأرقام وهمية للعرض فقط. لا باك إند ولا دفع حقيقي.
   ============================================================ */
window.DATA = (function () {

  const academy = {
    name: "الخطوة أكاديمي",
    nameEn: "AL-KHOTWA ACADEMY",
    tagline: "كل خطوة بتبني مستقبلك",
    line: "منصة تعليمية",
    phone: "0100 123 4567",
    support: "0100 765 4321",
    email: "support@alkhotwa-academy.com",
    address: "الجيزة — الدقي، شارع التحرير",
    hours: "السبت — الخميس · 9ص — 7م"
  };

  const roles = [
    { id: "student", ar: "طالب", en: "Student", code: "STD-01", note: "كورسات، كويزات، خطوات", icon: "cap" },
    { id: "parent", ar: "ولي أمر", en: "Parent", code: "PRN-02", note: "متابعة الحضور والدرجات", icon: "users" },
    { id: "teacher", ar: "محاضر", en: "Lecturer", code: "LCT-03", note: "محاضرات، طلاب، أرباح", icon: "board" }
  ];

  const teachers = [
    { id: "t1", ar: "د. منى السيد", en: "Dr. Mona El-Sayed", code: "TCH-01", subj: "تمريض", subjEn: "Nursing",
      title: "استشاري تمريض باطني — دكتوراه تمريض", courses: 5, students: 2140, rating: 4.9, years: 14, fig: 0 },
    { id: "t2", ar: "أ. كريم عبد الله", en: "Karim Abdallah", code: "TCH-02", subj: "فيزياء", subjEn: "Physics",
      title: "مدرس فيزياء — الصف الثالث الثانوي", courses: 4, students: 3120, rating: 4.8, years: 11, fig: 1 },
    { id: "t3", ar: "د. هبة مصطفى", en: "Dr. Heba Mostafa", code: "TCH-03", subj: "كيمياء", subjEn: "Chemistry",
      title: "دكتوراه كيمياء عضوية — جامعة القاهرة", courses: 3, students: 1480, rating: 4.7, years: 9, fig: 2 },
    { id: "t4", ar: "م. أحمد فتحي", en: "Ahmed Fathy", code: "TCH-04", subj: "برمجة", subjEn: "Programming",
      title: "مهندس برمجيات — Python & Web", courses: 4, students: 1970, rating: 4.8, years: 8, fig: 3 },
    { id: "t5", ar: "أ. سارة منصور", en: "Sara Mansour", code: "TCH-05", subj: "لغات", subjEn: "Languages",
      title: "مدرّسة لغة إنجليزية — IELTS 8.0", courses: 3, students: 1260, rating: 4.6, years: 7, fig: 4 },
    { id: "t6", ar: "م. طارق سليم", en: "Tarek Selim", code: "TCH-06", subj: "مساحة", subjEn: "Surveying",
      title: "مهندس مساحة وخرائط", courses: 2, students: 640, rating: 4.5, years: 12, fig: 1 },
    { id: "t7", ar: "أ. محمود رشاد", en: "Mahmoud Rashad", code: "TCH-07", subj: "رياضيات", subjEn: "Math",
      title: "مدرس رياضيات — تفاضل وتكامل", courses: 3, students: 1810, rating: 4.7, years: 10, fig: 3 },
    { id: "t8", ar: "أ. نهى عبد العزيز", en: "Noha Abdelaziz", code: "TCH-08", subj: "ضيافة", subjEn: "Hospitality",
      title: "مدربة ضيافة جوية — سابقة بمصر للطيران", courses: 2, students: 520, rating: 4.6, years: 6, fig: 2 }
  ];

  function L(id, ar, dur, free) { return { id: id, ar: ar, dur: dur, free: !!free }; }

  const courses = [
    {
      id: "c1", code: "PHY-301", cat: "ثانوي", catEn: "Secondary", title: "الفيزياء — الصف الثالث الثانوي",
      titleEn: "Physics — Grade 12", teacher: "t2", price: 950, old: 1250, rating: 4.8, reviews: 214,
      lessons: 24, hours: 13, students: 3120, level: "ثالثة ثانوي", updated: "ديسمبر 2026",
      glyph: "atom", summary: "منهج الفيزياء كامل على ministry 2026/2027: الكهربية التيارية، الفيزياء الحديثة، ومراجعات ليلة الامتحان.",
      chapters: [
        { ar: "الكهربية التيارية", lessons: [L("l1", "التيار الكهربي وقانون أوم", "14:20", true), L("l2", "توصيل المقاومات", "18:05", true), L("l3", "الدوائر الكهربية المركبة", "21:40"), L("l4", "تطبيقات على كيرشوف", "16:12")] },
        { ar: "الفيزياء الحديثة", lessons: [L("l5", "الكوانتم وأشعة إكس", "19:30"), L("l6", "الظاهرة الكهروضوئية", "22:15"), L("l7", "نموذج بور للذرة", "17:48")] },
        { ar: "المراجعة النهائية", lessons: [L("l8", "مراجعة الكهربية — جزء 1", "25:00"), L("l9", "مراجعة الكهربية — جزء 2", "24:10"), L("l10", "امتحان تجريبي محلول", "31:20")] }
      ]
    },
    {
      id: "c2", code: "ANA-210", cat: "تمريض", catEn: "Nursing", title: "التشريح ووظائف الأعضاء",
      titleEn: "Anatomy & Physiology", teacher: "t1", price: 1200, old: 1500, rating: 4.9, reviews: 388,
      lessons: 32, hours: 18, students: 2140, level: "فرقة أولى", updated: "ديسمبر 2026",
      glyph: "pulse", summary: "تشريح جسم الإنسان بالأجهزة مع رسومات توضيحية وربط سريري لكل فصل.",
      chapters: [
        { ar: "الجهاز الدوري", lessons: [L("l1", "القلب — التركيب والوظيفة", "20:10", true), L("l2", "الدورة الدموية الصغرى والكبرى", "18:45"), L("l3", "ضغط الدم ونبض القلب", "16:30")] },
        { ar: "الجهاز التنفسي", lessons: [L("l4", "الممرات الهوائية", "17:20"), L("l5", "تبادل الغازات", "19:05")] }
      ]
    },
    {
      id: "c3", code: "ORG-220", cat: "ثانوي", catEn: "Secondary", title: "الكيمياء العضوية",
      titleEn: "Organic Chemistry", teacher: "t3", price: 780, rating: 4.7, reviews: 176,
      lessons: 20, hours: 11, students: 1480, level: "ثالثة ثانوي", updated: "نوفمبر 2026",
      glyph: "flask", summary: "الهيدروكربونات والكحولات والأحماض — بالرسم والتسمية وحل مسائل الكتاب.",
      chapters: [
        { ar: "الهيدروكربونات", lessons: [L("l1", "الألكانات", "15:40", true), L("l2", "الألكينات", "17:25"), L("l3", "الألكاينات", "14:50")] },
        { ar: "الكحولات والإيثرات", lessons: [L("l4", "الخواص الفيزيائية", "16:15"), L("l5", "تفاعلات الكحولات", "19:35")] }
      ]
    },
    {
      id: "c4", code: "CSE-101", cat: "برمجة", catEn: "Code", title: "أساسيات البرمجة — Python",
      titleEn: "Programming Basics — Python", teacher: "t4", price: 1100, old: 1400, rating: 4.8, reviews: 296,
      lessons: 28, hours: 16, students: 1970, level: "مبتدئ", updated: "ديسمبر 2026",
      glyph: "code", summary: "من أول سطر كود لحد مشروع صغير: متغيرات، شروط، حلقات، دوال، وملفات.",
      chapters: [
        { ar: "الأساسيات", lessons: [L("l1", "تجهيز بيئة العمل", "12:30", true), L("l2", "المتغيرات والأنواع", "18:20"), L("l3", "الشروط", "16:40")] },
        { ar: "الدوال والمشروع", lessons: [L("l4", "الدوال", "21:10"), L("l5", "مشروع: حاسبة", "24:00")] }
      ]
    },
    {
      id: "c5", code: "ENG-105", cat: "لغات", catEn: "Lang", title: "اللغة الإنجليزية — Writing & Grammar",
      titleEn: "English — Writing & Grammar", teacher: "t5", price: 650, rating: 4.6, reviews: 132,
      lessons: 18, hours: 9, students: 1260, level: "متوسط", updated: "ديسمبر 2026",
      glyph: "pen", summary: "قواعد متقدمة وكتابة مقال بمنهج واضح مع تصحيح نماذج من امتحانات حقيقية.",
      chapters: [
        { ar: "Grammar", lessons: [L("l1", "Tenses overview", "13:10", true), L("l2", "Passive voice", "15:05")] },
        { ar: "Writing", lessons: [L("l3", "Paragraph structure", "14:45"), L("l4", "Essay types", "18:00")] }
      ]
    },
    {
      id: "c6", code: "MTH-201", cat: "رياضيات", catEn: "Math", title: "التفاضل والتكامل",
      titleEn: "Calculus", teacher: "t7", price: 850, rating: 4.7, reviews: 158,
      lessons: 26, hours: 14, students: 1810, level: "ثالثة ثانوي", updated: "نوفمبر 2026",
      glyph: "curve", summary: "النهايات والاشتقاق والتكامل مع حل مسائل سنوات سابقة خطوة بخطوة.",
      chapters: [
        { ar: "النهايات", lessons: [L("l1", "مفهوم النهاية", "16:20", true), L("l2", "نهايات الدوال المثلثية", "18:35")] },
        { ar: "الاشتقاق", lessons: [L("l3", "قواعد الاشتقاق", "20:10"), L("l4", "تطبيقات المشتقة", "17:50")] }
      ]
    },
    {
      id: "c7", code: "SUR-140", cat: "مساحة", catEn: "Survey", title: "المساحة والخرائط",
      titleEn: "Surveying & Maps", teacher: "t6", price: 720, rating: 4.5, reviews: 64,
      lessons: 15, hours: 8, students: 640, level: "فرقة ثانية", updated: "أكتوبر 2026",
      glyph: "map", summary: "القياس بالجهاز، الرفع المساحي، وحساب المساحات والحجوم.",
      chapters: [
        { ar: "أساسيات القياس", lessons: [L("l1", "وحدات القياس", "12:00", true), L("l2", "القياس بالشريط", "14:30")] },
        { ar: "الرفع المساحي", lessons: [L("l3", "التوتال استيشن", "22:15")] }
      ]
    },
    {
      id: "c8", code: "HOS-120", cat: "ضيافة", catEn: "Hospitality", title: "الضيافة الجوية",
      titleEn: "Cabin Crew Basics", teacher: "t8", price: 980, rating: 4.6, reviews: 88,
      lessons: 16, hours: 10, students: 520, level: "مبتدئ", updated: "ديسمبر 2026",
      glyph: "plane", summary: "سلامة الطيران، خدمة الضيوف، والإتيكيت — تحضير لمقابلات شركات الطيران.",
      chapters: [
        { ar: "السلامة", lessons: [L("l1", "إجراءات الطوارئ", "18:00", true), L("l2", "معدات السلامة", "16:25")] },
        { ar: "الخدمة", lessons: [L("l3", "خدمة الضيوف", "19:40")] }
      ]
    }
  ];

  const packages = [
    { id: "p1", code: "PKG-01", ar: "باقة الثانوية الكاملة", en: "Full Secondary", courses: 4, price: 3200, old: 3900, tag: "الأكثر اشتراكًا", items: ["الفيزياء — ثالثة ثانوي", "الكيمياء العضوية", "التفاضل والتكامل", "اللغة الإنجليزية"], months: 12 },
    { id: "p2", code: "PKG-02", ar: "باقة التمريض", en: "Nursing Track", courses: 5, price: 4500, old: 5600, tag: "مسار كامل", items: ["التشريح ووظائف الأعضاء", "الفسيولوجي", "الميكروبيولوجي", "أساسيات التمريض", "الصحة العامة"], months: 12 },
    { id: "p3", code: "PKG-03", ar: "باقة البرمجة", en: "Code Track", courses: 3, price: 2400, old: 2950, tag: "عملي", items: ["أساسيات Python", "هياكل البيانات", "مشروع ويب"], months: 6 }
  ];

  const products = [
    { id: "s1", code: "BOK-01", ar: "كتاب الفيزياء — ملخص ومراجعة", en: "Physics Summary Book", price: 180, cat: "كتب", glyph: "book" },
    { id: "s2", code: "NT-04", ar: "مذكرة التشريح المصورة", en: "Illustrated Anatomy Notes", price: 120, cat: "مذكرات", glyph: "note" },
    { id: "s3", code: "GEO-07", ar: "مجموعة هندسية — 9 قطع", en: "Geometry Set", price: 240, cat: "أدوات", glyph: "ruler" },
    { id: "s4", code: "CAL-03", ar: "آلة حاسبة علمية", en: "Scientific Calculator", price: 420, cat: "أدوات", glyph: "calc" },
    { id: "s5", code: "APP-02", ar: "تيشيرت الأكاديمية", en: "Academy T-Shirt", price: 350, cat: "ملابس", glyph: "shirt" },
    { id: "s6", code: "ACC-11", ar: "سماعة دراسة معزولة", en: "Study Headphones", price: 650, cat: "أدوات", glyph: "head" }
  ];

  const notifs = [
    { id: "n1", ar: "الدرس الجديد «الدوائر الكهربية المركبة» متاح الآن", t: "منذ ساعة", kind: "درس", unread: true },
    { id: "n2", ar: "تذكير: كويز الفصل الأول يقفل بكرة 9 م", t: "منذ 4 ساعات", kind: "كويز", unread: true },
    { id: "n3", ar: "تم إضافة 120 ج.م لمحفظتك — مكافأة إتمام درس", t: "أمس", kind: "محفظة", unread: false },
    { id: "n4", ar: "باقة الثانوية الكاملة عليها خصم 18% لحد آخر الشهر", t: "منذ يومين", kind: "عرض", unread: false },
    { id: "n5", ar: "رد على سؤالك في درس «قانون أوم» من أ. كريم", t: "منذ 3 أيام", kind: "دعم", unread: false }
  ];

  const wallet = [
    { id: "w1", ar: "مكافأة إتمام درس", amt: 20, t: "اليوم 2:14 م", dir: "in" },
    { id: "w2", ar: "اشتراك كورس الفيزياء", amt: -950, t: "21 ديسمبر", dir: "out" },
    { id: "w3", ar: "شحن من فودافون كاش", amt: 500, t: "19 ديسمبر", dir: "in" },
    { id: "w4", ar: "شراء مذكرة التشريح", amt: -120, t: "15 ديسمبر", dir: "out" }
  ];

  const quiz = {
    course: "c1", title: "كويز — الكهربية التيارية", qs: [
      { q: "الوحدة الدولية لقياس شدة التيار الكهربي هي:", opts: ["الأمبير", "الفولت", "الأوم", "الواط"], ok: 0, why: "الأمبير (A) هو وحدة شدة التيار، والفولت للجهد والأوم للمقاومة." },
      { q: "مقاومتان 4Ω و 6Ω على التوالي، المقاومة المكافئة:", opts: ["2.4Ω", "10Ω", "24Ω", "1.5Ω"], ok: 1, why: "في التوالي تُجمع المقاومات: 4 + 6 = 10Ω." },
      { q: "قانون أوم ينص على أن:", opts: ["V = I/R", "V = I × R", "I = V × R", "R = V × I"], ok: 1, why: "فرق الجهد = شدة التيار × المقاومة." },
      { q: "عند مضاعفة طول سلك مع ثبات باقي العوامل، المقاومة:", opts: ["تقل للنصف", "تتضاعف", "لا تتغير", "تزيد 4 أضعاف"], ok: 1, why: "المقاومة تتناسب طرديًا مع الطول." },
      { q: "أمبير × أوم يساوي:", opts: ["واط", "فولت", "جول", "كولوم"], ok: 1, why: "من قانون أوم: V = I × R، أي فولت." }
    ]
  };

  const admin = {
    kpis: [
      { ar: "إجمالي الطلاب", val: "4,286", delta: "+6.4%", dir: "up" },
      { ar: "اشتراكات نشطة", val: "1,932", delta: "+3.1%", dir: "up" },
      { ar: "إيراد الشهر", val: "486,400", unit: "ج.م", delta: "+12.8%", dir: "up" },
      { ar: "معدل الإتمام", val: "63%", delta: "-1.2%", dir: "down" }
    ],
    months: [["يوليو", 210], ["أغسطس", 268], ["سبتمبر", 331], ["أكتوبر", 402], ["نوفمبر", 431], ["ديسمبر", 486]],
    students: [
      { ar: "أحمد محمود", code: "STD-1042", stage: "ثالثة ثانوي", courses: 3, pct: 78, paid: 2850 },
      { ar: "ملك سامي", code: "STD-1088", stage: "تمريض — أولى", courses: 2, pct: 54, paid: 1980 },
      { ar: "يوسف عادل", code: "STD-1103", stage: "ثالثة ثانوي", courses: 4, pct: 91, paid: 3900 },
      { ar: "نور الدين حسن", code: "STD-1121", stage: "برمجة", courses: 1, pct: 32, paid: 1100 },
      { ar: "حبيبة طارق", code: "STD-1140", stage: "تمريض — ثانية", courses: 3, pct: 66, paid: 2600 }
    ]
  };

  const stats = {
    hours: 42, lessons: 36, streak: 12, points: 1240
  };

  return { academy, roles, teachers, courses, packages, products, notifs, wallet, quiz, admin, stats };
})();
