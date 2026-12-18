# Le challenge par les preuves — LN-IA

Présentation Vite du cas réel du Challenge 100 Jours, Relance Automne 2026. Le projet documente la conception et la maintenance effectives du dispositif : dix preuves, matrice, correction Git réelle, organigrammes, algorithme de sélection et fiche exportable.

## Ouvrir et présenter

Avec Node.js 24 :

```powershell
npm ci
npm run dev
```

Ouvrir l’URL locale affichée, avec le chemin `/demonstration-challenge-automne-s25/`.

- Le menu permet de suivre les 14 vues.
- Projeter ou P masque le menu pour la présentation. Échap quitte ce mode.
- Les flèches et Page précédente/suivante changent d’étape hors des champs de saisie.
- Notes affiche les relances du formateur.
- Chaque carte ouvre une preuve avec extrait, provenance et limite.
- La fiche participant s’exporte en Markdown. Les saisies restent en mémoire dans le navigateur et ne sont pas transmises à un serveur. Exporter avant de fermer ou recharger.
- Imprimer propose une copie papier ou PDF via le navigateur.

## Contrôler et construire

```powershell
npm run check
npm run preview
```

Le contrôle vérifie les preuves, les ressources, les liens Markdown et la base Pages. Les interactions nécessitent la recette navigateur consignée dans docs/RAPPORT-QUALITE.md. `dist/` et `node_modules/` restent générés et exclus de Git.

## Sources et portée

Les extraits consultables sont dans public/preuves/ et leur manifeste. Les dix Markdown de suivi et d’animation sont dans public/documents/. Chaque extrait conserve le chemin relatif, le repère et l’empreinte du document complet sur le poste de production. Aucun répertoire privé, inventaire nominatif ou secret n’est inclus.

La correction réelle de la palette S25 provient des commits 0bf2b15 et 04fe206, fichier src/styles.css. Les rapports historiques gardent leurs dates et leurs réserves. Les exemples fictifs des exercices ne servent pas de preuves d’expériences réelles. Aucun résultat individuel des participants n’est inventé.

## Dépôt et GitHub Pages

Dépôt dédié : https://github.com/elhisse-CLPrepas/demonstration-challenge-automne-s25

Présentation publiée et vérifiée : https://elhisse-clprepas.github.io/demonstration-challenge-automne-s25/

Chaque push sur main exécute le workflow Pages : npm ci, npm run check, puis déploiement de dist. Configuration Pages : source GitHub Actions. La trace effective de publication se trouve dans docs/PUBLICATION.md lorsqu’elle a été exécutée.

Références de configuration : [déploiement Vite sur GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) et [API GitHub Pages](https://docs.github.com/en/rest/pages/pages). Les actions du workflow reprennent les versions épinglées du guide officiel consulté le 18 décembre 2026.

## Maintenir

Modifier src/main.js pour les vues, src/style.css pour l’interface et src/evidence.json pour les métadonnées. Actualiser les extraits et le manifeste ensemble lors d’une nouvelle sélection. Relancer les contrôles, tester les changements puis créer un nouveau commit. Ne pas transférer l’ancien dossier V1 de cas pédagogiques vers cette publication.

Recette publique : 27 contrôles réussis. [Trace de publication](docs/PUBLICATION.md) et [rapport qualité](docs/RAPPORT-QUALITE.md).

## Extension v1.1.0 — Trois preuves GitHub

P08 : PWA réelle du Module 05. P09 : correctif versionné du bouton de mise à jour PWA, commits 2c49fd3 et 12bd928. P10 : dépôt autonome S23 et synchronisation GitHub, commits 9db79c3 et a6f6e10. Les références fixes, extraits et diffs sont inclus. Les tests historiques restent datés ; les vérifications actuelles figurent dans les rapports v1.1.

Rapport actuel : [qualité v1.1.0](docs/RAPPORT-QUALITE-v1.1.md). Les chiffres 27 des recettes précédentes décrivent la v1.0.

Version v1.1.0 publiée : dix preuves, quatorze vues, 37 contrôles réussis localement et publiquement, plus cinq contrôles PWA distincts. [Trace v1.1](docs/PUBLICATION-v1.1.md). [Nouvelles preuves](https://elhisse-clprepas.github.io/demonstration-challenge-automne-s25/#productions-github).
