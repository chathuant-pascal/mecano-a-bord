/* ================================================================
   V2 (essai) — Module 4 « Comprendre sous le capot » : nouvelles présentations
   Les panneaux remplacés gardent le MÊME identifiant (panel-4-2a…) et le
   même bouton « Retour au menu du module » : le menu, le quiz et la
   progression du Module 4 sont inchangés (index.html).
   Pages modèles de l'étape 1 : 4.2a (Je fais), 4.3 (Je réagis), 4.4 (Je comprends).
   Toutes les informations d'origine sont présentes : en clair, ou dans
   « Comprendre pourquoi ». Les photos et vidéos sont les mêmes fichiers.
================================================================ */
(function () {
  'use strict';
  if (typeof souscapotContenus !== 'object') return;
  var M = window.V2mot;
  var IMG = '../formation-web/assets/images/';
  var RETOUR = '<div style="text-align:center;margin:28px 0 10px"><button type="button" class="v2-bouton btn-souscapot-retour" onclick="afficherMenuSousCapot()">&larr; Retour au menu du module</button></div>';

  function barreEtapes(titres) {
    return '<div class="v2-etapes-barre"><div class="v2-compteur" aria-live="polite">Étape 1 sur ' + titres.length + '</div>' +
      '<div class="v2-pastilles" style="--n:' + titres.length + '">' +
      titres.map(function (t, k) { return '<button type="button" data-v2-aller="' + (k + 1) + '"' + (k === 0 ? ' aria-current="step"' : '') + ' aria-label="Étape ' + (k + 1) + ' : ' + t + '"><span class="v2-pastille-num">' + (k + 1) + '</span><span class="v2-pastille-nom">' + t + '</span></button>'; }).join('') +
      '</div></div>';
  }
  function suite(n, total, texteSuivant) {
    return '<div class="v2-suite">' +
      (n > 1 ? '<button type="button" class="v2-bouton" data-v2-precedent>← Précédent</button>' : '') +
      (n < total ? '<button type="button" class="v2-bouton plein" data-v2-suivant>' + (texteSuivant || 'Suivant →') + '</button>' : '') +
      '</div>';
  }

  // ════════════════════════════════════════════════════════════════
  // 4.2a — HUILE MOTEUR (Je fais)
  // ════════════════════════════════════════════════════════════════
  souscapotContenus['panel-4-2a'] = function () { return `
    <div class="v2" data-v2-lecon="4.2a">
      ${V2rappel('module4')}
      <span class="v2-famille">🔧 Je fais</span>
      <h2 class="lecon-titre">🛢️ 4.2a — Huile moteur</h2>
      <p class="v2-chapeau"><strong>À retenir : vérifier l'huile en 2 minutes.</strong></p>

      <div class="v2-etapes" data-v2-etapes data-v2-etape="1">
        ${barreEtapes(['Avant', 'Vérifier', 'Choisir', 'Verser'])}

        <!-- ═══ ÉTAPE 1 ═══ -->
        <section class="v2-etape">
          <h3>Avant de commencer</h3>
          <div class="v2-carte">
            <ol class="v2-liste">
              <li><div><p><strong>Attends</strong> que le moteur soit <strong>froid</strong> : au moins <strong>10 minutes</strong> après l'arrêt.</p></div></li>
              <li><div><p><strong>Gare</strong> ta voiture <strong>à plat</strong>, sur un sol horizontal.</p></div></li>
              <li><div><p><strong>Prends</strong> un <strong>chiffon propre</strong>.</p></div></li>
              <li><div><p><strong>Repère</strong> la jauge : une <strong>tige fine avec un anneau de couleur</strong>.</p></div></li>
              <li><div><p><strong>Repère</strong> le bouchon de remplissage : il porte le symbole de la <strong>burette</strong>, un dessin qui ressemble à une petite théière avec une goutte 🛢️.</p></div></li>
            </ol>
          </div>

          <div class="v2-carte v2-pascal">
            <span class="v2-etiquette">💬 Conseil de Pascal</span>
            <p>Le contrôle se fait en deux minutes, moteur froid : tu n'as pas besoin d'être expert pour vérifier le niveau.</p>
          </div>

          <details class="v2-plus">
            <summary>Voir les photos du bouchon de remplissage</summary>
            <div class="v2-contenu">
              <p><strong>Le bouchon de remplissage d'huile</strong></p>
              <div class="v2-galerie">
                <figure><img src="${IMG}PHOTO_A_REMPLACER_huile_moteur_emplacement_1.jpg" alt="Vue large du compartiment moteur avec le bouchon de remplissage d'huile repéré" loading="lazy"></figure>
                <figure><img src="${IMG}PHOTO_A_REMPLACER_huile_moteur_emplacement_3.jpg" alt="Gros plan sur le bouchon ouvert, symbole burette visible" loading="lazy"></figure>
                <figure><img src="${IMG}PHOTO_A_REMPLACER_huile_moteur_emplacement_4.jpg" alt="Gros plan sur le bouchon fermé, avec l'inscription « Ne pas dépasser le niveau maxi »" loading="lazy"></figure>
              </div>
              <p>Le bouchon de remplissage porte toujours le symbole burette (burette avec goutte) — repère-le d'abord, le reste suit. Une fois refermé, il rappelle lui-même de ne pas dépasser le niveau maxi.</p>
            </div>
          </details>

          <h3>Quand vérifier ?</h3>
          <div class="v2-carte v2-alerte">
            <span class="v2-etiquette">🚨 Le voyant huile clignote ou s'allume</span>
            <p><strong>Ne roule pas.</strong> <strong>Vérifie</strong> immédiatement.</p>
          </div>
          <div class="v2-carte">
            <p><strong>Vérifie</strong> le niveau <strong>1 fois par mois</strong>.</p>
            <p>La prochaine ${M('Vidange', 'vidange')} approche ? <strong>Vérifie</strong> le niveau <strong>à chaque plein</strong> d'essence.</p>
          </div>

          <details class="v2-plus">
            <summary>Comprendre pourquoi</summary>
            <div class="v2-contenu">
              <p><strong>À retenir : vérifier l'huile en 2 minutes</strong><br>Un contrôle simple mais déterminant pour éviter l'usure prématurée du moteur et sécuriser un appoint sans erreur.</p>
              <p>L'huile lubrifie toutes les pièces mobiles du moteur. Sans huile, le moteur s'use très vite — ou casse. La jauge te permet de vérifier le niveau sans aucun outil.</p>
              <p>⚠️ <em>Un moteur qui manque d'huile s'use silencieusement — un simple appoint fait au bon moment peut lui éviter une casse irréparable.</em></p>
              <p><strong>Moteur froid obligatoirement</strong> — attends au minimum 10 minutes après l'arrêt du moteur.<br><strong>Voiture à plat</strong> — sur un sol horizontal pour une lecture de jauge précise.</p>
              <p><strong>Bouchon :</strong> symbole de la burette (une petite théière avec une goutte) 🛢️ — <strong>Vérification :</strong> 1 fois par mois.</p>
              <p><strong>Quand vérifier et faire l'appoint ? — 3 situations qui déclenchent une vérification</strong><br>
                1. <strong>Le voyant huile clignote ou s'allume</strong> — ne roule pas, vérifie immédiatement<br>
                2. <strong>La jauge indique un niveau sous la mi-distance MIN/MAX</strong> — appoint à prévoir dans la semaine<br>
                3. <strong>La prochaine vidange approche</strong> — vérifie le niveau à chaque plein d'essence</p>
            </div>
          </details>
          ${suite(1, 4, 'Étape suivante : vérifier le niveau →')}
        </section>

        <!-- ═══ ÉTAPE 2 ═══ -->
        <section class="v2-etape" hidden>
          <h3>Vérifier le niveau</h3>
          <div class="v2-jauge" role="img" aria-label="La jauge d'huile. Au-dessus du MAX : jamais. Entre le milieu et le MAX : niveau idéal. Entre le MIN et le milieu : correct, appoint à prévoir dans la semaine. Sous le MIN : rajoute de l'huile ou consulte un professionnel.">
            <span class="v2-seg v2-seg-haut"></span><p class="v2-zone-rouge"><strong>Jamais au-dessus du MAX</strong></p>
            <span class="v2-rep"></span><p class="v2-rep-nom">MAX</p>
            <span class="v2-seg v2-seg-ideal"></span><p class="v2-zone-verte"><strong>Niveau idéal :</strong> entre le milieu et le MAX</p>
            <span class="v2-rep v2-rep-milieu"></span><p class="v2-rep-nom v2-rep-milieu-nom">milieu</p>
            <span class="v2-seg v2-seg-correct"></span><p class="v2-zone-orange"><strong>Correct, mais appoint</strong> à prévoir dans la semaine</p>
            <span class="v2-rep"></span><p class="v2-rep-nom">MIN</p>
            <span class="v2-seg v2-seg-bas"></span><p class="v2-zone-orange"><strong>Sous le MIN :</strong> rajoute de l'huile ou consulte un professionnel</p>
          </div>
          <p class="v2-a-valider">Dessin de la jauge et ses zones : à valider par Pascal.</p>

          <div class="v2-carte">
            <ol class="v2-liste">
              <li><div><p><strong>Sors</strong> la jauge.</p></div></li>
              <li><div><p><strong>Essuie</strong>-la avec un chiffon propre.</p></div></li>
              <li><div><p><strong>Remets</strong>-la <strong>jusqu'au fond</strong>.</p></div></li>
              <li><div><p><strong>Ressors</strong>-la et <strong>lis</strong> le niveau. Ne lis <strong>jamais à la première sortie</strong> : l'huile n'a pas encore eu le temps de se stabiliser.</p></div></li>
            </ol>
          </div>

          <div class="v2-carte v2-bon">
            <span class="v2-etiquette">✅ C'est bon</span>
            <p>Niveau <strong>entre MIN et MAX</strong> : rien à faire.</p>
            <p>Huile <strong>propre, couleur dorée</strong>. Elle devient <strong>noire</strong> en s'usant.</p>
          </div>
          <div class="v2-carte v2-attention">
            <span class="v2-etiquette">⚠️ Sous le milieu (mi-distance MIN/MAX)</span>
            <p><strong>Prévois</strong> un appoint dans la semaine.</p>
          </div>
          <div class="v2-carte v2-attention">
            <span class="v2-etiquette">⚠️ Attention</span>
            <p>Sous le MIN, huile <strong>noire et épaisse</strong>, <strong>odeur de brûlé</strong> ? <strong>Rajoute</strong> de l'huile ou <strong>consulte</strong> un professionnel.</p>
          </div>

          <details class="v2-plus">
            <summary>Voir les 5 photos de la jauge</summary>
            <div class="v2-contenu">
              <p><strong>Bien lire sa jauge d'huile</strong></p>
              <div class="v2-galerie">
                <figure><img src="${IMG}jauge-huile-niveau-6.jpg" alt="Main sortant la jauge du moteur, trace d'huile visible sur la tige" loading="lazy"></figure>
                <figure><img src="${IMG}jauge-huile-niveau-3.jpg" alt="Main essuyant la jauge avec un chiffon avant de la replonger" loading="lazy"></figure>
                <figure><img src="${IMG}jauge-huile-niveau-1.jpg" alt="Schéma d'une jauge avec les repères Min et Max annotés" loading="lazy"></figure>
                <figure><img src="${IMG}jauge-huile-niveau-2.jpg" alt="Comparaison de 4 lectures de jauge : huile en excès, bon niveau, niveau faible, huile sale" loading="lazy"></figure>
                <figure><img src="${IMG}jauge-huile-niveau-4.jpg" alt="Illustration de la progression du niveau d'huile, de vide (Add) à plein (Full)" loading="lazy"></figure>
              </div>
              <p>Sors la jauge, essuie-la, replonge-la à fond puis ressors-la pour lire le niveau réel — jamais à la première sortie, l'huile n'a pas encore eu le temps de se stabiliser.</p>
            </div>
          </details>

          <details class="v2-plus">
            <summary>Comprendre pourquoi</summary>
            <div class="v2-contenu">
              <p>Sors la jauge (tige fine avec anneau de couleur), essuie-la avec un chiffon propre, remets-la jusqu'au fond, puis ressors-la — <strong>lis le niveau : s'il est entre MIN et MAX, c'est bon, rien à faire</strong>.</p>
              <p>✅ <strong>C'est bon si…</strong> le niveau est entre MIN et MAX sur la jauge, huile propre de couleur dorée.</p>
              <p>⚠️ <strong>Attention si…</strong> le niveau est sous le MIN, huile noire et épaisse, odeur de brûlé. → Rajoute de l'huile ou consulte un professionnel.</p>
              <p><strong>Couleur :</strong> jaune dorée (neuve) → noire (usée).</p>
            </div>
          </details>
          ${suite(2, 4, "Étape suivante : choisir l'huile →")}
        </section>

        <!-- ═══ ÉTAPE 3 — CHOISIR L'HUILE ═══ -->
        <section class="v2-etape" hidden>
          <h3>Choisir la bonne huile</h3>
          <div class="v2-carte v2-alerte">
            <span class="v2-etiquette">🚨 Consigne de sécurité</span>
            <p><strong>NE JAMAIS</strong> mélanger deux huiles de références différentes sans consulter un professionnel.</p>
          </div>

          <div class="v2-carte">
            <span class="v2-etiquette">Choisis le bon bidon</span>
            <p><strong>Prends exactement le même indice</strong> que l'huile déjà dans le moteur.</p>
            <p><strong>Trouve</strong> l'indice sur l'<strong>autocollant sous le capot</strong> (cache moteur ou jauge). Pas d'autocollant ? <strong>Regarde</strong> le <strong>carnet d'entretien</strong>, page « huile moteur recommandée ».</p>
          </div>

          <details class="v2-plus">
            <summary>Lire l'étiquette du bidon (exemple : 5W40)</summary>
            <div class="v2-contenu">
              <p><strong>Les indices d'huile moteur — Lire l'étiquette du bidon</strong></p>
              <p><strong>Exemple : que signifie 5W40 ?</strong></p>
              <p><strong>5</strong> = viscosité à froid — plus ce chiffre est bas, mieux le moteur démarre par temps froid</p>
              <p><strong>W</strong> = Winter = Hiver — confirme que c'est l'indice à froid</p>
              <p><strong>40</strong> = viscosité à chaud — l'huile reste efficace quand le moteur est chaud</p>
              <p>👉 <strong>Plus le premier chiffre est bas → meilleur démarrage par temps froid.</strong> En climat tropical, ce point est moins critique — l'huile ne gèle jamais.</p>
              <div class="v2-ligne-tableau"><span class="v2-cle">0W30</span><dl><dt>Type de moteur</dt><dd>Moteurs récents, hybrides, faible cyl.</dd><dt>Utilisation recommandée</dt><dd>Économie de carburant, démarrage très froid</dd><dt>Climat adapté</dt><dd>Froid extrême / tous pays</dd></dl></div>
              <div class="v2-ligne-tableau"><span class="v2-cle">5W30</span><dl><dt>Type de moteur</dt><dd>Moteurs modernes essence &amp; diesel</dd><dt>Utilisation recommandée</dt><dd>Usage courant, économique</dd><dt>Climat adapté</dt><dd>Tous climats dont tropical</dd></dl></div>
              <div class="v2-ligne-tableau"><span class="v2-cle">5W40</span><dl><dt>Type de moteur</dt><dd>Moteurs diesel et essence polyvalents</dd><dt>Utilisation recommandée</dt><dd>Usage intensif, grosses cylindrées</dd><dt>Climat adapté</dt><dd>Tous climats</dd></dl></div>
              <div class="v2-ligne-tableau"><span class="v2-cle">10W40</span><dl><dt>Type de moteur</dt><dd>Moteurs anciens ou kilométrage élevé</dd><dt>Utilisation recommandée</dt><dd>Moteurs qui consomment un peu d'huile</dd><dt>Climat adapté</dt><dd>Climat tempéré / chaud</dd></dl></div>
              <p>Un indice <strong>5W40</strong> est souvent bien adapté aux fortes chaleurs — vérifie quand même ton carnet constructeur.</p>
              <p><strong>Exemples de bidons d'huile moteur</strong></p>
              <div class="v2-galerie">
                <figure><img src="${IMG}huile_moteur_1.jpg" alt="Bidon d'huile ELF Evolution 900 5W-30" loading="lazy"><figcaption>ELF Evolution 900 5W-30</figcaption></figure>
                <figure><img src="${IMG}huile_moteur_2.jpg" alt="Bidon d'huile TotalEnergies Quartz 7000 10W-40" loading="lazy"><figcaption>TotalEnergies Quartz 7000 10W-40</figcaption></figure>
                <figure><img src="${IMG}huile_moteur_3.jpg" alt="Bidon d'huile Norauto 15W-40" loading="lazy"><figcaption>Norauto 15W-40</figcaption></figure>
              </div>
              <p>3 bidons, 3 indices de viscosité différents — l'indice est toujours indiqué en gros sur l'étiquette, quelle que soit la marque.</p>
            </div>
          </details>

          <details class="v2-plus">
            <summary>Les marques se valent-elles ?</summary>
            <div class="v2-contenu">
              <p><strong>💬 Conseil de Pascal — Les marques d'huile moteur</strong></p>
              <p>"Total, Castrol, Mobil, Motul, Elf, Shell… Toutes ces marques sont sérieuses et leurs produits respectent des normes très strictes. Mais voici ce que personne ne te dit : une huile de marque distributeur (Norauto, Feu Vert, Leclerc…) qui respecte la bonne viscosité et les bonnes normes constructeur est aussi valable qu'une grande marque. Le prix élevé d'un bidon reflète souvent un partenariat constructeur — pas forcément une meilleure qualité.</p>
              <p>La règle de Pascal : peu importe la marque du bidon. Ce qui compte : la bonne viscosité (5W30, 5W40…) et les bonnes normes (ACEA, API) indiquées dans ton carnet d'entretien. Un bidon à 12 € qui respecte ces critères vaut mieux qu'un bidon à 35 € avec la mauvaise viscosité."</p>
            </div>
          </details>

          <details class="v2-plus">
            <summary>Comprendre pourquoi</summary>
            <div class="v2-contenu">
              <p><strong>Identifier l'huile de ta voiture — Choisir le bon bidon</strong><br>
                1. Cherche l'autocollant sous le capot (souvent sur le cache moteur ou la jauge) — l'indice exact y est indiqué<br>
                2. Si pas d'autocollant : consulte le carnet d'entretien constructeur — page "huile moteur recommandée"<br>
                3. Utilise <strong>exactement le même indice</strong> que celui déjà dans le moteur — ne mélange jamais deux références différentes</p>
            </div>
          </details>
          ${suite(3, 4, "Étape suivante : verser l'huile →")}
        </section>

        <!-- ═══ ÉTAPE 4 — VERSER ═══ -->
        <section class="v2-etape" hidden>
          <h3>Verser l'huile</h3>
          <div class="v2-carte v2-alerte">
            <span class="v2-etiquette">🚨 Consigne de sécurité</span>
            <p><strong>NE JAMAIS</strong> mettre de l'huile moteur dans un autre réservoir.</p>
          </div>

          <div class="v2-carte">
            <ol class="v2-liste">
              <li><div><p><strong>Retire</strong> le bouchon de remplissage (symbole de la burette 🛢️).</p></div></li>
              <li><div><p><strong>Verse 250 ml</strong> à la fois, jamais tout en une seule fois.</p>
                <details class="v2-plus">
                  <summary>Comment mesurer 250 ml ?</summary>
                  <div class="v2-contenu">
                    <p><strong>250 ml</strong>, c'est <strong>un quart de litre</strong>.</p>
                    <p><strong>Regarde</strong> le côté du bidon : beaucoup ont une <strong>bande transparente graduée</strong>. <strong>Verse</strong> jusqu'à faire descendre le niveau du bidon d'un quart de litre.</p>
                    <p>Pas de graduation ? <strong>Utilise</strong> un verre doseur propre.</p>
                    <p class="v2-a-valider">Texte ajouté (absent de la leçon d'origine) : à valider par Pascal.</p>
                  </div>
                </details>
              </div></li>
              <li><div><p><strong>Remets</strong> le bouchon. <strong>Attends 2 minutes</strong> que l'huile descende dans le ${M("Carter d'huile", 'carter')}.</p></div></li>
              <li><div><p><strong>Relis</strong> la jauge. Encore trop bas ? <strong>Recommence</strong> l'étape 2.</p></div></li>
              <li><div><p><strong>Arrête-toi</strong> quand le niveau est <strong>entre le milieu et le MAX</strong>.</p></div></li>
            </ol>
          </div>

          <div class="v2-carte v2-attention">
            <span class="v2-etiquette">⚠️ Ne dépasse jamais le MAX</span>
            <p>Trop d'huile abîme <strong>aussi</strong> le moteur.</p>
          </div>

          <div class="v2-carte v2-pascal">
            <span class="v2-etiquette">💬 Conseil de Pascal</span>
            <p><strong>Note</strong> la date, le kilométrage et la quantité ajoutée, dans un petit carnet rangé dans ta boîte à gants.</p>
            <p>Plus de <strong>500 ml</strong> entre deux vidanges, souvent ? <strong>Fais vérifier</strong> : fuite ou consommation anormale.</p>
          </div>

          ${V2video("https://www.youtube.com/embed/iY49Wq81Nas", "Vidéo : Faire l'appoint d'huile moteur étape par étape")}

          <details class="v2-plus">
            <summary>Comprendre pourquoi</summary>
            <div class="v2-contenu">
              <p><strong>Vérifier le niveau et faire l'appoint — 8 étapes (étapes 4 à 8)</strong><br>
                4. Si le niveau est bas : retire le bouchon de remplissage d'huile (symbole de la burette 🛢️ sur le cache moteur)<br>
                5. Verse <strong>250 ml</strong> d'huile à la fois — jamais en une seule fois<br>
                6. Remets le bouchon, attends <strong>2 minutes</strong> que l'huile descende dans le carter<br>
                7. Ressors la jauge et lis le niveau — répète l'étape 5 si encore trop bas<br>
                8. <strong>Objectif : niveau entre le milieu et le MAX</strong> — jamais au-dessus du MAX</p>
              <p><strong>⚠️ Ne jamais dépasser le MAX</strong><br>Trop d'huile est aussi néfaste que pas assez. Un niveau au-dessus du MAX crée une surpression dans le moteur — l'huile peut être projetée dans des zones qu'elle ne doit pas atteindre. Résultat : casse moteur ou fumée blanche. Ajoute 250 ml à la fois et revérifie la jauge entre chaque ajout.</p>
              <p>💬 <strong>Conseil de Pascal</strong> — Tiens un petit carnet dans ta boîte à gants. Note la date, le kilométrage et la quantité d'huile ajoutée à chaque appoint. Si tu ajoutes souvent plus de 500 ml entre deux vidanges, c'est le signe d'une fuite ou d'une consommation anormale à faire vérifier.</p>
            </div>
          </details>
          ${suite(4, 4)}
        </section>
      </div>
      ${RETOUR}
    </div>`; };

  // ════════════════════════════════════════════════════════════════
  // 4.3 — VOYANTS DU TABLEAU DE BORD (Je réagis)
  // ════════════════════════════════════════════════════════════════
  function voyant(nom, symbole, zone, actions) {
    return '<div><p><strong>' + nom + '</strong> <span style="color:var(--texte-secondaire)">(' + symbole + ')</span></p>' +
      '<p><span class="v2-libelle">Zone à vérifier :</span> ' + zone + '</p>' +
      '<p class="v2-libelle">Ce qu\'il faut faire :</p><ul class="v2-actions">' + actions.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul>' +
      '</div>';
  }
  // Texte d'origine de chaque voyant, regroupé dans un seul « Comprendre pourquoi » par étape
  var tampon = [];
  function voyantAvecOrigine(nom, symbole, zone, actions, origine) {
    tampon.push('<p><strong>' + nom + '</strong> (' + symbole + ') — ' + zone + '<br>' + origine + '</p>');
    return voyant(nom, symbole, zone, actions);
  }
  function pourquoi() {
    var h = '<details class="v2-plus"><summary>Comprendre pourquoi</summary><div class="v2-contenu">' + tampon.join('') + '</div></details>';
    tampon = [];
    return h;
  }
  souscapotContenus['panel-4-3'] = function () { return `
    <div class="v2" data-v2-lecon="4.3">
      ${V2rappel('module4')}
      <span class="v2-famille">🚨 Je réagis</span>
      <h2 class="lecon-titre">🚨 4.3 — Voyants du Tableau de Bord ↔ Contrôles sous le Capot</h2>
      <p class="v2-chapeau"><strong>Pourquoi cette fiche ?</strong> "Quand un voyant s'allume, ta voiture te parle. Cette fiche t'apprend à comprendre ce qu'elle dit et à faire le bon geste au bon endroit."</p>

      <div class="v2-etapes" data-v2-etapes data-v2-etape="1">
        ${barreEtapes(['Réflexe', 'Rouges', 'Orange', 'Orange', 'Info'])}

        <!-- ═══ ÉTAPE 1 — LE RÉFLEXE ═══ -->
        <section class="v2-etape">
          <h3>Un voyant inconnu s'allume ? 3 réflexes</h3>
          <div class="v2-carte">
            <ol class="v2-liste">
              <li><div><p><strong>Regarde la COULEUR</strong> → rouge / orange / vert. Elle te dit l'urgence.</p></div></li>
              <li><div><p><strong>Identifie le SYMBOLE</strong> → burette / thermomètre / batterie / moteur…</p></div></li>
              <li><div><p><strong>Note le CONTEXTE</strong> → vitesse ? freinage ? démarrage ? Ces infos aideront ton garagiste à diagnostiquer rapidement.</p></div></li>
            </ol>
          </div>

          <div class="v2-carte v2-couleurs">
            <span class="v2-etiquette">Code couleur universel</span>
            <div><span>🔴</span><p><strong>ROUGE = ARRÊT IMMÉDIAT.</strong> Arrête-toi dès que possible. Ne continue pas à rouler.</p></div>
            <div><span>🟠</span><p><strong>ORANGE = ALERTE.</strong> Prends RDV au garage dans les jours qui suivent. Ne l'ignore pas.</p></div>
            <div><span>🟢</span><p><strong>VERT/BLEU = INFO.</strong> Aucun risque : une fonction est active.</p></div>
          </div>

          <div class="v2-carte">
            <span class="v2-etiquette">💡 Règle d'or sur les voyants</span>
            <p>Au démarrage, <strong>tous les voyants s'allument</strong> : c'est normal, c'est un test automatique.</p>
            <p><strong>Inquiète-toi</strong> si l'un d'eux <strong>NE S'ALLUME PAS</strong> : il ne pourrait plus t'avertir en cas de problème.</p>
          </div>

          <img class="v2-image" src="${IMG}etape3/image_etape3_03.webp" alt="Infographie : voyants du tableau de bord ↔ zones moteur correspondantes" loading="lazy">

          <details class="v2-plus">
            <summary>Comprendre pourquoi</summary>
            <div class="v2-contenu">
              <p><strong>Code couleur universel</strong></p>
              <p>🔴 <strong>ROUGE = ARRÊT IMMÉDIAT</strong><br>→ Arrêter dès que possible<br>→ Ne pas continuer à rouler<br>→ Risque de casse irréversible</p>
              <p>🟠 <strong>ORANGE = ALERTE</strong><br>→ Pas d'urgence immédiate<br>→ RDV garage dans les jours qui suivent<br>→ Ne pas ignorer</p>
              <p>🟢 <strong>VERT/BLEU = INFO</strong><br>→ Aucun risque<br>→ Une fonction est active<br>→ Clignotants, feux de route…</p>
              <p><strong>💡 Règle d'or sur les voyants</strong><br>"Tous les voyants s'allument au démarrage : c'est normal — c'est un test automatique."<br>Inquiète-toi si l'un d'eux <strong>NE S'ALLUME PAS</strong> — il ne pourrait plus t'avertir en cas de problème.</p>
              <p><strong>Réflexe en 3 étapes face à un voyant inconnu</strong><br>1. Regarde la <strong>COULEUR</strong> → rouge / orange / vert — détermine l'urgence<br>2. Identifie le <strong>SYMBOLE</strong> → burette / thermomètre / batterie / moteur…<br>3. Note le <strong>CONTEXTE</strong> → vitesse ? freinage ? démarrage ?<br>Ces infos aideront ton garagiste à diagnostiquer rapidement</p>
              <p><strong>Les 13 voyants à connaître</strong> : 4 rouges, 6 orange, 3 bleus / verts (étapes suivantes).</p>
            </div>
          </details>
          ${suite(1, 5, 'Voir les voyants rouges →')}
        </section>

        <!-- ═══ ÉTAPE 2 — VOYANTS ROUGES ═══ -->
        <section class="v2-etape" hidden>
          <h3>🔴 Voyants rouges : arrête-toi</h3>
          <div class="v2-carte v2-alerte v2-lignes">
            <span class="v2-etiquette">🔴 ARRÊT IMMÉDIAT REQUIS — risque de casse irréversible</span>
            ${voyantAvecOrigine('🔴 Huile moteur', 'burette', "Jauge d'huile sous le capot",
              ["<strong>⚠️ ARRÊT IMMÉDIAT</strong>. Vérifie le niveau à froid.", "Bas ? Ajoute l'huile recommandée.", "Niveau OK ? Garage (problème de " + M("Pression d'huile", 'pression') + ")."],
              "⚠️ ARRÊT IMMÉDIAT — vérifier niveau à froid<br>Si bas : ajouter l'huile recommandée<br>Si niveau ok : garage (problème de pression)")}
            ${voyantAvecOrigine('🔴 Température', 'thermomètre', 'Réservoir liquide de refroidissement',
              ["<strong>⚠️ ARRÊT IMMÉDIAT</strong> : moteur en surchauffe.", "<strong>Ne JAMAIS ouvrir le bouchon à chaud.</strong>", "Attends le refroidissement complet avant de vérifier."],
              "⚠️ ARRÊT IMMÉDIAT — moteur en surchauffe<br>Ne JAMAIS ouvrir le bouchon à chaud<br>Attendre refroidissement complet avant de vérifier")}
            ${voyantAvecOrigine('🔴 Batterie', 'rectangle +/-', 'Batterie et câbles sous le capot',
              ["Vérifie les cosses : oxydées ? Nettoie-les.", "Cosses OK ? Problème d'" + M('Alternateur', 'alternateur') + " → garage.", "<strong>Risque d'arrêt imminent du véhicule.</strong>"],
              "Vérifier cosses : si oxydées → nettoyer<br>Si cosses ok → problème d'alternateur → garage<br>Risque d'arrêt imminent du véhicule")}
            ${voyantAvecOrigine('🔴 Frein / ABS', "point d'exclamation", 'Réservoir de ' + M('Liquide de frein', 'liquide de frein'),
              ['Vérifie que le frein à main est bien desserré.', 'Le voyant reste allumé ? Vérifie le niveau du liquide de frein.', "<strong>Niveau bas ? Garage immédiatement</strong> (fuite ou " + M('Plaquettes de frein', 'plaquettes') + ")."],
              "Vérifier si frein à main desserré<br>Si voyant reste allumé → vérifier niveau liquide de frein<br>Si bas → garage immédiatement (fuite ou plaquettes)")}
          </div>
          ${pourquoi()}
          ${suite(2, 5, 'Voir les voyants orange →')}
        </section>

        <!-- ═══ ÉTAPE 3 — VOYANTS ORANGE ═══ -->
        <section class="v2-etape" hidden>
          <h3>🟠 Voyants orange : vérifie rapidement</h3>
          <div class="v2-carte v2-attention v2-lignes">
            <span class="v2-etiquette">🟠 ALERTE — À VÉRIFIER RAPIDEMENT</span>
            ${voyantAvecOrigine('🟠 Check Engine', 'moteur', 'Ensemble moteur / capteurs',
              ['Regarder ne sert à rien : il faut un diagnostic électronique.', "<strong>Il clignote ? URGENT</strong> (" + M('Catalyseur', 'catalyseur') + " menacé).", 'Il reste fixe ? Prends RDV sous 1 semaine.'],
              "Vérification visuelle inutile → diagnostic électronique<br>Si clignote → URGENT (catalyseur menacé)<br>Si fixe → prendre RDV sous 1 semaine")}
            ${voyantAvecOrigine('🟠 Pression pneus / ' + M('TPMS', 'TPMS'), 'pneu avec point', 'Pneus (extérieur du véhicule)',
              ['Fais le tour du véhicule : regarde la pression des pneus.', "Gonfle à la station, selon l'étiquette de la porte conducteur.", 'Pneu sous-gonflé = +3 à 5 % de conso et distance de freinage allongée.'],
              "Vérifier pression visuellement — tour du véhicule<br>Gonfler à la station selon étiquette porte conducteur<br>Sous-gonflé = +3 à 5 % de conso et distance de freinage allongée")}
            ${voyantAvecOrigine('🟠 ' + M('FAP — Filtre à Particules', 'FAP'), 'diesel uniquement', 'Filtre à particules (sous le véhicule)',
              ['Fais un trajet autoroute de 20-30 min pour le régénérer.', 'Le voyant persiste ? Garage.'],
              "Faire un trajet autoroute 20-30 min pour régénérer<br>Si voyant persiste → garage")}
          </div>
          ${pourquoi()}
          ${suite(3, 5, 'Voir la suite des voyants orange →')}
        </section>

        <!-- ═══ ÉTAPE 4 — VOYANTS ORANGE (suite) ═══ -->
        <section class="v2-etape" hidden>
          <h3>🟠 Voyants orange (suite)</h3>
          <div class="v2-carte v2-attention v2-lignes">
            <span class="v2-etiquette">🟠 ALERTE — À VÉRIFIER RAPIDEMENT</span>
            ${voyantAvecOrigine('🟠 ' + M('Direction assistée', 'Direction assistée'), 'volant', 'Réservoir direction assistée',
              ['Direction hydraulique ? Vérifie le niveau du liquide.', 'Direction électrique ? Garage directement.', 'Le volant peut devenir dur à manœuvrer.'],
              "Vérifier niveau du liquide (si direction hydraulique)<br>Si direction électrique → garage directement<br>Volant peut devenir dur à manœuvrer")}
            ${voyantAvecOrigine('🟠 ' + M('ABS', 'ABS') + ' seul', 'lettres ABS', 'Système de freinage électronique',
              ["Tes freins fonctionnent, mais sans l'aide de l'ABS.", 'Augmente ta distance de sécurité.', 'Garage dès que possible.'],
              "Freins fonctionnent mais sans assistance ABS<br>Augmenter la distance de sécurité<br>Garage dès que possible")}
            ${voyantAvecOrigine('🟠 ' + M('ESP / ASR', 'ESP') + ' / Stabilité', 'voiture + serpentin', 'Système de stabilité',
              ['Conduis avec encore plus de prudence.', "Il peut s'allumer seul sur route glissante : c'est normal.", 'Il reste fixe ? Garage.'],
              "Conduire avec prudence accrue<br>Peut s'activer seul sur route glissante (normal)<br>Si voyant fixe → garage")}
          </div>
          ${pourquoi()}
          ${suite(4, 5, 'Voir les voyants bleus / verts →')}
        </section>

        <!-- ═══ ÉTAPE 5 — VOYANTS BLEUS / VERTS ═══ -->
        <section class="v2-etape" hidden>
          <h3>🟢 Voyants bleus / verts : information</h3>
          <div class="v2-carte v2-bon v2-lignes">
            <span class="v2-etiquette">🟢 INFORMATION — AUCUN RISQUE</span>
            ${voyantAvecOrigine('🔵 Lave-glace', "jet d'eau", 'Réservoir lave-glace sous le capot',
              ['Ajoute du liquide lave-glace : aucun risque mécanique.'],
              "Ajouter du liquide lave-glace — sans risque mécanique")}
            ${voyantAvecOrigine('🔵 Liquide de refroidissement bas', 'thermomètre bleu', 'Réservoir liquide de refroidissement',
              ['Moteur froid : complète si nécessaire.', "Surveille s'il revient souvent (fuite)."],
              "Moteur froid : compléter si nécessaire<br>Surveiller si voyant revient souvent (fuite)")}
            ${voyantAvecOrigine('🟡 Préchauffage diesel', 'serpentin', M('Bougie de préchauffage', 'Bougies de préchauffage') + ' (diesel)',
              ["Normal au démarrage : attends qu'il s'éteigne avant de démarrer.", "Il reste allumé ? Fais vérifier les bougies."],
              "Normal au démarrage — attendre extinction avant de démarrer<br>S'il reste allumé → bougies à vérifier")}
          </div>
          ${pourquoi()}

          <div class="v2-carte v2-pascal">
            <span class="v2-etiquette">💬 Conseil de Pascal</span>
            <p>"Sous le capot, tu lis le corps de la voiture. Au tableau de bord, tu entends sa voix."</p>
            <p>"Chaque voyant a une adresse sous le capot. Si tu sais où regarder, tu gagnes du temps et tu évites la panique."</p>
          </div>

          ${V2video("https://www.youtube.com/embed/ha6Wwlt5dfQ", "Vidéo : Lire son ordinateur de bord")}
          ${suite(5, 5)}
        </section>
      </div>
      ${RETOUR}
    </div>`; };

  // ════════════════════════════════════════════════════════════════
  // 4.4 — FREINAGE ABS & STABILITÉ ESP (Je comprends)
  // ════════════════════════════════════════════════════════════════
  souscapotContenus['panel-4-4'] = function () { return `
    <div class="v2" data-v2-lecon="4.4">
      ${V2rappel('module4')}
      <span class="v2-famille">💡 Je comprends</span>
      <h2 class="lecon-titre">4.4 — Freinage ABS &amp; Stabilité ESP</h2>
      <p class="v2-chapeau">Deux aides électroniques qui t’aident à garder le contrôle. Voici ce que tu ressens, et quoi faire.</p>

      <div class="v2-etapes" data-v2-etapes data-v2-etape="1">
        ${barreEtapes(['ABS', 'ESP', 'Voyants'])}
        <section class="v2-etape">
        <div class="v2-carte">
          <span class="v2-etiquette">${M('ABS', 'ABS')} — Anti-Blocage des roues</span>
          <p><strong>Son rôle :</strong> il empêche les roues de se bloquer pendant un freinage d'urgence. Tu gardes le contrôle de la direction.</p>
          <p><strong>Tu le sens :</strong> la pédale de frein vibre, tu entends un claquement rapide sous le pied.</p>
          <p><strong>Ta bonne réaction :</strong> <strong>garde le pied APPUYÉ à fond</strong> sur le frein. <strong>Ne pompe pas.</strong> L'ABS fait le travail.</p>
        </div>

        <details class="v2-plus">
          <summary>Comprendre pourquoi (le tableau d’origine)</summary>
          <div class="v2-contenu">
          <p class="v2-source">Colonnes d’origine : Système · Rôle · Comment ça se ressent · Bonne réaction</p>
          <div class="v2-ligne-tableau"><span class="v2-cle">ABS</span> <span class="v2-source">Anti-Blocage des roues</span><dl>
            <dt>Rôle</dt><dd>Empêche les roues de se bloquer lors d'un freinage d'urgence. Tu gardes le contrôle de la direction.</dd>
            <dt>Comment ça se ressent</dt><dd>Vibrations de la pédale de frein, bruit de claquement rapide sous le pied.</dd>
            <dt>Bonne réaction</dt><dd>Maintenir le pied APPUYÉ à fond sur le frein. Ne pas pomper. L'ABS fait le travail.</dd></dl></div>
          </div>
        </details>
        ${suite(1, 3, "Étape suivante : l'ESP →")}
        </section>
        <section class="v2-etape" hidden>
        <div class="v2-carte">
          <span class="v2-etiquette">${M('ESP / ASR', 'ESP')} — Contrôle de stabilité</span>
          <p><strong>Son rôle :</strong> il détecte un dérapage ou une perte de contrôle, et freine certaines roues une par une pour redresser la voiture.</p>
          <p><strong>Tu le sens :</strong> le voyant ESP clignote, l'accélérateur résiste un peu, la voiture freine toute seule, discrètement.</p>
          <p><strong>Ta bonne réaction :</strong> <strong>ne contre-braque pas brusquement</strong>. Tiens le volant, relâche un peu l'accélérateur, laisse l'ESP travailler.</p>
        </div>

        <details class="v2-plus">
          <summary>Comprendre pourquoi (le tableau d’origine)</summary>
          <div class="v2-contenu">
          <p class="v2-source">Colonnes d’origine : Système · Rôle · Comment ça se ressent · Bonne réaction</p>
          <div class="v2-ligne-tableau"><span class="v2-cle">ESP</span> <span class="v2-source">Contrôle de stabilité</span><dl>
            <dt>Rôle</dt><dd>Détecte un dérapage ou une perte de contrôle et freine individuellement des roues pour redresser la voiture.</dd>
            <dt>Comment ça se ressent</dt><dd>Voyant ESP clignote, légère résistance à l'accélérateur, freinages automatiques discrets.</dd>
            <dt>Bonne réaction</dt><dd>Ne pas contre-braquer brusquement. Tenir le volant, relâcher légèrement l'accélérateur, laisser l'ESP travailler.</dd></dl></div>
          </div>
        </details>
        ${suite(2, 3, 'Étape suivante : les voyants →')}
        </section>
        <section class="v2-etape" hidden>
        <div class="v2-carte v2-attention">
          <span class="v2-etiquette">⚠️ Voyant ESP fixe allumé</span>
          <p>L'ESP est désactivé (à la main, ou à cause d'un défaut).</p>
          <p>Sur route normale : <strong>rallume-le immédiatement</strong>.</p>
        </div>

        <div class="formation-galerie-photos">
          <p class="galerie-titre">Reconnaître les voyants ABS et ESP</p>
          <div class="v2-galerie">
            <figure><img src="${IMG}abs_esp_1.jpg" alt="Voyant ABS — cercle en pointillés autour des lettres ABS" loading="lazy"></figure>
            <figure><img src="${IMG}abs_esp_2.jpg" alt="Voyant ESP — silhouette de voiture avec traces de dérapage en zigzag" loading="lazy"></figure>
            <figure><img src="${IMG}abs_esp_3.jpg" alt="Tableau de bord réel : voyants ABS et ESP allumés en même temps que le voyant BRAKE" loading="lazy"></figure>
            <figure><img src="${IMG}abs_esp_4.jpg" alt="Tableau de bord réel : voyant ABS seul allumé" loading="lazy"></figure>
          </div>
          <p class="image-caption">Quand ABS et ESP s'allument en même temps que BRAKE, c'est le signe d'un défaut du système de freinage à faire diagnostiquer sans attendre.</p>
        </div>

        <div class="v2-carte">
          <span class="v2-etiquette">💡 À savoir</span>
          <p><strong>ABS et ESP ne remplacent pas la prudence.</strong> Sur sol mouillé, la distance de freinage reste longue : <strong>adapte ta vitesse</strong>.</p>
        </div>

        <details class="v2-plus">
          <summary>Comprendre pourquoi (le tableau d’origine)</summary>
          <div class="v2-contenu">
          <p class="v2-source">Colonnes d’origine : Système · Rôle · Comment ça se ressent · Bonne réaction</p>
          <div class="v2-ligne-tableau"><span class="v2-cle">Voyant ESP fixe allumé</span><dl>
            <dd>L'ESP est désactivé (manuellement ou défaut). Sur piste ou neige : certains conducteurs le coupent volontairement. Sur route normale : le rallumer immédiatement.</dd></dl></div>
          <p><strong>💡 À savoir</strong> — ABS et ESP ne remplacent pas la prudence. Ils corrigent, mais ne font pas de miracles. La distance de freinage reste longue sur sol mouillé — adapte ta vitesse.</p>
          </div>
        </details>
        ${suite(3, 3)}
        </section>
      </div>
      ${RETOUR}
    </div>`; };
})();
