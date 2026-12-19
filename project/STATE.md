# COUNTDOWN — État du projet

> **Statut :** état opérationnel — mise à jour approuvée par le propriétaire  
> **Date de mise à jour :** 2026-12-19  
> **Auteur de la mise à jour :** assistance IA, sur autorisation du propriétaire  
> **Validation :** propriétaire du projet

## Situation

- Dépôt GitHub : `sieni7/countdown`
- Branche principale : `main`
- Phase : réconciliation et stabilisation du socle de gouvernance.
- Sprint en cours : aucun sprint officiellement lancé.
- Application : non initialisée dans ce dépôt.

## État des documents de gouvernance

| Document | Statut connu | Situation |
|---|---|---|
| `README.md` | publié | Point d'entrée documentaire, aligné sur les statuts connus. |
| `docs/PROJECT_REFERENCE.md` | proposé | Référence de gouvernance en attente de validation explicite. |
| `project/agents/BUILDER_CONTRACT.md` | validé, version 1.0 | Contrat procédural applicable ; protections techniques non garanties sans contrôle vérifié. |
| `project/agents/AUDITOR_CONTRACT.md` | validé, version 1.0 | Contrat procédural applicable ; permissions techniques non garanties sans contrôle vérifié. |
| `project/workflow/WORKFLOWS.md` | proposé, version 0.1 | Réconcilié ; validation finale en attente après réaudit ciblé. |

La contradiction entre les en-têtes validés des contrats et leurs anciennes clauses finales a été corrigée. Les clauses finales distinguent désormais explicitement l'applicabilité procédurale de la mise en œuvre des protections techniques.

Les workflows distinguent désormais trois décisions humaines séparées :
1. acceptation et clôture du sprint ;
2. autorisation de fusion vers la branche principale ;
3. autorisation de publication ou de mise à disposition.

L'acceptation n'entraîne donc pas automatiquement la fusion, et la fusion n'autorise pas automatiquement la publication.

## Résultat de l'audit des workflows

- Verdict indépendant communiqué : **GO WITH RESERVES**.
- Réserve principale : contradiction de statut dans les contrats, désormais corrigée.
- Autres points : suivi des contrôles techniques et distinction entre acceptation, fusion et publication, désormais clarifiés dans les documents concernés.
- Le rapport indépendant a été produit dans une copie locale et n'a pas été commité dans le dépôt à la date de cette mise à jour.
- Un réaudit indépendant ciblé des corrections reste à effectuer avant validation finale de `WORKFLOWS.md`.

## État des contrôles techniques

Aucun contrôle technique ne doit être considéré comme vérifié sans preuve consignée.

| Contrôle | État |
|---|---|
| Protection de la branche principale | non configuré / vérification à consigner |
| Revue humaine obligatoire des changements normatifs | non configuré / à vérifier |
| Contrôle CI des chemins réservés | non configuré |
| Permissions distinctes BUILDER / AUDITOR | non configuré |

Les états seront remplacés par `configuré` ou `vérifié` uniquement après mise en place et, pour le statut vérifié, test documenté. Les règles procédurales des contrats ne constituent pas à elles seules des protections techniques.

## Prochaines actions

1. Faire réaliser le réaudit indépendant ciblé de `WORKFLOWS.md` et des corrections documentaires.
2. Examiner le rapport de réaudit et décider explicitement de la validation ou des corrections restantes.
3. Valider `WORKFLOWS.md` si le résultat est satisfaisant.
4. Décider séparément du statut de `docs/PROJECT_REFERENCE.md`.
5. Préparer progressivement les gabarits et les contrôles Git/CI, selon les besoins réels.
6. Cadrer le Sprint 1 pilote après stabilisation des documents nécessaires.

## Règle de mise à jour

Un agent peut proposer une mise à jour de ce fichier à la suite d'une décision ou d'une clôture. Une mise à jour officielle nécessite une validation humaine et un enregistrement autorisé. Ce fichier reste un résumé opérationnel et ne remplace pas les documents normatifs ni les décisions validées.
