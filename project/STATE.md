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

## Orientations de travail — non encore enregistrées comme décisions validées

Les éléments ci-dessous sont des orientations provisoires, et non des décisions applicables tant qu'elles n'ont pas reçu un identifiant et une validation humaine dans le registre `project/decisions/`.

- Organisation simplifiée autour de `agents`, `workflow`, `decisions` et `sprint`.
- Les ADR sont conservés dans `project/decisions/` au démarrage, avec un champ de type.
- L'AUDITOR intervient dans une session indépendante, examine directement les preuves et dispose d'un accès en lecture seule au code.
- Les décisions et mises à jour de l'état officiel restent soumises à validation humaine.

## État des contrôles techniques

À la date de cette mise à jour, aucun contrôle technique ne doit être considéré comme vérifié sans preuve consignée.

| Contrôle | État |
|---|---|
| Protection de la branche principale | non configuré / à vérifier |
| Revue humaine obligatoire des changements normatifs | non configuré / à vérifier |
| Contrôle CI des chemins réservés | non configuré |
| Permissions distinctes BUILDER / AUDITOR | non configuré |

Les états seront remplacés par `configuré` ou `vérifié` uniquement après mise en place et, pour le statut vérifié, test documenté.

## Prochaines actions proposées

1. Faire valider le socle documentaire.
2. Rédiger les contrats opérationnels BUILDER et AUDITOR.
3. Définir les workflows minimaux.
4. Préparer les gabarits de décision, sprint et rapports.
5. Définir et mettre en place les contrôles Git/CI compatibles avec les outils utilisés.
6. Cadrer le Sprint 1 pilote.

## Règle de mise à jour

Un agent peut proposer une mise à jour de ce fichier à la suite d'une décision ou d'une clôture. La mise à jour officielle nécessite une validation humaine et un commit effectué ou explicitement autorisé par l'humain.
