/* V2 (essai) — Fiches : aucune barre colorée à l'écran (la bordure de gauche reprend celle du haut). */
(function () {
  if (window.matchMedia && !window.matchMedia('screen').matches) return;
  try {
    document.querySelectorAll('body *').forEach(function (el) {
      var cs = getComputedStyle(el);
      if (parseFloat(cs.borderLeftWidth) >= 3 && cs.borderLeftColor !== cs.borderTopColor) {
        el.style.setProperty('border-left', cs.borderTopWidth + ' ' + cs.borderTopStyle + ' ' + cs.borderTopColor, 'important');
      }
    });
  } catch (e) { /* fiche affichée telle quelle */ }
})();
