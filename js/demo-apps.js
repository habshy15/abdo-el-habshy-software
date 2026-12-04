/* تطبيقات تجريبية (وهمية) علشان تشوف شكل المتجر وهو فيه تطبيقات كتير.
   قبل النشر: امسح السطر اللي بيحمّل الملف ده من index.html (أو امسح الملف).
   ملاحظة: التطبيقات دي مالهاش أيقونة، فالموقع بيعملها شعار تلقائي من أول حرف ولون accent. */
(function () {
  const demo = (o) => ({
    demo: true, platform: "Windows 10 / 11", offline: true, version: "1.0.0", signed: false, downloadUrl: "",
    description: ["ده تطبيق تجريبي علشان تشوف شكل المتجر. هيتشال قبل النشر."],
    features: [
      { icon: "bolt", title: "سريع وخفيف", text: "بيفتح في ثانية ومش بيتقل الجهاز." },
      { icon: "offline", title: "أوفلاين", text: "مش محتاج إنترنت." },
      { icon: "star", title: "واجهة عربية", text: "مريحة وبسيطة." },
    ],
    screenshots: [], requirements: ["ويندوز 10 أو 11"], changelog: [],
    ...o,
  });

  window.APPS.push(
    demo({ id: "monazzem", name: "مُنظِّم", nameEn: "Monazzem", category: "أدوات", accent: "#60a5fa", size: "18 ميجا", releasedAt: "2026-11-20", released: "نوفمبر 2026", tagline: "رتّب ملفات الداونلودز في فولدرات لوحده بضغطة واحدة." }),
    demo({ id: "mozakra", name: "مذاكرة", nameEn: "Mozakra", category: "تعليم", accent: "#f59e0b", size: "35 ميجا", releasedAt: "2026-10-05", released: "أكتوبر 2026", tagline: "تايمر بومودورو وجدول مذاكرة وإحصائيات تركيز يومية." }),
    demo({ id: "mohawel", name: "محوّل", nameEn: "Mohawel", category: "وسائط", accent: "#ec4899", size: "64 ميجا", releasedAt: "2026-09-12", released: "سبتمبر 2026", tagline: "حوّل الفيديو والصوت والصور لأي صيغة، أوفلاين." }),
    demo({ id: "noqta", name: "نقطة", nameEn: "Noqta", category: "إنتاجية", accent: "#a78bfa", size: "22 ميجا", releasedAt: "2026-08-01", released: "أغسطس 2026", tagline: "ملاحظات سريعة بالماركداون مع بحث فوري." }),
    demo({ id: "alghaz", name: "ألغاز", nameEn: "Alghaz", category: "ألعاب", accent: "#f43f5e", size: "48 ميجا", releasedAt: "2026-07-14", released: "يوليو 2026", tagline: "أكتر من 300 لغز منطقي بمستويات صعوبة متدرجة." }),
    demo({ id: "qare2", name: "قارئ", nameEn: "Qare2", category: "إنتاجية", accent: "#22d3ee", size: "30 ميجا", releasedAt: "2026-06-02", released: "يونيو 2026", tagline: "قارئ PDF خفيف مع تظليل وملاحظات ووضع ليلي." }),
    demo({ id: "shasha", name: "شاشة", nameEn: "Shasha", category: "وسائط", accent: "#84cc16", size: "41 ميجا", releasedAt: "2026-05-18", released: "مايو 2026", tagline: "سجّل الشاشة والصوت بجودة عالية من غير علامة مائية." }),
    demo({ id: "hesab", name: "حساب", nameEn: "Hesab", category: "أدوات", accent: "#fb923c", size: "12 ميجا", releasedAt: "2026-04-09", released: "أبريل 2026", tagline: "آلة حاسبة علمية ومحوّل عملات ووحدات." }),
    demo({ id: "kalemat", name: "كلمات", nameEn: "Kalemat", category: "ألعاب", accent: "#eab308", size: "26 ميجا", releasedAt: "2026-03-03", released: "مارس 2026", tagline: "لعبة كلمات عربية: كوّن أطول كلمة قبل الوقت ما يخلص." }),
  );
})();
