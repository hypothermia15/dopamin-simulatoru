/* Okuma boyutu (Aa), Okuma Teması (Koyu/Açık/Sepya) ve Service Worker kaydı
   Yalnızca arayüz okuma tercihlerini saklar; hiçbir kişisel veya klinik veri kaydetmez. */
(function () {
  "use strict";
  var SCALE_KEY = "dopa-doc-scale-v1";
  var THEME_KEY = "dopa-doc-theme-v1";
  var SCALES = [1, 1.1, 1.2];
  var THEMES = ["dark", "light", "sepia"];
  var scale = 1;
  var theme = "dark";

  try {
    var savedScale = Number(localStorage.getItem(SCALE_KEY));
    if (SCALES.indexOf(savedScale) >= 0) scale = savedScale;
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (THEMES.indexOf(savedTheme) >= 0) theme = savedTheme;
  } catch (e) {}

  function applyScale(v) {
    scale = SCALES.indexOf(Number(v)) >= 0 ? Number(v) : 1;
    document.documentElement.style.setProperty("--doc-scale", String(scale));
    var btn = document.getElementById("font-btn");
    if (btn) {
      btn.setAttribute("aria-pressed", String(scale > 1));
      btn.title = "Okuma yazı boyutu: %" + Math.round(scale * 100);
    }
    try { localStorage.setItem(SCALE_KEY, String(scale)); } catch (e) {}
  }

  function applyDocTheme(t) {
    theme = THEMES.indexOf(t) >= 0 ? t : "dark";
    document.documentElement.setAttribute("data-doc-theme", theme);
    document.querySelectorAll("[data-doc-theme-opt]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-doc-theme-opt") === theme));
    });
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
  }

  function init() {
    applyScale(scale);
    applyDocTheme(theme);
    var btn = document.getElementById("font-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        var idx = SCALES.indexOf(scale);
        applyScale(SCALES[(idx + 1) % SCALES.length]);
      });
    }
    document.querySelectorAll("[data-doc-theme-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        applyDocTheme(b.getAttribute("data-doc-theme-opt"));
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
})();

/* GitHub Pages üzerinde ← Rehberler bağlantısını GitHub giriş vitrinine yönlendir */
(function(){if(typeof location==="undefined"||!location.hostname.endsWith("github.io"))return;var fn=function(){document.querySelectorAll('a[href*="miracbarisusta.com/rehberler"]').forEach(function(a){a.href="https://github.com/hypothermia15#rehberler";});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();})();
