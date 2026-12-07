/* VSL Bíblia Organizada por Temas
   O atraso é da VTurb: o delay CTA do player revela tudo com a classe "esconder" no pitch.
   Este script só faz:
   1) Prévia interna: ?liberar=1 mostra a página inteira sem esperar o vídeo.
   2) Leva os parâmetros de rastreio (utm, src, sck, fbclid...) para o checkout.
   3) Um vídeo por vez: tocar um depoimento pausa os outros e a VSL. */
(function () {
  "use strict";
  var qs = new URLSearchParams(location.search);

  if (qs.get("liberar") === "1") {
    // A VTurb grava "display: none !important" nos elementos ao carregar; na prévia, sobrepõe.
    var mostrar = function (el) { el.style.setProperty("display", "block", "important"); };
    document.querySelectorAll(".esconder").forEach(function (el) {
      mostrar(el);
      new MutationObserver(function () {
        if (getComputedStyle(el).display === "none") mostrar(el);
      }).observe(el, { attributes: true, attributeFilter: ["style"] });
    });
  }

  var CHAVES = /^(utm_|src$|sck$|xcod$|fbclid$|gclid$|ttclid$)/;
  document.querySelectorAll(".js-checkout").forEach(function (a) {
    try {
      var url = new URL(a.href);
      qs.forEach(function (v, k) { if (CHAVES.test(k) && !url.searchParams.has(k)) url.searchParams.set(k, v); });
      a.href = url.toString();
    } catch (e) { /* mantém o link original */ }
  });

  var depoimentos = document.querySelectorAll(".depo__video");
  depoimentos.forEach(function (v) {
    v.addEventListener("play", function () {
      depoimentos.forEach(function (o) { if (o !== v) o.pause(); });
      var player = document.querySelector("vturb-smartplayer");
      if (player && typeof player.pause === "function" && !player.paused) player.pause();
    });
  });
})();
