/* Okuma boyutu (Aa) kontrolü — simülasyon fiziğine dokunmadan okuma sayfalarını ve durum kartlarını ölçekler */
(function () {
  "use strict";
  var KEY = "dopa-doc-scale-v1";
  var SCALES = [1, 1.1, 1.2];
  var scale = 1;
  try {
    var saved = Number(localStorage.getItem(KEY));
    if (SCALES.indexOf(saved) >= 0) scale = saved;
  } catch (e) {}

  function apply(v) {
    scale = SCALES.indexOf(Number(v)) >= 0 ? Number(v) : 1;
    document.documentElement.style.setProperty("--doc-scale", String(scale));
    var btn = document.getElementById("font-btn");
    if (btn) {
      btn.setAttribute("aria-pressed", String(scale > 1));
      btn.title = "Okuma yazı boyutu: %" + Math.round(scale * 100);
    }
    try { localStorage.setItem(KEY, String(scale)); } catch (e) {}
  }

  function init() {
    apply(scale);
    var btn = document.getElementById("font-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        var idx = SCALES.indexOf(scale);
        apply(SCALES[(idx + 1) % SCALES.length]);
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* 12 Aralık 2026 lansmanına dek GitHub Pages üzerinde ← Rehberler bağlantısını GitHub giriş vitrinine yönlendir */
(function(){if(typeof location==="undefined"||!location.hostname.endsWith("github.io"))return;if(Date.now()>=Date.parse("2026-12-12T00:00:00+03:00"))return;var fn=function(){document.querySelectorAll('a[href*="miracbarisusta.com/rehberler"]').forEach(function(a){a.href="https://github.com/hypothermia15#rehberler";});};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fn);else fn();})();
