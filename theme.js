/* Ouverture des blocs repliables, bascule de thème en fondu, icône d'onglet selon le thème. */
(function () {
  var root = document.documentElement, calme = matchMedia('(prefers-reduced-motion: reduce)');

  var icone = document.querySelector('link[rel="icon"][type="image/svg+xml"]');
  function onglet() {
    if (icone) icone.setAttribute('href', icone.getAttribute('href').replace(/favicon(-nuit)?\.svg/, root.getAttribute('data-theme') === 'ardoise' ? 'favicon-nuit.svg' : 'favicon.svg'));
  }
  new MutationObserver(onglet).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  onglet();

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
