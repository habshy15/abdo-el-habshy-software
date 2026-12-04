// يبني نسخة الويب من شيطرنجة من ملف البرنامج (index.html المشفّر).
// الاستخدام (من فولدر الموقع):
//   node tools/build-shatranga-web.mjs "C:\Users\Habshy\Desktop\Chess Teacher\index.html"
// قبلها في فولدر البرنامج شغّل:  npm run build-page   (بيعمل index.html المشفّر)
// النتيجة: games/shatranga/game.html
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const src = process.argv[2] || "C:/Users/Habshy/Desktop/Chess Teacher/index.html";
const out = fileURLToPath(new URL("../games/shatranga/game.html", import.meta.url));
let html = readFileSync(src, "utf8");
if (!html.includes("</head>") || !html.includes("</body>")) throw new Error("مش ملف شيطرنجة صحيح: " + src);

const head = `<meta name="robots" content="noindex">
<style id="web-embed">
  /* نسخة الويب: هيدر الموقع بيظهر بره، فنخفي هيدر البرنامج */
  header{display:none}
  html,body{background:#0b1510}
  main{padding:12px;gap:16px}
  .pc{font-variant-emoji:text}
  #board{width:min(92vw,600px,calc(100vh - 80px));height:min(92vw,600px,calc(100vh - 80px))}
  .pc{font-size:min(9vw,62px,calc((100vh - 80px)/10))}
  @media (max-width:640px){
    main{padding:8px;gap:10px}
    #board{width:calc(100vw - 52px);height:calc(100vw - 52px)}
    .pc{font-size:calc((100vw - 52px)/10)}
    #eval-bar{width:18px}
    .board-row{gap:6px}
    .panel{width:100%;padding:10px}
  }
  /* الملك بتاج */
  .pc.has-crown{display:flex;align-items:center;justify-content:center;width:1em;height:1em}
  .kingsvg{width:.9em;height:.9em;display:block;overflow:visible}
  .pc.w .kingsvg{fill:#fff;stroke:#000;stroke-width:3.6}
  .pc.b .kingsvg{fill:#1b1b1b;stroke:rgba(255,255,255,.55);stroke-width:2.6}
  .promo .kingsvg{width:44px;height:44px}
  /* اللمس: أول دوسة بتعرض النسبة، التانية بتلعب */
  .sq.armed{box-shadow:inset 0 0 0 4px #2ee59d;animation:armed 1s ease-in-out infinite}
  @keyframes armed{50%{box-shadow:inset 0 0 0 4px #2ee59d88}}
  .tap-hint{display:none;font-size:13px;color:#9aa0a8;text-align:center;padding:2px 4px}
  .touch .tap-hint{display:block}
  .tap-hint b{color:#2ee59d}
</style>
</head>`;

// ملك بتاج بدل رمز ♚ (اللي عليه صليب)
const KING_SVG = `<svg class="kingsvg" viewBox="0 0 100 100" aria-hidden="true"><g stroke-linejoin="round" stroke-linecap="round">`
  + `<path d="M17 86h66v8H17z"/>`                                                    // القاعدة
  + `<path d="M27 86c2-12 7-21 10-28h26c3 7 8 16 10 28z"/>`                          // الجسم
  + `<path d="M31 50h38v8H31z"/>`                                                    // الياقة
  + `<path d="M33 50c-2-11 6-17 17-17s19 6 17 17z"/>`                                // الراس
  + `<path d="M34 34l-1-14 9 7 8-14 8 14 9-7-1 14z"/>`                               // التاج
  + `<circle cx="33" cy="18" r="3.4"/><circle cx="50" cy="11" r="4"/><circle cx="67" cy="18" r="3.4"/>`
  + `</g></svg>`;

const tail = `<script id="web-king-crown">
(function () {
  var SVG = ${JSON.stringify(KING_SVG)};
  function crown(root) {
    var list = (root || document).querySelectorAll(".pc:not(.has-crown)");
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.textContent.indexOf("\\u265A") !== -1 || el.textContent.indexOf("\\u2654") !== -1) {
        el.classList.add("has-crown");
        el.innerHTML = SVG;
      }
    }
  }
  crown();
  new MutationObserver(function () { crown(); }).observe(document.body, { childList: true, subtree: true });
})();
</script>
<script id="web-touch-confirm">
// على الموبايل: الدوسة الأولى على مربع الحركة بتعرض جودة النقلة وشرحها،
// والدوسة التانية على نفس المربع بتلعب الحركة. (الكمبيوتر بالماوس زي ما هو)
(function () {
  var touch = matchMedia("(hover: none), (pointer: coarse)").matches;
  if (!touch) return;
  document.documentElement.classList.add("touch");
  var board = document.getElementById("board");
  if (!board) return;
  var col = document.querySelector(".board-col");
  if (col) {
    var hint = document.createElement("div");
    hint.className = "tap-hint";
    hint.innerHTML = "دوسة على المربع = <b>شوف النسبة والشرح</b> · دوسة تانية = <b>العب</b>";
    col.appendChild(hint);
  }
  var armed = null;
  function disarm() {
    if (armed) {
      armed.classList.remove("armed");
      // اقفل مربع الشرح والنسبة (زي ما الماوس بيخرج من المربع)
      if (typeof armed.onmouseleave === "function") armed.onmouseleave();
    }
    armed = null;
  }
  board.addEventListener("click", function (e) {
    var sq = e.target.closest(".sq");
    if (!sq) return;
    // مربع مش حركة متاحة (اختيار قطعة أو إلغاء) → سيبه يشتغل عادي
    if (!sq.querySelector(".dot")) { disarm(); return; }
    // الدوسة التانية على نفس المربع → العب
    if (armed === sq) { disarm(); return; }
    // الدوسة الأولى → اعرض النسبة والشرح بس
    e.stopPropagation();
    e.preventDefault();
    disarm();
    if (typeof sq.onmouseenter === "function") sq.onmouseenter();
    armed = sq;
    sq.classList.add("armed");
  }, true);
  // أي إعادة رسم للرقعة (دور جديد، رجوع، نقلة الكمبيوتر) بتلغي التأكيد
  new MutationObserver(function () {
    if (armed && !armed.querySelector(".dot")) disarm();
  }).observe(board, { childList: true, subtree: true });
})();
</script>
</body>`;

html = html.replace("</head>", head);
const i = html.lastIndexOf("</body>");
html = html.slice(0, i) + tail + html.slice(i + "</body>".length);
writeFileSync(out, html);
console.log("wrote", out, Math.round(html.length / 1024) + "KB");
