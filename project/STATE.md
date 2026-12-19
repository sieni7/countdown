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
| `project/workflow/WORKFLOWS.md` | proposé, version 0.1 | Réconcilié ; peut être soumis à la validation finale du propriétaire, avec la réserve résiduelle sur le suivi des contrôles. |

La contradiction entre les en-têtes validés des contrats et leurs anciennes clauses finales a été corrigée. Les clauses finales distinguent désormais explicitement l'applicabilité procédurale de la mise en œuvre des protections techniques.

Les workflows distinguent désormais trois décisions humaines séparées :
1. acceptation et clôture du sprint ;
2. autorisation de fusion vers la branche principale ;
3. autorisation de publication ou de mise à disposition.

L'acceptation n'entraîne donc pas automatiquement la fusion, et la fusion n'autorise pas automatiquement la publication.

## Résultat du réaudit indépendant

- Verdict recommandé : **GO WITH RESERVES**.
- Les réserves initiales sur le statut des contrats et la séparation entre acceptation, fusion et publication sont levées.
- La réserve sur le suivi des contrôles techniques est partiellement levée : la précédente présentation mélangeait le statut du contrôle et l'action restant à effectuer.
- La vérification GitHub confirme que la branche `main` n'est pas protégée. Aucune protection non vérifiée n'est présentée comme active.
- Le rapport détaillé `REAUDIT_WORKFLOWS.md` a été créé dans une copie locale ; il n'a pas été poussé dans le dépôt.
- Aucun document audité n'a été modifié par le réaudit.
- `WORKFLOWS.md` peut être soumis à la validation finale du propriétaire, la réserve résiduelle étant signalée.

## État des contrôles techniques

Aucun contrôle technique ne doit être considéré comme configuré ou vérifié sans preuve consignée.

| Contrôle | Statut | Action restante |
|---|---|---|
| Protection de la branche principale | non configuré | Configurer la protection, puis vérifier et consigner le résultat. |
| Revue humaine obligatoire des changements normatifs | non configuré | Définir et mettre en place le mécanisme de contrôle ; en vérifier ensuite l'application. |
| Contrôle CI des chemins réservés | non configuré | Mettre en place le contrôle CI, puis tester et consigner son comportement. |
| Permissions distinctes BUILDER / AUDITOR | non configuré | Définir et configurer les permissions ; vérifier effectivement leur séparation. |

**Taxonomie des statuts :**
- `non configuré` : le contrôle n'est pas mis en place ;
- `configuré` : le contrôle est mis en place, mais son fonctionnement n'a pas encore été vérifié par un test documenté ;
- `vérifié` : le fonctionnement du contrôle a été testé et la preuve est consignée.

Les actions restantes sont suivies séparément du statut. Elles ne constituent pas des statuts supplémentaires. Les règles procédurales des contrats ne constituent pas à elles seules des protections techniques.

## Prochaines actions

1. Soumettre `project/workflow/WORKFLOWS.md` à la validation finale du propriétaire, en signalant la réserve résiduelle sur les contrôles techniques.
2. Enregistrer explicitement la décision du propriétaire et mettre à jour les statuts documentaires en conséquence.
3. Décider séparément du statut de `docs/PROJECT_REFERENCE.md`.
4. Préparer progressivement les gabarits et les contrôles Git/CI, selon les besoins réels.
5. Cadrer le Sprint 1 pilote après stabilisation des documents nécessaires.

## Règle de mise à jour

Un agent peut proposer une mise à jour de ce fichier à la suite d'une décision ou d'une clôture. Une mise à jour officielle nécessite une validation humaine et un enregistrement autorisé. Ce fichier reste un résumé opérationnel et ne remplace pas les documents normatifs ni les décisions validées.
