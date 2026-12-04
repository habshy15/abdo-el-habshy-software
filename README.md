# ABDO EL HABSHY SOFTWARE — موقع التطبيقات

موقع ثابت (HTML/CSS/JS) من غير build. الـ 3D معمول بـ Three.js، والحركات بـ GSAP وLenis (كلهم بيتحمّلوا من CDN).

## معاينة على جهازك
```powershell
node tools/serve.mjs
```
وبعدين افتح http://localhost:5173. ملاحظة: فتح `index.html` بدبل كليك مش هيشغّل الـ 3D، لازم سيرفر.

## إضافة تطبيق جديد
1. اعمل فولدر `assets/apps/<id>/` وحط فيه `icon.png` (512×512) والصور.
2. افتح `js/apps-data.js` وانسخ القالب اللي في آخر الملف وعدّل القيم.
3. ارفع ملف الـ exe على GitHub Releases وحط اللينك في `downloadUrl`.

## الصور
| النوع | المقاس | الصيغة |
|---|---|---|
| أيقونة التطبيق | 512×512 (مربع) | PNG |
| لقطات الشاشة | 1920×1080 (16:9) — من 3 لـ 8 صور | WebP أو PNG، وكل صورة أقل من 400KB |
| صورة المشاركة (اختياري) | 1200×630 | PNG/JPG |

## التطبيقات التجريبية
الـ 9 تطبيقات اللي عليها شارة "تجريبي" موجودة علشان تشوف شكل المتجر وهو مليان بس. قبل النشر امسح السطر بتاع `demo-apps.js` من `index.html`.

## إعلانات Google AdSense
أماكن الإعلانات: فوق الشبكة، وجوه الشبكة (بعد 6 تطبيقات)، وتحت الشبكة، وفي صفحة كل تطبيق (بعد المميزات، وفي الآخر).
على جهازك بتظهر مربعات "مساحة إعلانية" علشان تشوف الأماكن، وعلى الموقع الحقيقي مش بتظهر لحد ما تفعّل الإعلانات.

1. اربط دومين خاص بالموقع (AdSense غالبًا مش بيقبل `*.vercel.app`).
2. قدّم على https://adsense.google.com وحط كود التحقق في `<head>` جوه `index.html` (فيه تعليق بيوضح المكان).
3. عدّل `ads.txt`: شيل علامة `#` وحط رقم الناشر بتاعك.
4. بعد الموافقة: اعمل Ad unit لكل مكان، وحط الأرقام في `SITE.ads.slots` جوه `js/apps-data.js`، وخلّي `enabled: true`.
5. من AdSense فعّل "Privacy & messaging" علشان رسالة الموافقة على الكوكيز لزوار أوروبا.

صفحة سياسة الخصوصية موجودة على `/privacy`، وAdSense بيطلبها.

## الرفع
- **الموقع → Vercel**: ارفع الفولدر ده على ريبو في GitHub، وبعدين من Vercel اختار New Project ← Import الريبو ← Framework: Other ← Deploy. أي push بعد كده بيتنشر لوحده.
- **ملف التثبيت → GitHub Releases**: من صفحة الريبو اختار Releases ← Draft a new release ← tag `v1.0.0` ← اسحب الـ exe ← Publish.
  شيل المسافات من اسم الملف الأول (`Shatranga-Setup-1.0.0.exe`). اللينك هيبقى بالشكل ده:
  `https://github.com/<USERNAME>/<REPO>/releases/download/v1.0.0/Shatranga-Setup-1.0.0.exe`

## تحديث نسخة شيطرنجة الأونلاين
لما تعدّل البرنامج: في فولدر `Chess Teacher` شغّل `npm run build-page`، وبعدين من فولدر الموقع:
```powershell
node tools/build-shatranga-web.mjs "C:\Users\Habshy\Desktop\Chess Teacher\index.html"
```
الأداة دي بتضيف لنسخة الويب: شكل يناسب الموبايل، والتأكيد بدوستين (أول دوسة بتعرض النسبة، والتانية بتلعب).
