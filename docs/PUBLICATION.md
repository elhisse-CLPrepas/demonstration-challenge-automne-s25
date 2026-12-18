> Version actuelle : [publication v1.1.0](PUBLICATION-v1.1.md). Le relevé ci-dessous conserve la première publication v1.0.0.

# Publication réelle — Challenge Automne S25

## Dépôt et site

- Dépôt : https://github.com/elhisse-CLPrepas/demonstration-challenge-automne-s25
- Pages : https://elhisse-clprepas.github.io/demonstration-challenge-automne-s25/
- Première exécution Pages réussie : https://github.com/elhisse-CLPrepas/demonstration-challenge-automne-s25/actions/runs/50347691641
- Commit de première publication : 8c49f0b17677902c4e32b67be4a0c707a984179eaf6039879ea749b652d167ff.

## Contrôle public effectué

Recette isolée sur la vraie URL Pages : 27/27 vérifications réussies, date UTC 2026-12-18T16:19:12.237Z. Rapport : recette-navigateur-public.json. Accueil et ressources HTTP 200, treize vues, sept preuves, notes, sources, projection, clavier, algorithme et export Markdown contrôlés. Affichage bureau 1440 px et mobile 390 px sans débordement global. Aucune exception JavaScript ni ressource locale en erreur.

## Historique et transport

Le dépôt distant a d’abord été confirmé vide, puis initialisé avec le README. Le serveur Git annonce SHA-256. Les premières tentatives locales SHA-1 ont donc échoué ; leurs historiques sont conservés hors de ce dépôt dans les sauvegardes locales du dossier de production. Un nouveau dépôt SHA-256 a récupéré la branche distante initiale, puis ajouté les sources et rapports. Le push réussi est une avance normale de main, sans force ni perte d’historique distant.

Le premier diagnostic sur le sens de l’incompatibilité était inversé. Le message explicite client sha1 / serveur sha256 a permis la correction. Aucun fichier applicatif ni atelier source n’a été perdu ou réécrit pour résoudre le transport.

## Reprise

Le dépôt local se trouve dans demonstration-challenge-automne-s25 sous l’atelier S25. main suit origin/main. Chaque push déclenche la vérification et Pages. Les modifications de rapports et une correction de séparateur de chemin affiché font l’objet du commit de finalisation suivant. Les limites de recette figurent dans RAPPORT-QUALITE.md.
