# ABDO EL HABSHY SOFTWARE — موقع التطبيقات

موقع ثابت (HTML/CSS/JS) من غير build. الـ 3D معمول بـ Three.js، والحركات بـ GSAP وLenis (كلهم بيتحمّلوا من CDN).

## معاينة على جهازك
```powershell
node tools/serve.mjs
```
وبعدين افتح http://localhost:5173. ملاحظة: فتح `index.html` بدبل كليك مش هيشغّل الـ 3D، لازم سيرفر.

## إضافة تطبيق جديد (موبايل أو ويندوز)
1. اعمل فولدر `assets/apps/<id>/` وحط فيه `icon.png` (512×512) والصور.
2. افتح `js/apps-data.js` وانسخ القالب المناسب من آخر الملف (موبايل أو ويندوز) وعدّل القيم.
3. حط لينكات التحميل اللي عندك:
   - `androidUrl`: لينك Google Play أو ملف `.apk`
   - `iosUrl`: لينك App Store
   - `downloadUrl`: ملف الويندوز `.exe` (من GitHub Releases)
الموقع بيعرف لوحده التطبيق متاح على إيه، وبيحطه في فلتر "موبايل" أو "كمبيوتر"، وبيظهر الزرار المناسب لجهاز الزائر الأول.

## الصور
| النوع | المقاس | الصيغة |
|---|---|---|
| أيقونة التطبيق | 512×512 (مربع) | PNG |
| لقطات شاشة ويندوز | 1920×1080 (16:9) — من 3 لـ 8 صور | WebP أو PNG، وكل صورة أقل من 400KB |
| لقطات شاشة موبايل | 1080×1920 أو 1080×2340 (طولي) | WebP أو PNG، وكل صورة أقل من 400KB |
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

## تحديث لعبة حرامي إسكندرية
اللعبة كلها ملف واحد. بعد أي تعديل: في فولدر `حرامي اسكندريه` شغّل `node build.mjs`، وبعدين من فولدر الموقع:
```powershell
Copy-Item "C:\Users\Habshy\Desktop\حرامي اسكندريه\حرامي اسكندرية.html" "games\alex-thief\game.html"
```
وحدّث `version` و`changelog` في `js/apps-data.js`.

## تحديث لعبة القنبلة
اللعبة كلها ملف واحد. بعد أي تعديل: في فولدر `القنبلة` شغّل `npm run build`، وبعدين من فولدر الموقع:
```powershell
Copy-Item "C:\Users\Habshy\Desktop\القنبلة\القنبلة.html" "games\bomb-party\game.html"
```
وحدّث `version` و`changelog` في `js/apps-data.js`.

سيرفر الرومات بتاع الأونلاين منفصل (Cloudflare Worker اسمه `bomb-party-rooms`) وكوده في `القنبلة\server`. لو عدّلته: من الفولدر ده شغّل `npx wrangler deploy`.
