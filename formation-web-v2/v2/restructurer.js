/* ================================================================
   V2 (essai) — Nouvelle présentation automatique des leçons
   Pour chaque leçon (modules, panneaux des Modules 4 et 6, bonus) :
   - rappel du module (image réduite de l'en-tête) + famille (Je fais…)
   - découpage en petites étapes « Étape X sur N » (ou menu pour 3.1 / 3.2)
   - 5 encadrés au plus par étape, tableaux longs coupés par paquets
   - paragraphes longs : 1re phrase visible, la suite dans « Comprendre pourquoi »
   - consignes de sécurité et réponses des quiz jamais repliées
   - texte 16 px minimum, aucune barre colorée, zones tactiles ≥ 48 px
   - mots du dictionnaire à toucher
   AUCUN texte n'est supprimé ni modifié : les éléments sont seulement
   déplacés ou regroupés. Les quiz, le déblocage, la licence et la
   progression (index.html) ne sont pas touchés.
================================================================ */
(function () {
  'use strict';

  var BUDGET_MOTS = 220, BUDGET_BOITES = 5, LIGNES_PAR_PAQUET = 4, MOTS_PARAGRAPHE_LONG = 45;
  var LECONS_MENU = ['3.1', '3.2'];          // découpées en petites pages avec un menu
  var FAMILLES = [
    [/\b4\.(1|2[a-f])\b|\b2\.2\b|\b3\.2\b|\b5\.3\b|\b5\.6\b|\b6\.6\b|Fiche Personnelle|^Bonus #(1|3)\b/, '🔧 Je fais'],
    [/\b4\.3\b|\b4\.6\b|\b5\.5\b|^Bonus #6\b/, '🚨 Je réagis'],
  ];
  var MODELES = ['panel-4-2a', 'panel-4-3', 'panel-4-4'];   // déjà refaits à la main (lecons-module4.js)

  function mots(t) { return (t || '').replace(/[^\p{L}\p{N}'’-]+/gu, ' ').trim().split(/\s+/).filter(Boolean).length; }
  function norm(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim(); }
  function famille(titre) {
    for (var i = 0; i < FAMILLES.length; i++) if (FAMILLES[i][0].test(titre)) return FAMILLES[i][1];
    return '💡 Je comprends';
  }
  function numeroLecon(titre) { var m = /(\d\.\d+[a-g]?)\s+—/.exec(titre || ''); return m ? m[1] : ''; }

  // ── Sécurité et réponses des quiz : jamais repliées ──
  var RE_SECURITE = /🚨|⛔|☠|\bNE\s+(JAMAIS|PAS)\b|\bJAMAIS\b|\bsécurité\b|\bARRÊT IMMÉDIAT\b|\bbrûlure|\bélectrocution|\bmortel/;
  function estProtege(el) {
    if (el.hasAttribute && (el.hasAttribute('data-v2-quiz') || el.querySelector && el.querySelector('[data-v2-quiz]'))) return true;
    return RE_SECURITE.test(el.textContent || '');
  }
  // Repère dans un module le passage qui contient la réponse de chaque question du quiz
  var VIDES = ' les des une un le la de du et en au aux pour par sur avec sans que qui est sont ton ta tes son sa ses il elle on ce cette ces dans plus ne pas ou a l d '.split(' ');
  function motsCles(t) { var l = norm(t).split(' ').filter(function (m) { return m.length > 2 && VIDES.indexOf(m) === -1; }); return l.length ? l : norm(t).split(' ').filter(Boolean); }
  function marquerReponsesQuiz(section) {
    var ids = { module0: 'm0', module1: 'e1', module2: 'e2', module3: 'e3', module4: 'e4', module5: 'e5', module6: 'e6', module7: 'm7' };
    var qz = window.quizzesModules && window.quizzesModules[ids[section.id]];
    if (!qz) return [];
    var blocs = [].slice.call(section.querySelectorAll('p, li, td, tr, .bloc-solution, .bloc-probleme, .regle-texte, .regle-detail, div'))
      .filter(function (b) { return !b.closest('.quiz-module-bloc') && b.textContent.trim() && (b.tagName === 'TR' || !b.querySelector('p, li, td, div, table')); });
    var resultats = [];
    qz.questions.forEach(function (q, k) {
      var rep = motsCles(q.options[q.correcte]), ques = motsCles(q.texte), meilleur = null, score = 0;
      blocs.forEach(function (b) {
        var t = ' ' + norm(b.textContent) + ' ';
        var r = rep.filter(function (m) { return t.indexOf(' ' + m) !== -1; }).length / Math.max(1, rep.length);
        var s = ques.filter(function (m) { return t.indexOf(' ' + m) !== -1; }).length / Math.max(1, ques.length);
        var total = r * 2 + s;
        if (r >= 0.5 || (r >= 0.25 && s >= 0.4)) {
          b.setAttribute('data-v2-quiz', String(k + 1));          // tous les passages proches restent visibles
          if (total > score) { score = total; meilleur = b; }
        }
      });
      if (meilleur) meilleur.setAttribute('data-v2-quiz', String(k + 1));
      resultats.push({ question: q.texte, reponse: q.options[q.correcte], trouve: !!meilleur, passage: meilleur ? meilleur.textContent.trim().slice(0, 140) : null });
    });
    return resultats;
  }
  window.v2ReponsesQuiz = {};

  // ── Encadrés : un élément avec fond ou bordure visibles ──
  function estBoite(el) {
    if (!(el instanceof HTMLElement)) return false;
    if (/^(TABLE|DETAILS|IMG|IFRAME|BUTTON|H[1-6]|INPUT|SELECT|TEXTAREA|SPAN|STRONG|EM|A|BR)$/.test(el.tagName)) return el.tagName === 'TABLE';
    var cl = el.className || '';
    if (/(bloc-[a-z-]+|bc-etape|v2-carte|encadre-[a-z-]+|question-carte|phrase-cle)/.test(cl)) return true;
    var cs = getComputedStyle(el);
    var fond = cs.backgroundColor, transparent = /rgba\(0, 0, 0, 0\)|transparent/.test(fond);
    var bord = parseFloat(cs.borderTopWidth) > 0 && parseFloat(cs.borderBottomWidth) > 0;
    if (bord) return true;
    if (transparent) return false;
    var p = el.parentElement;
    while (p) { var b = getComputedStyle(p).backgroundColor; if (!/rgba\(0, 0, 0, 0\)|transparent/.test(b)) return b !== fond; p = p.parentElement; }
    return true;
  }
  function compterBoites(el) {
    if (!(el instanceof HTMLElement)) return 0;
    if (el.tagName === 'TABLE') return Math.max(1, el.querySelectorAll('tbody tr').length);
    if (estBoite(el)) return 1;
    var n = 0; [].forEach.call(el.children, function (c) { n += compterBoites(c); }); return n;
  }

  // ── Grilles de cartes : aplaties pour pouvoir répartir les cartes ──
  function estGrille(el) {
    if (!(el instanceof HTMLElement) || el.tagName !== 'DIV' || estBoite(el)) return false;
    var s = (el.getAttribute('style') || '') + ' ' + (el.className || '');
    var enfantsBoites = [].filter.call(el.children, estBoite).length;
    return (/display\s*:\s*(grid|flex)/.test(s) || el.children.length >= 3) && enfantsBoites >= 3 && enfantsBoites >= el.children.length - 1;
  }

  // ── Tableau long : coupé en paquets de lignes (même en-tête) ──
  function couperTableau(tab) {
    var corps = tab.tBodies[0]; if (!corps) return [tab];
    var lignes = [].slice.call(corps.rows);
    if (lignes.length <= LIGNES_PAR_PAQUET) return [tab];
    var paquets = [];
    for (var i = 0; i < lignes.length; i += LIGNES_PAR_PAQUET) {
      var t = tab.cloneNode(false);
      if (tab.tHead) t.appendChild(tab.tHead.cloneNode(true));
      var b = corps.cloneNode(false);
      lignes.slice(i, i + LIGNES_PAR_PAQUET).forEach(function (l) { b.appendChild(l); });
      t.appendChild(b); t.setAttribute('data-v2-paquet', (i / LIGNES_PAR_PAQUET + 1) + '/' + Math.ceil(lignes.length / LIGNES_PAR_PAQUET));
      paquets.push(t);
    }
    return paquets;
  }

  // ── Paragraphe long : 1re phrase visible, la suite dans « Comprendre pourquoi » ──
  function raccourcir(el) {
    if (!(el instanceof HTMLElement) || estProtege(el)) return;
    if (!/^(P|DIV|LI|SPAN)$/.test(el.tagName) || el.querySelector('p, div, ul, ol, table, img, iframe, input, button, details, h3, h4')) return;
    var texte = el.textContent;
    if (mots(texte) < MOTS_PARAGRAPHE_LONG) return;
    var m = /^[\s\S]{25,}?[.!?…](?=\s+["«A-ZÀ-ÖØ-Þ0-9])/.exec(texte);
    if (!m || mots(texte.slice(m[0].length)) < 20) return;
    // trouve la position dans les nœuds texte
    var reste = m[0].length, w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), n, debut = null;
    while ((n = w.nextNode())) { if (reste <= n.textContent.length) { debut = { n: n, o: reste }; break; } reste -= n.textContent.length; }
    if (!debut) return;
    var r = document.createRange(); r.setStart(debut.n, debut.o); r.setEnd(el, el.childNodes.length);
    var suite = r.extractContents();
    var d = document.createElement('details'); d.className = 'v2-plus v2-plus-court';
    d.innerHTML = '<summary>Comprendre pourquoi</summary><div class="v2-contenu"></div>';
    var p = document.createElement(el.tagName === 'LI' ? 'span' : 'p'); p.appendChild(suite); d.lastChild.appendChild(p);
    el.appendChild(d);
  }

  // ── Mots du dictionnaire ──
  var TERMES = null;
  var EXCLUS = /^(Réservoir|Moteur thermique|Moteur électrique|Batterie 12V|Basse tension|Tension haute|Planification de charge|Panneau de commande|Commodo|Borne publique|Calandre|Régénération|Câble de recharge|Huile moteur|Rodage)$/i;
  function termes() {
    if (TERMES) return TERMES;
    TERMES = [];
    var D = window.DICO; if (!D) return TERMES;
    var vus = {};
    function ajouter(base, terme) {
      base = base.trim(); if (!base || vus[base.toLowerCase()] || EXCLUS.test(base)) return;
      var sigle = /^[A-Z0-9]{2,5}$/.test(base);
      if (!sigle && base.length < 5) return;
      vus[base.toLowerCase()] = true;
      var radical = base.replace(/[sx]$/i, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
      TERMES.push({ terme: terme, re: new RegExp('(^|[^\\p{L}])(' + radical + (sigle ? '' : '(?:s|x|es)?') + ')(?![\\p{L}])', sigle ? 'u' : 'iu') });
    }
    D.sections.forEach(function (s) {
      if ([11, 16, 17].indexOf(s.numero) !== -1) return;
      s.mots.forEach(function (m) {
        var t = m.terme;
        ajouter(t.split(/\s+\(|\s+—\s+|\s+\/\s+/)[0], t);
        var par = /\(([^)]{2,20})\)/.exec(t); if (par && !/\d/.test(par[1])) ajouter(par[1].split(/\s*\/\s*/)[0], t);
      });
    });
    TERMES.sort(function (a, b) { return b.re.source.length - a.re.source.length; });
    return TERMES;
  }
  function lierMots(racine) {
    var deja = {}, n0 = 0;
    var w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, { acceptNode: function (n) {
      var p = n.parentElement;
      if (p && /flex|grid/.test(getComputedStyle(p).display)) return NodeFilter.FILTER_REJECT;   // texte posé dans une ligne flexible : ne pas le couper
      if (!p || !n.textContent.trim() || p.closest('h1, h2, h3, h4, button, a, summary, label, input, select, textarea, th, .v2-rappel, .v2-famille, .v2-mot, .quiz-module-bloc, .v2-etapes-barre, .liste-num, [data-v2-quiz]')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    } });
    var noeuds = []; while (w.nextNode()) noeuds.push(w.currentNode);
    noeuds.forEach(function (n) {
      if (n0 >= 10) return;
      termes().some(function (x) {
        if (deja[x.terme]) return false;
        var m = x.re.exec(n.textContent); if (!m) return false;
        var debut = m.index + m[1].length, fin = debut + m[2].length;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'v2-mot'; b.setAttribute('data-terme', x.terme); b.textContent = m[2];
        var apres = n.splitText(debut); apres.textContent = apres.textContent.slice(m[2].length);
        n.parentNode.insertBefore(b, apres);
        deja[x.terme] = true; n0++;
        return true;
      });
    });
    return n0;
  }

  // ── Mise en forme : 16 px minimum, pas de barre colorée, zones tactiles ──
  function normaliser(racine) {
    racine.querySelectorAll('*').forEach(function (el) {
      if (el.closest('svg, .quiz-module-bloc')) return;
      var cs = getComputedStyle(el);
      if (parseFloat(cs.fontSize) < 16 && el.textContent.trim()) el.style.fontSize = '16px';
      var bl = parseFloat(cs.borderLeftWidth);
      if (bl >= 3 && cs.borderLeftColor !== cs.borderTopColor) { el.style.borderLeftWidth = cs.borderTopWidth || '1px'; el.style.borderLeftColor = cs.borderTopColor; el.style.borderLeftStyle = cs.borderTopStyle; }
      else if (bl >= 3 && parseFloat(cs.borderTopWidth) < 1) { el.style.borderLeft = '0'; if (parseFloat(cs.paddingLeft) > 18) el.style.paddingLeft = '0'; }
      // Traits de séparation colorés : passés en gris (aucune barre colorée)
      if (!el.textContent.trim() && !el.querySelector('img, iframe, input') && (parseFloat(cs.borderTopWidth) >= 2 || parseFloat(cs.borderBottomWidth) >= 2) && el.getBoundingClientRect().height <= 6) {
        el.style.borderTopColor = '#333333'; el.style.borderBottomColor = '#333333'; el.style.borderTopWidth = '1px';
      }
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && !/checkbox|radio|hidden/.test(el.type)) { el.style.minHeight = '48px'; }
      if (/^(BUTTON|A)$/.test(el.tagName) && !el.classList.contains('v2-mot')) {
        var r = el.getBoundingClientRect(); if (r.height && r.height < 48 && cs.display !== 'inline') el.style.minHeight = '48px';
        if (el.tagName === 'A' && cs.display === 'inline' && el.closest('p, li')) { /* lien dans une phrase : laissé en ligne */ }
      }
    });
  }

  // ── Étapes ──
  function barre(titres) {
    return '<div class="v2-etapes-barre"><div class="v2-compteur" aria-live="polite">Étape 1 sur ' + titres.length + '</div>' +
      '<div class="v2-pastilles">' + titres.map(function (t, k) {
        return '<button type="button" data-v2-aller="' + (k + 1) + '"' + (k === 0 ? ' aria-current="step"' : '') + ' aria-label="Étape ' + (k + 1) + (t ? ' : ' + t.replace(/"/g, '') : '') + '"><span class="v2-pastille-num">' + (k + 1) + '</span>' +
          (t ? '<span class="v2-pastille-nom">' + t.replace(/</g, '&lt;') + '</span>' : '') + '</button>';
      }).join('') + '</div></div>';
  }
  function suite(n, total, titreSuivant) {
    var d = document.createElement('div'); d.className = 'v2-suite';
    d.innerHTML = (n > 1 ? '<button type="button" class="v2-bouton" data-v2-precedent>← Précédent</button>' : '') +
      (n < total ? '<button type="button" class="v2-bouton plein" data-v2-suivant>' + (titreSuivant ? 'Suite : ' + titreSuivant.replace(/</g, '&lt;') : 'Suivant') + ' →</button>' : '');
    return d;
  }
  function etiquette(unites) {
    for (var i = 0; i < unites.length; i++) {
      var u = unites[i];
      var h = /^H[3-4]$/.test(u.tagName) ? u : (u.querySelector && u.querySelector('h3, h4'));
      if (h && h.textContent.trim()) {
        var t = h.textContent.replace(/[\u{1F000}-\u{1FFFF}☀-➿️]/gu, '').replace(/^\s*[\d.]+\s*[—-]?\s*/, '').trim();
        var m = t.split(/\s+/).filter(function (x) { return /[\p{L}]{3,}/u.test(x); })[0] || '';
        return m.replace(/[:—–,;.&-]+$/, '');
      }
    }
    return '';
  }

  // Longueur d'un élément : ses mots + 35 par photo (une photo prend la place d'un paragraphe)
  function poidsMots(u) {
    var n = mots(u.textContent || '');
    if (u.querySelectorAll) n += 35 * [].filter.call(u.tagName === 'IMG' ? [u] : u.querySelectorAll('img'), function (i) { return !i.closest('.v2-rappel'); }).length;
    else if (u.tagName === 'IMG') n += 35;
    if (u.querySelectorAll) n += 20 * (u.tagName === 'TR' ? 1 : u.querySelectorAll('tbody tr').length);   // une ligne de tableau = une carte sur téléphone
    return n;
  }
  function estTitre(u) { return u instanceof HTMLElement && (/^H[2-4]$/.test(u.tagName) || u.classList.contains('zone-section-titre')); }
  function decouper(lecon, corps, menu) {
    // Unités = éléments de premier niveau ; les grilles de cartes et les tableaux longs sont répartis.
    var unites = [];
    // Bloc neutre trop gros (sans fond ni bordure) : ouvert pour répartir son contenu
    function deplier(conteneur) {
      [].slice.call(conteneur.childNodes).forEach(function (c) {
        if (c instanceof HTMLElement && c.tagName === 'DIV' && !c.id && c.children.length >= 2 &&
            (!estBoite(c) || mots(c.textContent) > 2 * BUDGET_MOTS || [].filter.call(c.children, estBoite).length >= 3) &&
            !c.querySelector('input, select, textarea') && (compterBoites(c) > BUDGET_BOITES || mots(c.textContent) > BUDGET_MOTS)) {
          deplier(c);
          while (c.firstChild) conteneur.insertBefore(c.firstChild, c);
          c.remove();
        }
      });
    }
    deplier(corps);
    [].slice.call(corps.childNodes).forEach(function (n) {
      if (n.nodeType === 3 && !n.textContent.trim()) return;
      if (n.nodeType === 8) return;
      if (n.nodeType === 3) { var p = document.createElement('p'); p.appendChild(n); n = p; }
      if (estGrille(n)) { [].slice.call(n.children).forEach(function (c) { n.parentNode.insertBefore(c, n); unites.push(c); }); n.remove(); return; }
      if (n.tagName === 'TABLE') { couperTableau(n).forEach(function (t) { unites.push(t); }); return; }
      if (n instanceof HTMLElement && n.querySelector('table') && n.querySelectorAll('table').length === 1 && !estBoite(n)) {
        var tab = n.querySelector('table');
        var morceaux = couperTableau(tab);
        if (morceaux.length > 1) { var av = [].slice.call(n.childNodes); unites.push(n); av.forEach(function () {}); tab.replaceWith(morceaux[0]); for (var k = 1; k < morceaux.length; k++) { var cl = n.cloneNode(false); cl.appendChild(morceaux[k]); unites.push(cl); } return; }
      }
      unites.push(n);
    });
    var etapes = [], cur = [], m = 0, b = 0;
    function fermer() { if (cur.length) etapes.push(cur); cur = []; m = 0; b = 0; }
    unites.forEach(function (u, i) {
      var um = poidsMots(u), ub = compterBoites(u), titre = estTitre(u);
      var grandTitre = u instanceof HTMLElement && u.classList.contains('zone-section-titre');
      if (cur.length && titre && (m >= 90 || (menu && grandTitre))) fermer();
      else if (cur.length && !titre && ((m + um > BUDGET_MOTS && m >= 60) || (b + ub > BUDGET_BOITES))) {
        // un titre resté seul en fin d'étape part avec la suite
        var dernier = cur[cur.length - 1];
        if (estTitre(dernier)) { cur.pop(); fermer(); cur.push(dernier); m = mots(dernier.textContent); }
        else fermer();
      }
      cur.push(u); m += um; b += ub;
      if (window.__v2debug) window.__v2debug.push((u.tagName || '#') + ' m=' + um + ' b=' + ub + ' → étape ' + (etapes.length + 1) + ' (m=' + m + ', b=' + b + ')');
    });
    fermer();
    // fusionne les petites étapes voisines tant que le budget est respecté
    if (!menu) {
      var poids = function (e) { return { m: e.reduce(function (s, u) { return s + poidsMots(u); }, 0), b: e.reduce(function (s, u) { return s + compterBoites(u); }, 0) }; };
      var change = true;
      while (change && etapes.length > 1) {
        change = false;
        for (var k = 0; k < etapes.length - 1; k++) {
          var a = poids(etapes[k]), c = poids(etapes[k + 1]);
          if ((a.m < 70 || c.m < 70) && a.m + c.m <= BUDGET_MOTS + 30 && a.b + c.b <= BUDGET_BOITES) {
            [].push.apply(etapes[k], etapes[k + 1]); etapes.splice(k + 1, 1); change = true; break;
          }
        }
      }
    }
    return etapes;
  }

  function construire(lecon, etapes, menu) {
    var titres = etapes.map(etiquette);
    var g = document.createElement('div'); g.className = 'v2-etapes'; g.setAttribute('data-v2-etapes', ''); g.setAttribute('data-v2-etape', '1');
    if (menu) g.classList.add('v2-etapes-menu');
    g.innerHTML = barre(menu ? etapes.map(function () { return ''; }) : titres);
    etapes.forEach(function (units, k) {
      var s = document.createElement('section'); s.className = 'v2-etape'; if (k) s.hidden = true;
      units.forEach(function (u) { s.appendChild(u); });
      if (menu) s.insertBefore(menuRetour(), s.firstChild);
      s.appendChild(suite(k + 1, etapes.length, titres[k + 1]));
      g.appendChild(s);
    });
    if (menu) {
      // Première page : le menu de la leçon (les parties), puis les parties une par une
      var sm = document.createElement('section'); sm.className = 'v2-etape v2-menu v2-menu-lecon';
      sm.innerHTML = '<h3>Les parties de cette leçon</h3><div class="v2-menu-liste">' + titresComplets(etapes).map(function (t, k) {
        return '<button type="button" class="v2-menu-item" data-v2-aller="' + (k + 2) + '"><span class="v2-menu-emoji">' + (k + 1) + '</span><span class="v2-menu-texte"><span class="v2-menu-titre">' + t.replace(/</g, '&lt;') + '</span></span><span class="v2-menu-fleche" aria-hidden="true">›</span></button>';
      }).join('') + '</div>';
      g.insertBefore(sm, g.querySelector('.v2-etape'));
      g.querySelectorAll('.v2-etape').forEach(function (s, k) { s.hidden = k !== 0; });
      g.querySelector('.v2-etapes-barre').outerHTML = barre(['Menu'].concat(etapes.map(function (u, k) { return String(k + 1); })));
      g.querySelectorAll('.v2-etape').forEach(function (s, k) {
        var anc = s.querySelector(':scope > .v2-suite'); if (anc) anc.remove();
        if (k) s.appendChild(suite(k + 1, etapes.length + 1, k < etapes.length ? titresComplets(etapes)[k] : ''));
      });
      g.querySelectorAll('.v2-pastilles button').forEach(function (bt, k) { if (k) bt.querySelector('.v2-pastille-num').textContent = k; });
      g.querySelector('.v2-compteur').textContent = 'Menu de la leçon — ' + etapes.length + ' parties';
    }
    return g;
  }
  function titresComplets(etapes) {
    var precedent = '';
    return etapes.map(function (u, k) {
      var h = null;
      for (var i = 0; i < u.length && !h; i++) h = u[i].classList && u[i].classList.contains('zone-section-titre') ? u[i] : null;
      for (var j = 0; j < u.length && !h; j++) h = estTitre(u[j]) ? u[j] : (u[j].querySelector && u[j].querySelector('.zone-section-titre, h3, h4'));
      if (h) { precedent = h.textContent.trim(); return precedent; }
      return precedent ? precedent.replace(/\s*\(suite\)$/, '') + ' (suite)' : (k === 0 ? 'Pour commencer' : 'Partie ' + (k + 1));
    });
  }
  function menuRetour() {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'v2-bouton v2-retour-menu'; b.setAttribute('data-v2-aller', '1');
    b.textContent = '☰ Menu de la leçon'; return b;
  }

  // ── Une leçon ──
  function traiterLecon(lecon, idSection, titre) {
    if (lecon.getAttribute('data-v2-fait')) return;
    lecon.setAttribute('data-v2-fait', '1');
    lecon.classList.add('v2', 'v2-lecon');
    var h2 = lecon.querySelector(':scope > h2, :scope > .lecon-titre');
    var num = numeroLecon(titre);
    var menu = LECONS_MENU.indexOf(num) !== -1;
    // corps = tout ce qui suit le titre
    var corps = document.createElement('div'); corps.className = 'v2-corps-temporaire';
    var n = h2 ? h2.nextSibling : lecon.firstChild;
    var nodes = []; while (n) { nodes.push(n); n = n.nextSibling; }
    lecon.appendChild(corps);                 // reste dans la page : les styles réels sont lisibles
    nodes.forEach(function (x) { corps.appendChild(x); });
    // paragraphes longs raccourcis (avant découpage)
    [].slice.call(corps.querySelectorAll('p, li, .bloc-solution, .bloc-probleme, .regle-detail, .regle-texte, div')).forEach(raccourcir);
    // Le bouton « Retour au menu du module » reste sous les étapes (jamais une étape à lui seul)
    var retours = [].filter.call(corps.children, function (c) { return c.querySelector && c.querySelector('.btn-souscapot-retour, .btn-garagiste-retour, [onclick*="afficherMenu"]') && mots(c.textContent) < 12; });
    retours.forEach(function (r) { r.remove(); });
    var etapes = decouper(lecon, corps, menu);
    var entete = document.createElement('div'); entete.className = 'v2-entete-lecon';
    entete.innerHTML = (window.V2rappel ? window.V2rappel(idSection) : '') + '<span class="v2-famille">' + famille(titre) + '</span>';
    lecon.insertBefore(entete, lecon.firstChild);
    var total = etapes.reduce(function (s, u) { return s + u.reduce(function (a, x) { return a + poidsMots(x); }, 0); }, 0);
    var totalBoites = etapes.reduce(function (s, u) { return s + u.reduce(function (a, x) { return a + compterBoites(x); }, 0); }, 0);
    if (etapes.length <= 1 || (total < 230 && totalBoites <= BUDGET_BOITES && !menu)) {
      etapes.forEach(function (u) { u.forEach(function (x) { lecon.appendChild(x); }); });
    } else {
      lecon.appendChild(construire(lecon, etapes, menu));
    }
    if (corps.parentNode) { while (corps.firstChild) lecon.insertBefore(corps.firstChild, corps); corps.remove(); }
    retours.forEach(function (r) { lecon.appendChild(r); });
    lierMots(lecon);
    normaliser(lecon);
  }

  // ── Leçons d'un module (pages fixes) : du titre h2 au titre suivant ──
  function traiterModule(section) {
    if (!section || section.getAttribute('data-v2-fait')) return;
    section.setAttribute('data-v2-fait', '1');
    window.v2ReponsesQuiz[section.id] = marquerReponsesQuiz(section);
    var wrap = section.querySelector('.module-wrapper, .contenu-module') || section;
    // Les titres de leçon peuvent être à plusieurs niveaux (une balise fermée trop tôt
    // dans la version actuelle fait remonter des leçons d'un niveau) : chaque niveau est traité.
    var parents = [];
    section.querySelectorAll('h2.lecon-titre').forEach(function (h) {
      if (!h.closest('.quiz-module-bloc') && parents.indexOf(h.parentElement) === -1) parents.push(h.parentElement);
    });
    parents.forEach(function (parent) {
      var lecon = null;
      [].slice.call(parent.children).forEach(function (el) {
        if (el.matches('h2.lecon-titre')) {
          lecon = document.createElement('div'); lecon.className = 'v2-lecon-bloc';
          lecon.setAttribute('data-v2-titre', el.textContent.trim());
          parent.insertBefore(lecon, el); lecon.appendChild(el); return;
        }
        if (el.matches('.quiz-module-bloc, .btn-pdf-zone, .souscapot-menu, .souscapot-panel, .garagiste-menu, .garagiste-panel, .module-page-header, .module-hero-img, .module-wrapper, script') || el.querySelector('.quiz-module-bloc')) { lecon = null; return; }
        if (lecon) lecon.appendChild(el);
      });
      parent.querySelectorAll(':scope > .v2-lecon-bloc').forEach(function (l) { traiterLecon(l, section.id, l.getAttribute('data-v2-titre')); });
    });
    // Introduction du module (avant la 1re leçon) et éléments hors leçon : mise en forme seulement
    normaliser(section);
  }
  window.v2TraiterModule = traiterModule;

  // ── Panneaux des Modules 4 et 6, fiches bonus : traités à l'ouverture ──
  function traiterPanneau(id, idSection) {
    var p = document.getElementById(id);
    if (!p || MODELES.indexOf(id) !== -1 || p.querySelector('[data-v2-lecon]') || p.getAttribute('data-v2-fait')) return;
    var h2 = p.querySelector('h2'); var titre = h2 ? h2.textContent.trim() : '';
    if (!window.v2ReponsesQuiz[idSection]) window.v2ReponsesQuiz[idSection] = [];
    // réponses du quiz : cherchées aussi dans le panneau
    var tmp = document.getElementById(idSection);
    if (tmp) marquerReponsesQuizDans(tmp, p, idSection);
    traiterLecon(p, idSection, titre);
  }
  function marquerReponsesQuizDans(section, conteneur, idSection) {
    var r = marquerReponsesQuiz(section);
    var avant = window.v2ReponsesQuiz[idSection] || [];
    r.forEach(function (x, k) { if (x.trouve || !avant[k]) avant[k] = x; });
    window.v2ReponsesQuiz[idSection] = avant;
  }
  window.v2TraiterPanneau = traiterPanneau;
  function envelopper(nom, idSection) {
    var orig = window[nom]; if (typeof orig !== 'function' || orig.v2) return;
    var f = function (id) { var r = orig.apply(this, arguments); try { traiterPanneau(id, idSection); } catch (e) { /* présentation d'origine gardée */ } return r; };
    f.v2 = true; window[nom] = f;
  }
  function envelopperBonus() {
    var orig = window.ouvrirBonus; if (typeof orig !== 'function' || orig.v2) return;
    var f = function (index) {
      var r = orig.apply(this, arguments);
      try {
        var c = document.getElementById('bonus-detail-contenu'), b = window.bonusData[index];
        c.removeAttribute('data-v2-fait'); c.classList.remove('v2', 'v2-lecon');
        traiterLecon(c, 'bonus', 'Bonus #' + b.num + ' — ' + b.titre);
      } catch (e) { /* présentation d'origine gardée */ }
      return r;
    };
    f.v2 = true; window.ouvrirBonus = f;
  }

  // ── Menu du Module 6 en grands boutons (comme le Module 4) ──
  function menuModule6() {
    var menu = document.getElementById('garagiste-menu');
    if (!menu || menu.getAttribute('data-v2-fait')) return;
    menu.setAttribute('data-v2-fait', '1');
    var boutons = [].slice.call(menu.querySelectorAll('button'));
    if (!boutons.length) return;
    var titre = menu.querySelector('p'); var t = titre ? titre.textContent.trim() : '📋 Choisis une section';
    var liste = document.createElement('div'); liste.className = 'v2-menu-liste';
    boutons.forEach(function (b) {
      var txt = b.textContent.trim(); var m = /^(\S+)\s+(\d\.\d+)\s+—\s+(.*)$/.exec(txt);
      var nb = document.createElement('button'); nb.type = 'button'; nb.className = (b.className + ' v2-menu-item').trim();
      nb.setAttribute('onclick', b.getAttribute('onclick'));
      nb.innerHTML = m ? '<span class="v2-menu-emoji" aria-hidden="true">' + m[1] + '</span><span class="v2-menu-texte"><span class="v2-menu-titre"><span class="v2-menu-num">' + m[2] + '</span> — ' + m[3].replace(/</g, '&lt;') + '</span><span class="v2-menu-famille">' + famille(m[2] + ' — ').replace(/^\S+\s/, '') + '</span></span><span class="v2-menu-fleche" aria-hidden="true">›</span>'
        : '<span class="v2-menu-texte"><span class="v2-menu-titre">' + txt.replace(/</g, '&lt;') + '</span></span><span class="v2-menu-fleche" aria-hidden="true">›</span>';
      liste.appendChild(nb);
    });
    menu.removeAttribute('style'); menu.classList.add('v2');
    menu.innerHTML = '<div class="v2-menu"><h2>' + t.replace(/</g, '&lt;') + '</h2></div>';
    menu.firstChild.appendChild(liste);
  }

  function demarrer() {
    try {
      envelopper('afficherPanneauSousCapot', 'module4');
      envelopper('afficherPanneauGaragiste', 'module6');
      envelopperBonus();
      ['module0', 'module1', 'module2', 'module3', 'module5'].forEach(function (id) { traiterModule(document.getElementById(id)); });
      ['module4', 'module6'].forEach(function (id) {
        var s = document.getElementById(id); if (!s) return;
        window.v2ReponsesQuiz[id] = marquerReponsesQuiz(s);
        normaliser(s.querySelector('.module-wrapper') || s);
      });
      menuModule6();
      // Toutes les pages : texte 16 px minimum et aucune barre colorée, à chaque affichage
      var orig = window.afficherSection;
      if (typeof orig === 'function' && !orig.v2) {
        var f = function (id) { var r = orig.apply(this, arguments); try { var s = document.getElementById(id); if (s) normaliser(s); } catch (e) {} return r; };
        f.v2 = true; window.afficherSection = f;
      }
      ['accueil', 'sommaire', 'dashboard', 'bonus', 'felicitations', 'mentions-legales', 'module-verrouille', 'module7'].forEach(function (id) { var s = document.getElementById(id); if (s) normaliser(s); });
    } catch (e) { if (window.console) console.warn('V2 : présentation d\'origine gardée', e); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer); else demarrer();
  window.v2Restructurer = { traiterLecon: traiterLecon, termes: termes, compterBoites: compterBoites, estBoite: estBoite, estGrille: estGrille };
})();
