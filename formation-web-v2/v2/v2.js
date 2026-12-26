/* ================================================================
   V2 (essai) — Outils communs de la nouvelle présentation
   - Étapes « Étape X sur N » (Précédent / Suivant, pastilles)
   - Mots du dictionnaire à toucher dans les leçons (feuille en bas)
   - Nouveau Dictionnaire du Garagiste (recherche tolérante, thèmes fermés)
   Aucune logique de quiz, de déblocage, de licence ni de progression ici :
   elle reste celle de index.html, identique à la version actuelle.
================================================================ */
(function () {
  'use strict';

  function echapper(t) {
    return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // ── Mot du dictionnaire à toucher, pour les modèles de leçons ──
  // V2mot("Vidange") ou V2mot("Carter d'huile", "carter")
  window.V2mot = function (terme, texte) {
    return '<button type="button" class="v2-mot" data-terme="' + echapper(terme) + '">' + echapper(texte || terme) + '</button>';
  };

  // ── Étapes ──
  // Structure : <div class="v2-etapes" data-v2-etapes> … <section class="v2-etape"> …
  function montrerEtape(groupe, n) {
    var etapes = groupe.querySelectorAll(':scope > .v2-etape');
    var total = etapes.length;
    n = Math.max(1, Math.min(total, n));
    etapes.forEach(function (e, k) { e.hidden = (k + 1 !== n); });
    var c = groupe.querySelector('.v2-compteur');
    if (c) c.textContent = groupe.classList.contains('v2-etapes-menu') ? (n === 1 ? 'Menu de la leçon — ' + (total - 1) + ' parties' : 'Partie ' + (n - 1) + ' sur ' + (total - 1)) : 'Étape ' + n + ' sur ' + total;
    groupe.querySelectorAll('.v2-pastilles [data-v2-aller]').forEach(function (b) {
      if (+b.getAttribute('data-v2-aller') === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    groupe.setAttribute('data-v2-etape', n);
    var barre = groupe.querySelector('.v2-etapes-barre');
    var haut = (barre || groupe).getBoundingClientRect().top + window.scrollY - 70;
    if (window.scrollY > haut) window.scrollTo(0, haut);
  }
  window.v2MontrerEtape = montrerEtape;

  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-v2-aller], [data-v2-precedent], [data-v2-suivant]');
    if (b) {
      var g = b.closest('[data-v2-etapes]');
      if (!g) return;
      var n = +(g.getAttribute('data-v2-etape') || 1);
      if (b.hasAttribute('data-v2-aller')) n = +b.getAttribute('data-v2-aller');
      else if (b.hasAttribute('data-v2-precedent')) n = n - 1;
      else n = n + 1;
      montrerEtape(g, n);
      return;
    }
    var m = ev.target.closest('.v2-mot');
    if (m) { ouvrirMot(m.getAttribute('data-terme'), m); }
  });

  // ── Recherche d'un terme dans le dictionnaire ──
  function entreesDico() {
    var D = window.DICO; if (!D) return [];
    if (entreesDico.cache) return entreesDico.cache;
    var liste = [];
    D.sections.forEach(function (s) {
      s.mots.forEach(function (m) { liste.push({ terme: m.terme, explication: m.explication, consequence: m.consequence, section: s.titre, entetes: s.entetes }); });
    });
    var vu = {};
    liste.forEach(function (x) { vu[cleTerme(x.terme)] = true; });
    D.index.mots.forEach(function (m) {
      if (!vu[cleTerme(m.terme)]) liste.push({ terme: m.terme, explication: m.definition, type: m.type, section: D.index.titre });
    });
    entreesDico.cache = liste;
    return liste;
  }
  function cleTerme(t) {
    var R = window.Recherche;
    return R ? R.normaliser(t).split(' ').map(R.singulier).join(' ') : String(t).toLowerCase();
  }
  function trouverTerme(terme) {
    var l = entreesDico(), k = cleTerme(terme);
    for (var i = 0; i < l.length; i++) if (cleTerme(l[i].terme) === k) return l[i];
    if (window.Recherche) { var r = window.Recherche.chercher(terme, l); if (r.length) return r[0]; }
    return null;
  }
  window.v2TrouverTerme = trouverTerme;

  // ── Feuille « définition » en bas de l'écran ──
  var dernierBouton = null;
  function feuille() {
    var f = document.getElementById('v2-feuille');
    if (f) return f;
    var voile = document.createElement('div');
    voile.className = 'v2-feuille-voile'; voile.id = 'v2-feuille-voile'; voile.hidden = true;
    f = document.createElement('section');
    f.className = 'v2-feuille v2'; f.id = 'v2-feuille'; f.hidden = true;
    f.setAttribute('role', 'dialog'); f.setAttribute('aria-modal', 'true'); f.setAttribute('aria-labelledby', 'v2-feuille-titre');
    f.innerHTML = '<div class="v2-haut"><h2 id="v2-feuille-titre"></h2>' +
      '<button type="button" class="v2-bouton v2-fermer" id="v2-feuille-fermer">✕ Fermer</button></div>' +
      '<p id="v2-feuille-texte"></p><dl id="v2-feuille-plus"></dl>' +
      '<p><button type="button" class="v2-bouton" id="v2-feuille-dico">Ouvrir le dictionnaire complet</button></p>';
    document.body.appendChild(voile); document.body.appendChild(f);
    voile.addEventListener('click', fermerMot);
    f.querySelector('#v2-feuille-fermer').addEventListener('click', fermerMot);
    f.querySelector('#v2-feuille-dico').addEventListener('click', function () {
      var t = document.getElementById('v2-feuille-titre').textContent;
      fermerMot();
      try {
        if (typeof window.afficherSection === 'function') {
          var ouvert = window.afficherSection('module7');
          if (ouvert !== false) setTimeout(function () { var q = document.getElementById('v2-dict-q'); if (q) { q.value = t; q.dispatchEvent(new Event('input')); q.focus(); } }, 60);
        }
      } catch (e) { /* le dictionnaire reste accessible par le sommaire */ }
    });
    return f;
  }
  function ouvrirMot(terme, bouton) {
    var x = trouverTerme(terme);
    var f = feuille();
    f.querySelector('#v2-feuille-titre').textContent = x ? x.terme : terme;
    f.querySelector('#v2-feuille-texte').textContent = x ? x.explication : 'Ce mot n\'est pas encore dans le dictionnaire.';
    var plus = '';
    if (x && x.consequence) plus += '<dt>' + echapper((x.entetes || window.DICO.colonnes)[2]) + '</dt><dd>' + echapper(x.consequence) + '</dd>';
    if (x && x.type) plus += '<dt>' + echapper(window.DICO.index.colonnes[2]) + '</dt><dd>' + echapper(x.type) + '</dd>';
    if (x) plus += '<dt>Thème</dt><dd>' + echapper(x.section) + '</dd>';
    f.querySelector('#v2-feuille-plus').innerHTML = plus;
    // Le dictionnaire peut être encore verrouillé (Module 7) : le bouton reste, la formation affichera son écran rassurant.
    f.hidden = false; document.getElementById('v2-feuille-voile').hidden = false;
    dernierBouton = bouton || null;
    f.querySelector('#v2-feuille-fermer').focus();
  }
  function fermerMot() {
    var f = document.getElementById('v2-feuille'); if (!f || f.hidden) return;
    f.hidden = true; document.getElementById('v2-feuille-voile').hidden = true;
    if (dernierBouton) { try { dernierBouton.focus(); } catch (e) {} }
  }
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') fermerMot(); });
  window.v2OuvrirMot = ouvrirMot;

  // ================================================================
  // DICTIONNAIRE DU GARAGISTE — Je cherche
  // Remplace l'affichage (bonusDictContenu / dictInitSearch) de la
  // version actuelle. Le quiz du Module 7, plus bas dans la page, est inchangé.
  // ================================================================
  function carteMot(m) {
    var plus = '', col = m.entetes || window.DICO.colonnes;
    if (m.consequence) plus += '<dt>' + echapper(col[2]) + '</dt><dd>' + echapper(m.consequence) + '</dd>';
    if (m.type) plus += '<dt>' + echapper(window.DICO.index.colonnes[2]) + '</dt><dd>' + echapper(m.type) + '</dd>';
    plus += '<dt>Thème</dt><dd class="v2-source">' + echapper(m.section) + '</dd>';
    return '<details class="v2-plus v2-mot-dico"><summary><span><b>' + echapper(m.terme) + '</b> — ' + echapper(m.explication) + '</span></summary>' +
      '<div class="v2-contenu"><dl>' + plus + '</dl></div></details>';
  }

  function dictionnaireV2() {
    var D = window.DICO;
    if (!D) return '<p>Le dictionnaire n\'a pas pu être chargé. Recharge la page.</p>';
    var h = '<div class="v2">';
    h += '<span class="v2-famille">🔎 Je cherche</span>';
    // Le badge, le titre, la citation et l'image restent ceux de l'en-tête du Module 7 (inchangés, visibles dès l'ouverture).
    h += '<div class="v2-recherche"><label for="v2-dict-q">Cherche un mot</label><div class="v2-champ">' +
      '<input id="v2-dict-q" type="search" placeholder="ex : turbo, ABS, FAP" autocomplete="off" enterkeyhint="search" aria-describedby="v2-dict-info">' +
      '<button type="button" class="v2-bouton" id="v2-dict-effacer" aria-label="Effacer la recherche">✕</button></div>' +
      '<p class="v2-info-recherche" id="v2-dict-info" aria-live="polite">Tu peux faire une petite faute ou oublier les accents.</p></div>';
    h += '<div id="v2-dict-resultats"></div>';

    // Mots du quiz du Module 7 : définitions toujours visibles
    var quiz = (D.quiz || []).map(function (x) { return trouverTerme(x.chercher); }).filter(Boolean);
    h += '<h3>Les mots du quiz du Module 7</h3>';
    h += '<div class="v2-carte"><ul class="v2-liste puces">' + quiz.map(function (m) {
      return '<li><div><p><b>' + echapper(m.terme) + '</b> — ' + echapper(m.explication) + '</p></div></li>';
    }).join('') + '</ul></div>';

    h += '<details class="v2-plus"><summary>À quoi sert ce dictionnaire ?</summary><div class="v2-contenu">' +
      D.intro.map(function (t) { return '<p>' + echapper(t) + '</p>'; }).join('') +
      '<p class="v2-source">Titres de l\'ancien sommaire : 🔹 PARTIE 1 — MOTEUR THERMIQUE · 🔹 PARTIE 2 — HYBRIDE &amp; ÉLECTRIQUE · ' + echapper(D.sommaireTitres.join(' · ')) + '</p></div></details>';

    h += '<h3>Les thèmes</h3>';
    // Consignes de sécurité des hybrides et électriques : toujours visibles, réunies dans une seule carte
    h += '<div class="v2-carte v2-alerte"><span class="v2-etiquette">🚨 Hybrides et électriques : consignes de sécurité</span>' +
      '<p>' + echapper(D.alertePartie2) + '</p>' +
      '<p><strong>' + echapper(D.alerteSection15.titre.replace('⚠️ ', '')) + ' :</strong> ' + echapper(D.alerteSection15.texte) + '</p>' +
      '<p><strong>Voyants rouges :</strong> ' + echapper(D.legendeSection16) + '</p></div>';
    [1, 2].forEach(function (p) {
      var sections = D.sections.filter(function (s) { return s.partie === p; });
      var nbMots = sections.reduce(function (n, s) { return n + s.mots.length; }, 0);
      h += '<details class="v2-plus"><summary>' + echapper(D.parties[p]) + '<span class="v2-compte">' + sections.length + ' thèmes · ' + nbMots + ' mots</span></summary><div class="v2-contenu">';
      if (p === 2) {
        h += '<details class="v2-plus"><summary>À propos de cette partie</summary><div class="v2-contenu"><p>' + echapper(D.introPartie2) + '</p>' +
          D.notesPartie2.map(function (t) { return '<p>' + echapper(t) + '</p>'; }).join('') + '</div></details>';
      }
      sections.forEach(function (s) {
        h += '<details class="v2-plus"><summary>' + echapper(s.titre) + '<span class="v2-compte">' + s.mots.length + ' mots</span></summary><div class="v2-contenu">' +
          '<p class="v2-source">Colonnes d\'origine : ' + echapper(s.entetes.join(' · ')) + '</p>' +
          s.mots.map(function (m) { return carteMot({ terme: m.terme, explication: m.explication, consequence: m.consequence, section: s.titre, entetes: s.entetes }); }).join('') +
          '</div></details>';
      });
      h += '</div></details>';
    });
    h += '<details class="v2-plus"><summary>' + echapper(D.section18.titre) + '</summary><div class="v2-contenu">' +
      D.section18.types.map(function (t) { return '<p>' + echapper(t) + '</p>'; }).join('') +
      '<ol class="v2-liste">' + D.section18.reflexes.map(function (t) { return '<li><div><p>' + echapper(t) + '</p></div></li>'; }).join('') + '</ol></div></details>';
    h += '<details class="v2-plus"><summary>' + echapper(D.index.titre) + '<span class="v2-compte">' + D.index.mots.length + ' mots</span></summary><div class="v2-contenu">' +
      '<p>' + echapper(D.index.consigne) + '</p><p class="v2-source">Colonnes d\'origine : ' + echapper(D.index.colonnes.join(' · ')) + '</p>' +
      D.index.mots.map(function (m) { return carteMot({ terme: m.terme, explication: m.definition, type: m.type, section: D.index.titre }); }).join('') + '</div></details>';
    h += '<details class="v2-plus"><summary>Le mot de Pascal</summary><div class="v2-contenu">' +
      D.fin.map(function (t) { return '<p>' + echapper(t) + '</p>'; }).join('') + '</div></details>';
    h += '</div>';
    return h;
  }

  function dictionnaireV2Init() {
    var champ = document.getElementById('v2-dict-q');
    if (!champ || champ.dataset.pret) return;
    champ.dataset.pret = '1';
    var zone = document.getElementById('v2-dict-resultats'), info = document.getElementById('v2-dict-info');
    function lancer() {
      var q = champ.value.trim();
      if (!q) { zone.innerHTML = ''; info.textContent = 'Tu peux faire une petite faute ou oublier les accents.'; return; }
      var r = [];
      try { r = window.Recherche.chercher(q, entreesDico()).slice(0, 30); } catch (e) { r = []; }
      info.textContent = r.length ? (r.length + (r.length > 1 ? ' mots trouvés' : ' mot trouvé')) : 'Aucun mot trouvé. Essaie un autre mot, ou ouvre un thème ci-dessous.';
      zone.innerHTML = r.map(carteMot).join('');
    }
    champ.addEventListener('input', lancer);
    document.getElementById('v2-dict-effacer').addEventListener('click', function () { champ.value = ''; lancer(); champ.focus(); });
  }

  // Remplace l'affichage du dictionnaire de la version actuelle (même appel, même endroit).
  window.bonusDictContenu = dictionnaireV2;
  window.dictInitSearch = dictionnaireV2Init;
  window.v2Dictionnaire = { contenu: dictionnaireV2, init: dictionnaireV2Init, entrees: entreesDico };

  // ================================================================
  // RAPPEL DU MODULE en haut des leçons
  // Reprend l'image, le badge et le titre de l'en-tête du module
  // (lus dans la page : toujours identiques à l'en-tête).
  // ================================================================
  window.V2rappel = function (idSection) {
    var sec = document.getElementById(idSection);
    if (!sec) return '';
    var entete = sec.querySelector('.module-page-header, .bonus-header');
    var img = sec.querySelector('.module-hero-img');
    var badge = entete && entete.querySelector('.badge-module');
    var titre = entete && entete.querySelector('h1');
    return '<div class="v2-rappel">' +
      (img ? '<img src="' + echapper(img.getAttribute('src')) + '" alt="" aria-hidden="true">' : '') +
      '<div class="v2-rappel-texte">' + (badge ? '<span class="v2-rappel-badge">' + echapper(badge.textContent.trim()) + '</span>' : '') +
      (titre ? '<span class="v2-rappel-titre">' + echapper(titre.textContent.trim()) + '</span>' : '') + '</div></div>';
  };

  // ================================================================
  // VISIONNEUSE dans la page : photo agrandie, vidéo, fiche PDF.
  // Rien ne s'ouvre dans une nouvelle fenêtre ; un bouton « Fermer » bien visible.
  // ================================================================
  var retourFocus = null;
  function visionneuse() {
    var v = document.getElementById('v2-visionneuse');
    if (v) return v;
    v = document.createElement('div');
    v.id = 'v2-visionneuse'; v.className = 'v2-visionneuse'; v.hidden = true;
    v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-labelledby', 'v2-vis-titre');
    v.innerHTML = '<div class="v2-vis-barre"><p id="v2-vis-titre"></p>' +
      '<button type="button" class="v2-bouton plein v2-fermer" id="v2-vis-fermer">✕ Fermer</button></div>' +
      '<div class="v2-vis-contenu" id="v2-vis-contenu"></div>';
    document.body.appendChild(v);
    v.querySelector('#v2-vis-fermer').addEventListener('click', fermerVisionneuse);
    v.querySelector('#v2-vis-contenu').addEventListener('click', function (ev) { if (ev.target === this) fermerVisionneuse(); });
    return v;
  }
  function ouvrirVisionneuse(type, src, titre, declencheur) {
    var v = visionneuse(), zone = v.querySelector('#v2-vis-contenu');
    v.querySelector('#v2-vis-titre').textContent = titre || '';
    v.setAttribute('data-type', type);
    if (type === 'image') {
      zone.innerHTML = '<img src="' + echapper(src) + '" alt="' + echapper(titre || '') + '">';
    } else if (type === 'video') {
      if (navigator.onLine === false) {
        zone.innerHTML = '<p class="v2-vis-message">La vidéo a besoin d\'internet. Vérifie ta connexion, puis touche à nouveau « Voir la vidéo ».</p>';
      } else {
        zone.innerHTML = '<iframe src="' + echapper(src) + '" title="' + echapper(titre || 'Vidéo') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      }
    } else {
      zone.innerHTML = '<iframe src="' + echapper(src) + '" title="' + echapper(titre || 'Fiche') + '"></iframe>';
    }
    retourFocus = declencheur || null;
    v.hidden = false;
    document.documentElement.classList.add('v2-sans-defilement');
    v.querySelector('#v2-vis-fermer').focus();
  }
  function fermerVisionneuse() {
    var v = document.getElementById('v2-visionneuse');
    if (!v || v.hidden) return;
    v.hidden = true;
    v.querySelector('#v2-vis-contenu').innerHTML = '';   // arrête la vidéo
    document.documentElement.classList.remove('v2-sans-defilement');
    if (retourFocus) { try { retourFocus.focus(); } catch (e) {} }
  }
  window.v2Visionneuse = { ouvrir: ouvrirVisionneuse, fermer: fermerVisionneuse };
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') fermerVisionneuse(); });

  // Bouton vidéo (dans les leçons) : V2video('https://www.youtube.com/embed/…', 'Titre')
  window.V2video = function (src, titre) {
    return '<button type="button" class="v2-video-bouton" data-v2-video="' + echapper(src) + '" data-v2-titre="' + echapper(titre) + '">' +
      '<span class="v2-video-icone" aria-hidden="true">▶</span><span><strong>Voir la vidéo</strong><br>' + echapper(titre.replace(/^Vidéo\s*:\s*/, '')) + '</span></button>';
  };
  // Les vidéos encore intégrées dans la page (leçons pas encore refaites) deviennent le même bouton.
  function convertirVideos(racine) {
    (racine || document).querySelectorAll('.section-page iframe[src*="youtube.com/embed"], .section-page iframe[src*="youtube-nocookie.com/embed"]').forEach(function (f) {
      if (f.closest('#v2-visionneuse')) return;
      var bloc = f.closest('.formation-video-block') || f;
      var tmp = document.createElement('div');
      tmp.innerHTML = window.V2video(f.getAttribute('src'), f.getAttribute('title') || 'Vidéo');
      bloc.parentNode.replaceChild(tmp.firstChild, bloc);
    });
  }
  window.v2ConvertirVideos = convertirVideos;
  function surveiller() {
    convertirVideos(document);
    try {
      new MutationObserver(function (liste) {
        for (var i = 0; i < liste.length; i++) { if (liste[i].addedNodes.length) { convertirVideos(document); break; } }
      }).observe(document.body, { childList: true, subtree: true });
    } catch (e) { /* navigateur ancien : les vidéos restent intégrées */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', surveiller); else surveiller();

  document.addEventListener('click', function (ev) {
    // Vidéo
    var vb = ev.target.closest('[data-v2-video]');
    if (vb) { ev.preventDefault(); ouvrirVisionneuse('video', vb.getAttribute('data-v2-video'), vb.getAttribute('data-v2-titre'), vb); return; }
    // Fiche PDF de la formation (même site) : affichée dans la page
    var a = ev.target.closest('a[href]');
    if (a && /(^|\/)(assets\/pdfs|fiches)\/[^/]+\.html$/.test(a.getAttribute('href'))) {
      ev.preventDefault();
      ouvrirVisionneuse('page', a.getAttribute('href'), a.textContent.replace(/^[⬇\s]+/, '').trim(), a);
      return;
    }
    // Photo agrandie (photos des leçons et des modules ; ni logos, ni images dans un bouton ou un lien)
    var img = ev.target.closest('img');
    if (img && img.closest('.section-page') && !img.closest('a, button, .v2-rappel, .v2-visionneuse') &&
        !img.classList.contains('sommaire-logo-img') && !img.classList.contains('nav-logo-img')) {
      ouvrirVisionneuse('image', img.currentSrc || img.src, img.alt, img);
    }
  });
})();
