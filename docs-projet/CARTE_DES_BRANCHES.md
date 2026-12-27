# Carte des branches — Mécano à Bord

**À jour au 26/12/2026.** ⚠️ Cette copie est tenue sur la branche `formation-v2` (demande de Pascal du 26/12) ; la version du 18/10 reste sur `docs-backlog-010b` : à réunir à la fusion (même fichier créé des deux côtés → conflit attendu, garder la plus récente). Claude Code la met à jour à chaque
création, fusion ou suppression de branche (règle de Pascal, 18/10/2026). Deux dépôts Git distincts (voir CLAUDE.md, « État Git ») :

- **Dépôt principal** `chathuant-pascal/mecano-a-bord` (docs + formation web) — dossier racine `Mecano A Bord/`
- **Dépôt app** `chathuant-pascal/mecano-a-bord-app` (application Flutter) — dossier `Mecano A Bord/mecano_a_bord/`

Légende : 🟢 prête / à jour · 🟡 travail en cours · 🔴 bloquée · ⚪ terminée (gardée pour mémoire) · 🔒 locale, jamais poussée

---

## Dépôt app (`mecano-a-bord-app`)

| Branche | Contenu | État | Attend |
|---|---|---|---|
| `main` | Version de référence de l'app (`668709b`) — contient B85 (formation dans l'app depuis l'accueil) et le **correctif e-mail** (adresse unique `mecanoabord@gmail.com`), **pas encore le 010B** : ne pas installer sur le Samsung depuis `main` | 🟢 | — |
| `correctif-010b` | Correctif 010B : 010B = pression d'admission, plus jamais lue comme pression d'huile ; plage 0-255 kPa ; règle « électrique ? » ; message huile une fois par véhicule (`88f24c7`, 375 tests) | 🟡 poussée | **Test en vraie voiture** (Samsung + Vgate), puis documentation, revue de commit, fusion dans `main` — **prochaine fusion** |
| `generateur-licences` | **B88** : générateur de codes de licence (`crypto.randomInt`, 32 caractères sans 0/O/1/I) et script `outils-licences/creer-licence.js` lancé par Pascal (lots de 1 à 100, `--lot`, `--essai`), aucun e-mail dans Firebase ; 23 tests (émulateur) (`35eaed4`). Créée le 18/10/2026 depuis `main` `668709b` | 🟡 commitée en local | Envoi sur GitHub (accord de Pascal), premier lancement réel par Pascal dans Cloud Shell (`--essai` d'abord), revue, fusion dans `main` |
| `tableau-de-bord-socle` | Socle du tableau de bord (étapes A0 à A4 du plan) : `.firebaserc` (projet `mecano-a-bord`, cible `pilotage` → site `mab-pilotage`), émulateur Firestore, puis règles `pilotage/*` et `pilotage_incidents/*`, site Flutter Web (connexion Google réservée à 2 comptes, 7 onglets dont 3 grisés), script du rôle admin | 🟡 en cours (créée le 18/10/2026 depuis `main` `2c28bf5`) — **A0 à A3 faits** ; **A4 en cours** : commit de sauvegarde `896f30c` « WIP A4 — non validé, essais en cours » (hébergement, en-têtes de sécurité, icônes fond doré), publié **seulement** sur l'adresse d'essai `mab-pilotage--essai-cqxfsy0o.web.app` (expire le 25/10/2026) | Essais de Pascal, puis commit A4 final, publication du vrai site, revue et fusion dans `main`. ⚠️ **Ne jamais publier les règles Firestore depuis `main` tant que cette branche n'est pas fusionnée** (cela effacerait les règles du tableau de bord) |
| `chantier-confidentialite` | Écran Politique de confidentialité généré depuis le texte maître (B72) + retrait du VIN de l'assistant IA (`94e1a51`) | 🔴 poussée | **SIRET**, mention TVA, médiateur (décision du 12/10), puis vérification Samsung (B79). ⚠️ **À sa fusion** : conflit attendu sur `privacy_policy_screen.dart` avec le correctif e-mail → **garder la version de la confidentialité** ; puis adapter le générateur `generer_ecran_confidentialite.py` pour qu'il écrive `kEmailClient` (sinon 2 tests de `test/email_contact_test.dart` échouent : écran qui n'utilise pas la constante, adresse écrite en dur à 2 endroits) |
| `chantier-siret` | SIRET dans les mentions légales et l'écran de confidentialité (`68fddb6`) | 🟡 poussée | Revue, fusion (voir dépôt principal) |
| `chantier-remarques-ines` | Carte de l'accueil « Tu en es au module X » + Reprendre, 407 tests (`faf6866`). Créée depuis `chantier-siret` | 🟡 poussée | Revue de commit, test Samsung, fusion |
| `essai-samsung-siret` | 010B + SIRET, uniquement pour l'APK du Samsung (`29ed6c4`) | 🔒 locale | Rien : jamais poussée, jamais fusionnée |
| `essai-local-samsung` | Combinaison **010B + B4 + correctif e-mail**, uniquement pour compiler l'APK installé sur le Samsung (`d5b39e3`, 390 tests, installé le 18/10 à 17:02) — c'est la version actuellement sur le Samsung | 🔒 locale | **Rien** : jamais poussée (hook `pre-push` local), jamais fusionnée. Sert au test voiture du 010B. À supprimer quand le 010B sera dans `main` |

## Dépôt principal (`mecano-a-bord`)

| Branche | Contenu | État | Attend |
|---|---|---|---|
| `main` | Docs et formation web publiées (GitHub Pages) (`bd97924`) | 🟢 | — |
| `docs-backlog-010b` | Backlog B70, B80 à B85 ; journal EVOLUTION du 18/10 (B85) ; règle de nommage de la formation et règle de la carte (CLAUDE.md) ; cette carte des branches | 🟡 poussée | **Revue**, puis fusion dans `main` (aucun blocage SIRET) |
| `chantier-pilotage` | Plan du centre de pilotage (7 onglets, ordre des chantiers) — le code est sur `tableau-de-bord-socle` (dépôt app) | 🟡 poussée | Début du socle A0-A4 (après le 010B) |
| `chantier-cgv` | CGV définitives, backlog B71-B76, CLAUDE.md V5.1 (`c30d3c2`) | 🔴 poussée | **SIRET**, mention TVA, médiateur, relecture juridique ; correction du seuil de garantie (Module 1, B84) |
| `chantier-confidentialite` | Contient `chantier-cgv` + politique de confidentialité (B72), pages publiques, plan OBD-BLE (`8b95d0c`) | 🔴 poussée | **SIRET**, mention TVA, médiateur (décision du 12/10) |
| `chantier-siret` | SIRET 531 007 128 00071 : textes maîtres, pages publiques, mentions légales de la formation (`8e81556`). Créée depuis `chantier-confidentialite` | 🔴 poussée | Orthographe Cluny / Clugny (B93), revue, fusion |
| `chantier-remarques-ines` | Remarques d'Inès sur la formation actuelle (B95) (`c25325b`). Créée depuis `chantier-siret` | 🟡 poussée | Revue, test Samsung, fusion dans `main` (bloquée par B72) |
| `formation-v2` | **Formation V2 d'essai** dans `formation-web-v2/` (B96), à côté de l'actuelle, jamais publiée ; cette carte (`8390b83` + docs du 26/12). Créée le 26/12/2026 depuis `chantier-remarques-ines` | 🟡 poussée | Comparaison par Pascal, décisions des points à valider. **Aucune fusion ni rien vers `main`** sans accord de Pascal |
| `backup-avant-reorganisation` | Sauvegarde, entièrement contenue dans `main` (locale seulement) | ⚪ | Rien (conservée, décision de Pascal) |

## Travail non commité dans la copie de travail (dépôt principal)

La copie de travail du dépôt principal est sur `chantier-confidentialite`. `docs-projet/BACKLOG.md`
y porte B70, B80 à B84 (déjà à l'abri sur `docs-backlog-010b`) et la mise à jour de **B74**
(qui n'existe que sur `chantier-cgv` / `chantier-confidentialite` : elle partira avec ce chantier).

## Branches supprimées

| Date | Branche | Dépôt | Raison |
|---|---|---|---|
| 18/10/2026 | `chantier-tutoriels-video` | app | Entièrement contenue dans `main` (vérifié en local et sur GitHub) |
| 18/10/2026 | `chantier-tutoriels-video` | principal | Entièrement contenue dans `main` (vérifié en local et sur GitHub) |
| 18/10/2026 | `formation-publique` | principal | Entièrement contenue dans `main` (vérifié en local et sur GitHub) |
| 18/10/2026 | `correctif-formation-events` | app | Fusionnée dans `main` (`2c28bf5`, B85), puis vérifiée entièrement contenue (local et GitHub) |
| 18/10/2026 | `correctif-email-contact` | app | Fusionnée dans `main` (`668709b`, adresse client unique ; contexte : `contact@mecanoabord.fr` sans boîte, redirections OVH `.fr` et `.com` → `mecanoabord@gmail.com` en place depuis le 18/10), puis vérifiée entièrement contenue (local et GitHub) |

## ⚠️ Règle Firestore

**Ne jamais publier les règles Firestore (`firebase deploy --only firestore:rules`) depuis `main` (dépôt app) tant que `tableau-de-bord-socle` n'est pas fusionnée** : le `firestore.rules` de `main` ne contient pas les règles du tableau de bord, une publication les effacerait (l'app ne serait pas touchée, mais le tableau de bord serait coupé). Toujours publier avec `--only firestore:rules` (jamais un `firebase deploy` complet).

## Ordre de fusion prévu

1. ~~`correctif-formation-events` → `main` (app)~~ — **fait le 18/10/2026** (`2c28bf5`).
2. `correctif-010b` → `main` (app), après le test voiture — **prochaine**.
2 bis. `tableau-de-bord-socle` → `main` (app), après A1-A4 et revue.
2 ter. ~~`correctif-email-contact` → `main` (app)~~ — **fait le 18/10/2026** (`668709b`).
2 quater. `generateur-licences` → `main` (app), après le premier lancement réel et la revue (B88 passe avant A4, décision du 18/10).
3. `docs-backlog-010b` → `main` (principal).
4. `chantier-cgv` puis `chantier-confidentialite` → `main`, après le SIRET.
5. Suppression de `essai-local-samsung` (avec l'accord de Pascal).

## Mise à jour du 26/12/2026

- Dépôt principal : ajout de `chantier-siret`, `chantier-remarques-ines` et `formation-v2` (toutes poussées, identiques à GitHub). Dépôt app : ajout de `chantier-siret`, `chantier-remarques-ines` (poussées) et `essai-samsung-siret` (locale). Aucune branche supprimée.
- Lignes des autres branches **non revérifiées** en détail depuis le 18/10 (seuls les noms et les derniers commits ont été relus).
