/* ==========================================================================
   بيانات الموقع والتطبيقات — ده الملف الوحيد اللي محتاج تعدّله
   --------------------------------------------------------------------------
   لإضافة تطبيق جديد:
   1) اعمل فولدر:  assets/apps/<id>/   وحط فيه icon.png والصور.
   2) انسخ بلوك تطبيق كامل من تحت (من { لحد },) وغيّر القيم.
   3) خلاص — الكارت وصفحة التفاصيل بيتعملوا لوحدهم.

   لو مفيش icon، الموقع بيعمل شعار تلقائي من أول حرف ولون accent.
   الصور بتتكتب من غير / في الأول، زي: "assets/apps/<id>/1.webp"

   لينكات التحميل (حط اللي عندك بس، والباقي سيبه فاضي ""):
   - downloadUrl : ملف ويندوز (.exe)
   - androidUrl  : لينك Google Play أو ملف .apk
   - iosUrl      : لينك App Store
   - play        : نسخة بتشتغل في المتصفح (اختياري)
   الموقع بيعرف لوحده التطبيق متاح على إيه، وبيظهر الزرار المناسب لجهاز الزائر الأول.

   أيقونات المميزات المتاحة (features[].icon):
   bolt, chart, cpu, target, book, users, shield, offline, star, eye, phone, laptop, globe
   ========================================================================== */

window.SITE = {
  brand: "ABDO EL HABSHY SOFTWARE",
  taglineAr: "تطبيقات موبايل وويندوز ذكية، سهلة، ومعمولة بحب وبتفاصيل.",
  // سيب أي لينك فاضي "" ومش هيظهر
  links: {
    github: "",
    facebook: "",
    youtube: "",
    email: "",
  },

  /* ---------------- إعلانات Google AdSense ----------------
     1) بعد ما AdSense يوافق على الموقع: حط رقم الناشر في client
        وحط كود الـ <script> بتاع AdSense في <head> جوه index.html.
     2) من AdSense: Ads → By ad unit → Display ads، اعمل وحدة لكل مكان
        وانسخ رقم data-ad-slot وحطه قدام اسم المكان تحت.
     3) خلّي enabled: true.
     3 حالات:
     - enabled + client + رقم slot  → إعلان حقيقي
     - غير كده و showPlaceholders   → مربع رمادي "مساحة إعلانية" (علشان تشوف الأماكن)
     - غير كده                      → مفيش حاجة بتظهر
     showPlaceholders: "local" = المربعات تظهر على جهازك بس (localhost) ومش على الموقع الحقيقي. */
  ads: {
    enabled: false,
    client: "",                 // مثال: "ca-pub-1234567890123456"
    showPlaceholders: "local",  // "local" | true | false
    inFeedAfter: 6,             // إعلان جوه شبكة التطبيقات بعد كام تطبيق
    slots: {
      home_top: "",       // فوق شبكة التطبيقات
      in_feed: "",        // جوه الشبكة (شكل كارت)
      home_bottom: "",    // تحت شبكة التطبيقات
      detail_mid: "",     // صفحة التطبيق: بعد المميزات
      detail_bottom: "",  // صفحة التطبيق: قبل "تطبيقات تانية"
      play_left: "",      // صفحة اللعب أونلاين: بانر طولي شمال (شاشات كبيرة بس)
      play_right: "",     // صفحة اللعب أونلاين: بانر طولي يمين (شاشات كبيرة بس)
      play_bottom: "",    // صفحة اللعب أونلاين: تحت اللعبة (كل الشاشات)
    },
  },
};

window.APPS = [
  {
    id: "shatranga",                 // بيظهر في اللينك: #/app/shatranga (إنجليزي بدون مسافات)
    name: "شيطرنجة",
    nameEn: "Shatranga",
    tagline: "مدرّب شطرنج ذكي على جهازك — بيشرحلك كل نقلة قبل ما تلعبها.",
    category: "تعليم",                // التصنيفات بتتعمل لوحدها من القيمة دي
    tags: ["شطرنج", "chess", "stockfish", "ألعاب"], // كلمات إضافية للبحث
    featured: true,                   // يظهر في بانر "التطبيق المميز" (واحد بس)
    releasedAt: "2026-12-01",         // تاريخ النشر (للترتيب و شارة "جديد")
    accent: "#2ee59d",                // لون مميز للتطبيق (اختياري)
    icon: "assets/apps/shatranga/icon.png",

    // ---- معلومات ----
    platform: "Windows 10 / 11 (64-bit)",
    offline: true,
    version: "1.0.2",
    size: "78 ميجا",
    signed: false,                    // true بس لو عليه توقيع Authenticode حقيقي (تاب Digital Signatures)
    sha256: "",                       // (اختياري) بصمة الملف — لو اتكتبت بتظهر في صفحة التطبيق. بصمة 1.0.1 موجودة في صفحة الإصدار على GitHub
    released: "ديسمبر 2026",
    fileName: "Shatranga-Setup-1.0.2.exe",

    // ---- لينك التحميل ----
    // لو فاضي "" الزرار بيظهر "قريبًا".
    // مثال GitHub Releases:
    // "https://github.com/<USERNAME>/shatranga/releases/download/v1.0.0/Shatranga-Setup-1.0.0.exe"
    downloadUrl: "https://github.com/habshy15/shatranga/releases/download/v1.0.2/Shatranga-Setup-1.0.2.exe",

    // ---- نسخة أونلاين (اختياري) ----
    // لو موجودة: بيظهر زرار "العب أونلاين" وصفحة لعب على /play/<id> فيها أماكن البانرات.
    play: {
      src: "games/shatranga/game.html",
      title: "العب شيطرنجة أونلاين",
      note: "النسخة الأونلاين بتشتغل في المتصفح على الكمبيوتر والموبايل، والمحرك بيشتغل على جهازك نفسه.",
      licenses: [
        { label: "Stockfish 16 — رخصة GPLv3", href: "games/shatranga/LICENSE-Stockfish.txt" },
        { label: "الكود المصدري لـ Stockfish", href: "https://github.com/official-stockfish/Stockfish/tree/sf_16" },
        { label: "stockfish.js (نسخة المتصفح)", href: "https://github.com/nmrugg/stockfish.js" },
      ],
    },

    // ---- وصف كامل (كل عنصر = فقرة) ----
    description: [
      "شيطرنجة برنامج لتعليم الشطرنج على ويندوز، بيشتغل أوفلاين بالكامل من غير إنترنت ومن غير حسابات. هدفه إنه يكون مدرّب جنبك: يفهمك ليه النقلة كويسة أو وحشة، مش بس يقولك تلعب إيه.",
      "قبل ما تحرّك أي قطعة، البرنامج بينبّهك للفرص والأخطار التكتيكية على الرقعة — شوكة، سيخ، تثبيت، هجوم مكشوف، أو كش مات قريب — وبيشرحلك النقلة قبل ما تلعبها.",
      "بعد كل نقلة بتشوف نسبة جودتها على المربع نفسه والفرق بينها وبين أحسن نقلة ممكنة، مع شريط تقييم بيوضح نسبة فوز الأبيض والأسود لحظة بلحظة. وكل ده بمحرك Stockfish 16 مدمج جوه البرنامج.",
    ],

    // ---- المميزات ----
    features: [
      { icon: "eye",    title: "تنبيهات تكتيكية قبل الحركة", text: "شوكة، سيخ، تثبيت، هجوم مكشوف، وكش مات — بتعرفها قبل ما تحصل." },
      { icon: "chart",  title: "شريط تقييم حيّ",              text: "نسبة فوز الأبيض والأسود بتتحدث مع كل نقلة." },
      { icon: "cpu",    title: "Stockfish 16 مدمج",           text: "مستوى الكمبيوتر من 100 لحد 3500 — من مبتدئ لحد بطل عالم." },
      { icon: "target", title: "جودة النقلة على المربع",       text: "نسبة الجودة والفرق عن أحسن نقلة بيظهروا مكان ما لعبت." },
      { icon: "book",   title: "شرح كل نقلة",                 text: "بيقولك فكرة النقلة وهدفها قبل ما تلعبها، بالعربي." },
      { icon: "users",  title: "لاعبين على نفس الجهاز",        text: "العب مع صاحبك على نفس الكمبيوتر بالدور." },
      { icon: "offline",title: "أوفلاين 100%",                text: "من غير إنترنت، من غير حساب، ومن غير إعلانات." },
      { icon: "shield", title: "تحميل مباشر وآمن",             text: "تحميل سريع ومباشر من صفحة البرنامج الرسمية، من غير إعلانات ولا روابط وسيطة." },
    ],

    // ---- الصور (gallery) — 1920×1080 يفضل WebP ----
    screenshots: [
      { src: "assets/apps/shatranga/shot-1.svg", caption: "الرقعة مع شريط التقييم وتنبيهات التكتيك" },
      { src: "assets/apps/shatranga/shot-2.svg", caption: "جودة النقلة والفرق عن أحسن نقلة" },
      { src: "assets/apps/shatranga/shot-3.svg", caption: "اختيار مستوى الكمبيوتر من 100 لـ 3500" },
    ],

    requirements: [
      "ويندوز 10 أو 11 — 64 بت",
      "رامات 4 جيجا أو أكثر",
      "مساحة فاضية حوالي 400 ميجا",
      "مش محتاج إنترنت",
    ],

    changelog: [
      { version: "1.0.2", date: "ديسمبر 2026", notes: ["⚡ أسرع بكتير — مبقاش يهنج بعد نقلة الكمبيوتر", "نسبة جودة النقلة بتظهر على طول"] },
      { version: "1.0.1", date: "ديسمبر 2026", notes: ["👑 الملك بقى بتاج بدل الصليب", "حقوق النشر باسم ABDO EL HABSHY SOFTWARE"] },
      { version: "1.0.0", date: "ديسمبر 2026", notes: ["الإصدار الأول 🎉"] },
    ],
  },

  {
    id: "rakati",
    name: "ركعاتي",
    nameEn: "Rak'ati",
    tagline: "عدّاد ركعات وسجدات بحساس القرب، وأذان دقيق في موعده، واتجاه القبلة.",
    category: "إسلامي",
    tags: ["صلاة", "أذان", "قبلة", "ركعات", "سجود", "android", "مواقيت"],
    releasedAt: "2026-12-06",
    accent: "#1f8a68",
    icon: "assets/apps/rekayi/icon.png",

    platform: "Android 7 أو أحدث",
    offline: true,
    version: "1.0.0",
    size: "33 ميجا",
    signed: false,
    released: "ديسمبر 2026",
    apkFileName: "Rakati-1.0.0.apk",
    androidUrl: "https://github.com/habshy15/abdo-el-habshy-software/releases/download/rakati-v1.0.0/Rakati-1.0.0.apk",

    description: [
      "ركعاتي بيساعدك ماتلتبسش في عدد الركعات. حط الموبايل قدامك على الأرض مكان سجودك، وكل ما جبهتك تقرّب من حساس القرب بيهتز ويحسب سجدة، وكل سجدتين = ركعة.",
      "فيه أذان للصلوات الخمس بيشتغل لوحده في معاده حتى لو التطبيق مقفول أو الشاشة مطفية، بصوت المنبّه، ولأذان الفجر صوت مستقل فيه «الصلاة خير من النوم». وتقدر تقدّم أو تأخّر كل صلاة بالدقيقة علشان يبقى على نفس معاد مسجدك.",
      "وكمان بيحدد اتجاه القبلة من مكانك، والمواقيت محسوبة فلكيًا على الموبايل نفسه — من غير إنترنت ومن غير حسابات.",
    ],

    features: [
      { icon: "target",  title: "عدّ الركعات بحساس القرب", text: "كل سجدة بتتحسب لوحدها مع اهتزاز خفيف، وتقدر تصحح العدد لو حصل خطأ." },
      { icon: "shield",  title: "وضع القفل",                 text: "اقفل الشاشة أثناء الصلاة علشان ماتلمسش زرار بالغلط." },
      { icon: "bolt",    title: "أذان في معاده بالظبط",      text: "منبّه دقيق بيشغّل الأذان والتطبيق مقفول، ويقف بزرار الصوت." },
      { icon: "star",    title: "أذان فجر مستقل",            text: "صوت خاص للفجر فيه «الصلاة خير من النوم»." },
      { icon: "chart",   title: "ضبط على مسجدك",            text: "قدّم أو أخّر كل صلاة بالدقيقة لحد ما يطابق أذان الشارع." },
      { icon: "eye",     title: "اتجاه القبلة",              text: "بالبوصلة والموقع، ومن الشمس كمان لو الموبايل مافيهوش بوصلة." },
      { icon: "offline", title: "أوفلاين 100%",              text: "المواقيت بتتحسب على الموبايل — من غير إنترنت ومن غير إعلانات." },
    ],

    screenshots: [],

    requirements: [
      "أندرويد 7 أو أحدث",
      "حساس قرب (موجود في أغلب الموبايلات) لعدّ الركعات",
      "مش محتاج إنترنت",
    ],

    // ---- خطوات التثبيت (بتظهر في صفحة التطبيق) ----
    install: [
      "دوس «تحميل لأندرويد» من الموبايل، واستنى لحد ما الملف يخلص.",
      "افتح الملف من الإشعارات أو من فولدر التنزيلات.",
      "لو ظهرت رسالة «مصادر غير معروفة»، دوس «الإعدادات» وفعّل «السماح من هذا المصدر»، وارجع دوس «تثبيت».",
      "أول مرة تفتح التطبيق: اسمح بالإشعارات والمنبّهات علشان الأذان يدق في معاده.",
    ],

    changelog: [
      { version: "1.0.0", date: "ديسمبر 2026", notes: ["الإصدار الأول 🎉"] },
    ],
  },

  {
    id: "smsm-pdf",
    name: "سمسم PDF",
    nameEn: "SMSM PDF",
    tagline: "حوّل الصور وملفات Word وExcel لـ PDF، رتّب الصفحات، واعمل الملف في ثانية.",
    category: "أدوات",
    tags: ["pdf", "صور", "تحويل", "word", "excel", "دمج", "android", "ويندوز", "smsm"],
    releasedAt: "2026-12-07",
    accent: "#e0a21b",
    icon: "assets/apps/smsm-pdf/icon.png",

    platform: "أندرويد 7 أو أحدث · ويندوز 10 أو 11",
    offline: true,
    version: "1.0.0",
    size: "موبايل 8 ميجا · كمبيوتر 155 ميجا",
    apkSize: "8 ميجا",
    winSize: "155 ميجا",
    signed: false,
    released: "ديسمبر 2026",
    apkFileName: "SMSM-PDF-1.0.0.apk",
    androidUrl: "https://github.com/habshy15/abdo-el-habshy-software/releases/download/smsm-pdf-v1.0.0/SMSM-PDF-1.0.0.apk",
    fileName: "SMSM-PDF-Setup-1.0.0.exe",
    downloadUrl: "https://github.com/habshy15/abdo-el-habshy-software/releases/download/smsm-pdf-v1.0.0/SMSM-PDF-Setup-1.0.0.exe",

    description: [
      "سمسم PDF بيخليك تعمل ملف PDF من صورك أو مستنداتك في خطوات بسيطة: اختار الصور أو ملف Word أو Excel، هتشوف كل صفحة كصورة صغيرة، رتّبها زي ما تحب، ودوس إنشاء.",
      "على الموبايل تختار مقاس الصفحة وتحفظ الملف أو تبعته على طول لأي حد. وعلى الكمبيوتر تسحب الصور من الفولدر وترميها جوه البرنامج، وكمان فيه أدوات تحويل الصور (PNG وWebP وغيرهم)، وتصغير الحجم، والتدوير، ودمج وتقسيم ملفات PDF.",
      "كل الشغل بيحصل على جهازك نفسه — من غير إنترنت، من غير حسابات، وملفاتك الأصلية مابتتغيرش. الواجهة بالإنجليزي وسهلة جدًا.",
    ],

    features: [
      { icon: "bolt",    title: "PDF في ثانية",            text: "صور، Word، أو Excel — كلهم يتحولوا لملف PDF واحد." },
      { icon: "eye",     title: "شوف ورتّب الصفحات",       text: "كل صفحة بتظهر كصورة صغيرة، تقدّمها أو تأخّرها أو تشيلها." },
      { icon: "phone",   title: "على الموبايل",             text: "اختار مقاس الصفحة، واحفظ أو شارك الملف على طول." },
      { icon: "laptop",  title: "على الكمبيوتر",            text: "اسحب الصور من الفولدر وارميها جوه البرنامج." },
      { icon: "cpu",     title: "أدوات كتير",               text: "تحويل صيغ الصور، تصغير الحجم، تدوير، ودمج وتقسيم PDF." },
      { icon: "offline", title: "أوفلاين 100%",             text: "ملفاتك مابتطلعش من جهازك — ومن غير إعلانات." },
    ],

    screenshots: [
      { src: "assets/apps/smsm-pdf/win-gallery.webp", caption: "الصور بأرقام صفحاتها — والإطار الأخضر هو الصفحة الأولى" },
      { src: "assets/apps/smsm-pdf/win-order.webp",   caption: "راجع ترتيب الصفحات قبل ما تعمل الـ PDF" },
    ],

    requirements: [
      "موبايل: أندرويد 7 أو أحدث",
      "كمبيوتر: ويندوز 10 أو 11 — 64 بت",
      "مش محتاج إنترنت",
    ],

    install: [
      "على الموبايل: دوس «تحميل لأندرويد» واستنى الملف يخلص، وبعدين افتحه من الإشعارات.",
      "لو ظهرت رسالة «مصادر غير معروفة»، دوس «الإعدادات» وفعّل «السماح من هذا المصدر»، وارجع دوس «تثبيت».",
      "على الكمبيوتر: دوس «تحميل لويندوز»، افتح الملف وكمّل خطوات التثبيت.",
    ],

    changelog: [
      { version: "1.0.0", date: "ديسمبر 2026", notes: ["الإصدار الأول 🎉"] },
    ],
  },

  /* ---- قالب تطبيق موبايل: شيل علامات التعليق وعدّل ----
  {
    id: "my-phone-app",
    name: "اسم التطبيق",
    nameEn: "My Phone App",
    tagline: "جملة قصيرة بتوصف التطبيق.",
    category: "أدوات",
    tags: [],
    releasedAt: "2027-01-15",
    accent: "#ff5ca8",
    icon: "assets/apps/my-phone-app/icon.png",
    platform: "Android 8 أو أحدث",
    version: "1.0.0",
    size: "25 ميجا",
    released: "2027",
    androidUrl: "",   // مثال: "https://play.google.com/store/apps/details?id=com.habshy.myapp"
    iosUrl: "",       // مثال: "https://apps.apple.com/app/id1234567890"
    description: ["فقرة أولى.", "فقرة تانية."],
    features: [{ icon: "phone", title: "ميزة", text: "شرح الميزة." }],
    // صور الموبايل: يفضل 1080×1920 (طولي)
    screenshots: [{ src: "assets/apps/my-phone-app/1.webp", caption: "وصف الصورة" }],
    requirements: ["أندرويد 8 أو أحدث"],
    changelog: [],
  },
  */

  /* ---- قالب برنامج ويندوز: شيل علامات التعليق وعدّل ----
  {
    id: "my-new-app",
    name: "اسم التطبيق",
    nameEn: "My New App",
    tagline: "جملة قصيرة بتوصف التطبيق.",
    category: "أدوات",
    tags: [],
    releasedAt: "2027-01-15",
    accent: "#60a5fa",
    icon: "assets/apps/my-new-app/icon.png",
    platform: "Windows 10 / 11",
    offline: true,
    version: "1.0.0",
    size: "50 ميجا",
    signed: false,
    released: "2027",
    fileName: "MyNewApp-Setup-1.0.0.exe",
    downloadUrl: "",
    description: ["فقرة أولى.", "فقرة تانية."],
    features: [{ icon: "bolt", title: "ميزة", text: "شرح الميزة." }],
    screenshots: [{ src: "assets/apps/my-new-app/1.webp", caption: "وصف الصورة" }],
    requirements: ["ويندوز 10"],
    changelog: [],
  },
  */
];
