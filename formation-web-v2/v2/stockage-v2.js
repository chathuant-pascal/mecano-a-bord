/* V2 (essai) — Progression rangée à part.
 *
 * La V2 est servie sur le même site que la version actuelle : elles
 * partageraient donc la même mémoire du navigateur (localStorage).
 * Ce petit fichier remplace « localStorage » pour tout le code de la page
 * par une version qui ajoute le préfixe « mab-v2: » à chaque clé.
 * Le code de la formation (quiz, déblocage, licence, pause, progression)
 * reste identique : il lit et écrit les mêmes clés, mais rangées à part.
 *
 * Au moment où la V2 remplacera la version actuelle, il suffira de
 * retirer ce fichier pour retrouver les clés d'origine.
 */
const MAB_PREFIXE_V2 = 'mab-v2:';
// eslint-disable-next-line no-shadow-restricted-names
const localStorage = (function () {
  var vrai = null;
  try { vrai = window.localStorage; } catch (e) { vrai = null; }
  function cles() {
    var liste = [];
    if (!vrai) return liste;
    for (var i = 0; i < vrai.length; i++) {
      var k = vrai.key(i);
      if (k && k.indexOf(MAB_PREFIXE_V2) === 0) liste.push(k.slice(MAB_PREFIXE_V2.length));
    }
    return liste;
  }
  return {
    getItem: function (k) { if (!vrai) return null; return vrai.getItem(MAB_PREFIXE_V2 + k); },
    setItem: function (k, v) { if (!vrai) throw new Error('Stockage indisponible'); vrai.setItem(MAB_PREFIXE_V2 + k, String(v)); },
    removeItem: function (k) { if (vrai) vrai.removeItem(MAB_PREFIXE_V2 + k); },
    clear: function () { cles().forEach(function (k) { vrai.removeItem(MAB_PREFIXE_V2 + k); }); },
    key: function (i) { var l = cles(); return i >= 0 && i < l.length ? l[i] : null; },
    get length() { return cles().length; }
  };
})();
