/* Recherche tolérante du dictionnaire (V2) : accents oubliés, majuscules,
   pluriel simple et fautes de frappe légères. Fonctions pures, testables. */
(function (racine) {
  // « Électricité » → « electricite »
  function normaliser(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  // Pluriel simple : « amortisseurs » → « amortisseur », « chevaux » reste tel quel.
  function singulier(m) {
    if (m.length > 4 && /(s|x)$/.test(m)) return m.slice(0, -1);
    return m;
  }
  function mots(t) { return normaliser(t).split(' ').filter(Boolean).map(singulier); }
  // Distance d'édition avec inversion de 2 lettres voisines (Damerau)
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    var d = [];
    for (var i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (var j = 0; j <= b.length; j++) { d[0][j] = j; }
    for (i = 1; i <= a.length; i++) {
      var minLigne = max + 1;
      for (j = 1; j <= b.length; j++) {
        var c = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        if (d[i][j] < minLigne) minLigne = d[i][j];
      }
      if (minLigne > max) return max + 1;
    }
    return d[a.length][b.length];
  }
  // Tolérance : 0 faute sous 4 lettres, 1 faute de 4 à 7 lettres, 2 au-delà.
  function tolerance(m) { return m.length < 4 ? 0 : (m.length < 8 ? 1 : 2); }
  // Un mot cherché correspond-il à un mot du terme ?
  function correspondMot(cherche, mot) {
    if (mot === cherche) return 3;
    if (cherche.length >= 3 && mot.indexOf(cherche) === 0) return 2;      // début de mot : « turb » → turbo
    if (distance(cherche, mot, tolerance(cherche)) <= tolerance(cherche)) return 1;
    return 0;
  }
  // Score d'un terme pour une recherche (0 = ne correspond pas)
  function score(recherche, terme) {
    var q = mots(recherche); if (!q.length) return 0;
    var t = mots(terme);
    var total = 0;
    for (var i = 0; i < q.length; i++) {
      var meilleur = 0;
      for (var k = 0; k < t.length; k++) { var s = correspondMot(q[i], t[k]); if (s > meilleur) meilleur = s; }
      if (!meilleur) return 0;          // chaque mot cherché doit être trouvé
      total += meilleur;
    }
    return total;
  }
  // Recherche dans une liste d'entrées { terme, ... } ; renvoie les meilleures d'abord.
  function chercher(recherche, entrees) {
    var res = [];
    for (var i = 0; i < entrees.length; i++) {
      var s = score(recherche, entrees[i].terme);
      if (s) res.push({ entree: entrees[i], score: s });
    }
    res.sort(function (a, b) { return b.score - a.score || a.entree.terme.localeCompare(b.entree.terme, 'fr'); });
    return res.map(function (r) { return r.entree; });
  }
  var api = { normaliser: normaliser, singulier: singulier, distance: distance, score: score, chercher: chercher };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else racine.Recherche = api;
})(this);
