// Código Fantasma — nivel premium, fase 1 (07/12/2026)
// Brillo de las tarjetas de cristal que sigue al ratón (fase 2: toda la web). Sin dependencias.
(function () {
  if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
  var cards = document.querySelectorAll('#systems .system-card, .feature-card, .step-card, .price-card, .suite-card, .cta-box, .pm-cristal');
  cards.forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
    card.addEventListener('pointerleave', function () {
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '0%');
    });
  });
})();
