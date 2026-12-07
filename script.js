// ───────── TETAPAN (ubah di sini sahaja) ─────────
const CONFIG = {
  email: "aizenixstudio@gmail.com",   // contoh: "hello@contoh.com"  → butang "Hubungi kami" akan muncul
  apk: "https://github.com/aizenixstudio/aizenixstudio.github.io/releases/latest/download/NikahMate.apk",     // pautan muat turun APK NikahMate (contoh: pautan GitHub Release)
  web: "https://nikahmate-e0e0f.web.app",
  tiktok: "https://www.tiktok.com/@nikahmate",
  instagram: "https://www.instagram.com/aizenixstudio",   // contoh: "https://www.instagram.com/namakau"
  threads: "https://www.threads.com/@aizenixstudio",     // contoh: "https://www.threads.com/@namakau"
  privacy: "https://znewan5-gif.github.io/nikahmate-legal/privacy.html",
  deleteAcct: "https://znewan5-gif.github.io/nikahmate-legal/delete-account.html"
};

(function () {
  var root = document.documentElement;
  // bahasa
  var saved = null;
  try { saved = localStorage.getItem("az_lang"); } catch (e) {}
  var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("ms") === 0 ? "ms" : "en");
  function setLang(l) {
    lang = l; root.setAttribute("data-lang", l); root.lang = l === "ms" ? "ms" : "en";
    try { localStorage.setItem("az_lang", l); } catch (e) {}
    document.querySelectorAll(".langsw button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-set") === l); });
  }
  setLang(lang);
  document.querySelectorAll(".langsw button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-set")); }); });

  // tetapan pautan
  document.querySelectorAll("[data-cfg]").forEach(function (a) {
    var k = a.getAttribute("data-cfg"), v = CONFIG[k];
    if (!v) return;
    a.setAttribute("href", k === "email" ? "mailto:" + v : v);
  });
  document.querySelectorAll("[data-needs]").forEach(function (el) { if (!CONFIG[el.getAttribute("data-needs")]) el.hidden = true; });
  document.querySelectorAll("[data-lacks]").forEach(function (el) { if (CONFIG[el.getAttribute("data-lacks")]) el.hidden = true; });

  // menu mudah alih
  var menu = document.querySelector(".menu"), nav = document.querySelector("nav");
  if (menu && nav) {
    menu.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }); });
  }

  // tahun
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();

  // pemilih projek
  var picks = document.querySelectorAll(".pick");
  picks.forEach(function (p) {
    p.addEventListener("click", function () {
      picks.forEach(function (x) { x.classList.toggle("on", x === p); });
      document.querySelectorAll(".project").forEach(function (a) { a.hidden = a.id !== "proj-" + p.getAttribute("data-proj"); });
    });
  });

  // tab ciri
  var tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      var k = t.getAttribute("data-tab");
      tabs.forEach(function (x) { x.classList.toggle("on", x === t); });
      document.querySelectorAll(".panel").forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-panel") === k); });
    });
  });

  // animasi masuk
  var els = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  } else els.forEach(function (e) { e.classList.add("in"); });
})();
