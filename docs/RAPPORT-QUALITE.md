> Version actuelle : voir [le rapport v1.1.0](RAPPORT-QUALITE-v1.1.md). Les constats ci-dessous sont conservés comme historique v1.0.0.

# Rapport de qualité — Cas réel du Challenge Automne

## Résultat actuel

Compilation Vite 8.4.3 réussie et contrôle des 25 liens Markdown locaux conforme. Sept ensembles de preuves couvrent M01 à M07. L’avant/après est issu des commits réels 0bf2b15 et 04fe206 de S25.

Recette Chromium isolé 156.0.8078.4 : 27/27 contrôles réussis. Rapport brut : recette-navigateur.json. Date UTC : 2026-12-18T16:14:09.148Z.

## Vérifications effectuées

- Accueil HTTP 200, treize vues et sept cartes.
- Absence de débordement horizontal global sur bureau 1440 px et mobile 390 px.
- Notes d’animation, dialogue de source et retour du focus après Échap.
- Sélection P05 dans l’algorithme et consultation du pseudo-code.
- Projection avec une seule vue, navigation au clavier et sortie par Échap.
- Export réel de la fiche Markdown et vérification de son contenu.
- Ressources de téléchargement servies en HTTP 200.
- Aucune exception JavaScript ni erreur HTTP locale pendant le scénario.
- Capture bureau et mobile examinée. Capture d’organigramme conservée après correction du sens de lecture en serpentin.

## Incidents corrigés pendant la production

Le premier contrôle de liens a repéré un lien original d’audit dans un extrait source : les extraits sont désormais des citations littérales en bloc, avec provenance séparée. Le lien relatif d’origine n’est pas présenté comme une ressource de cette nouvelle publication.

La première recette a interrompu la lecture du téléchargement car les téléchargements n’étaient pas explicitement acceptés dans le contexte de test. Configuration du navigateur de recette corrigée, puis scénario complet réussi.

Les outils interactifs de contrôle du navigateur et du bureau n’ont pas démarré sur le poste. La recette utilise le Chromium de test déjà installé, via Playwright en environnement isolé. Aucun profil personnel n’est utilisé.

## Limites

Aucun lecteur d’écran ni appareil physique testé. Les rapports historiques des anciens ateliers gardent leurs dates et réserves ; leurs recettes ne sont pas rejouées. Aucun résultat individuel d’apprentissage n’est mesuré. Le contrôle technique et l’autorisation de publication ne constituent pas une certification pédagogique.

## Publication

La preuve de création du dépôt, de push et de déploiement sera conservée dans PUBLICATION.md après exécution. La copie publique de ce rapport sera actualisée avec les constats effectifs.

## Recette publique effectuée

27/27 contrôles réussis sur l’URL Pages réelle. Rapport recette-navigateur-public.json. Première exécution Actions 50347691641 : success. Les ressources et les interactions décrites ont été vérifiées sur la publication. Aucun appareil physique ni lecteur d’écran testé.
