# COUNTDOWN — État du projet

> **Statut :** provisoire  
> **Date de mise à jour :** 2026-12-19  
> **Auteur de la proposition :** assistance IA  
> **Validé par :** en attente

## Situation

- Dépôt GitHub : `sieni7/countdown`
- Branche principale : `main`
- Phase : mise en place du socle de gouvernance.
- Sprint en cours : aucun sprint officiellement lancé.
- Application : non initialisée dans ce dépôt.

## Décisions et orientations

- Organisation simplifiée autour de `agents`, `workflow`, `decisions` et `sprint`.
- Les ADR sont conservés dans `project/decisions/` au démarrage, avec un champ de type.
- L'AUDITOR doit intervenir dans une session indépendante et en lecture seule sur le code.
- Les décisions et mises à jour de l'état officiel restent soumises à validation humaine.

Ces éléments sont des orientations de travail ; leur statut doit être confirmé dans le registre des décisions.

## Prochaines actions proposées

1. Faire valider le socle documentaire.
2. Rédiger les contrats opérationnels BUILDER et AUDITOR.
3. Définir les workflows minimaux.
4. Préparer les gabarits de décision, sprint et rapports.
5. Définir et mettre en place les contrôles Git/CI compatibles avec les outils utilisés.
6. Cadrer le Sprint 1 pilote.

## Règle de mise à jour

Un agent peut proposer une mise à jour de ce fichier à la suite d'une décision ou d'une clôture. La mise à jour officielle nécessite une validation humaine et un commit effectué ou explicitement autorisé par l'humain.
