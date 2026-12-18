# Avant/après réel — Correction de la palette S25

## Deux états issus du même dépôt

Dépôt : atelier-seance-25-ln-ia. Fichier : src/styles.css.

- Avant : commit `0bf2b15`, palette sombre, color-scheme dark et fond #06111f.
- Après : commit `04fe206`, palette claire, color-scheme light et fond #f7f5ef.
- Motif documenté dans le commit : retrouver la palette claire bleu nuit et or des ateliers LN-IA.

Les deux versions ont été lues avec git show, puis leur diff calculé avec git diff. Aucune version n’a été reconstruite. La présentation conserve les deux blocs de variables CSS et le diff.

[Avant](../preuves/palette-avant.css) · [Après](../preuves/palette-apres.css) · [Diff exact](../preuves/correction-palette.diff) · [Contrôle de lecture](../preuves/avant-apres.json).

## Portée

Le test documentaire vérifie l’existence des deux versions et la différence des variables. Le test actuel de la nouvelle présentation concerne son propre build et ses interactions. Les anciens ateliers ne sont pas recompilés dans cette tâche. Le diff établit le changement du code, sans mesurer un effet sur les apprentissages.

## Démonstration en séance

Ouvrir le diff, retrouver une ligne supprimée et sa nouvelle valeur, expliquer le motif, puis distinguer ce constat de la vérification visuelle de l’application. Faire montrer aux participants une correction réelle de leur propre projet.
