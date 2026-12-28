/* Ouverture des blocs repliables, bascule de thème en fondu. */
(function () {
  var root = document.documentElement, calme = matchMedia('(prefers-reduced-motion: reduce)');

  /* icône d'onglet : accent du thème en cours */
  var icones = document.querySelectorAll('link[rel="icon"]'), base = icones[0] && icones[0].getAttribute('href').split('favicon')[0];
  var origine = Array.prototype.map.call(icones, function (l) { return [l.getAttribute('href'), l.getAttribute('type')]; });
  function onglet() {
    var sombre = root.getAttribute('data-theme') === 'ardoise';
    icones.forEach(function (l, i) {
      l.setAttribute('href', sombre ? base + 'favicon-nuit.svg?v=2812' : origine[i][0]);
      if (sombre) l.setAttribute('type', 'image/svg+xml'); else if (origine[i][1]) l.setAttribute('type', origine[i][1]); else l.removeAttribute('type');
    });
  }
  onglet(); new MutationObserver(onglet).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  /* le clic est rejoué à l'intérieur d'une transition de vue : toute la page change ensemble */
  var rejoue = false;
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('#mode');
    if (!b || rejoue || calme.matches || !document.startViewTransition) return;
    e.stopPropagation();
    document.startViewTransition(function () {
      root.classList.add('bascule'); rejoue = true; b.click(); rejoue = false;
    }).finished.finally(function () { root.classList.remove('bascule'); });
  }, true);

  document.querySelectorAll('details').forEach(function (d) {
    var s = d.querySelector('summary'), anim;
    s.addEventListener('click', function (e) {
      if (calme.matches || !d.animate) return;
      e.preventDefault();
      var ouvrir = !d.open || d.classList.contains('ferme'), de = d.offsetHeight;
      if (anim) anim.cancel();
      d.open = true; d.classList.toggle('ferme', !ouvrir); d.style.overflow = 'hidden';
      var bords = d.offsetHeight - d.clientHeight, a = ouvrir ? d.offsetHeight : s.offsetHeight + bords;
      anim = d.animate({ height: [de + 'px', a + 'px'] }, { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'forwards' });
      anim.onfinish = function () {
        if (!ouvrir) d.open = false;
        d.classList.remove('ferme'); d.style.overflow = ''; anim.cancel(); anim = null;
      };
    });
  });
})();
