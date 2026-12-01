// Page affichée dans le site élèves (dans un cadre, avec son propre bouton « ← Retour ») :
// on cache le lien « ← Toutes les simulations » de la page, qui mènerait au site public.
// Ouverte seule (hors cadre), la page ne change pas.
(function () {
  var dansUnCadre;
  try { dansUnCadre = window.self !== window.top; } catch (e) { dansUnCadre = true; }
  if (!dansUnCadre) return;
  function cacher() {
    document.querySelectorAll('a[href^="../"]').forEach(function (a) {
      if (/^\s*←/.test(a.textContent)) a.style.display = "none";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cacher); else cacher();
})();
