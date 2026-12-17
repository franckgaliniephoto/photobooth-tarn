/* La Borne à Selfie – script commun à toutes les pages.
   Servi depuis le site pour respecter la politique de sécurité (CSP : script-src 'self'). */
(function () {
  document.documentElement.classList.add('js');

  // Année dynamique du pied de page
  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  // Apparition douce des blocs au défilement (désactivée si « réduire les animations »)
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
})();
