# COUNTDOWN

Projet de compte à rebours personnalisable, avec identité visuelle, thèmes, partage et ambiance sonore.

## Point d'entrée

Avant toute intervention, chaque intervenant consulte, dans cet ordre :

1. Ce README : organisation et règles communes.
2. [Référence du projet](docs/PROJECT_REFERENCE.md) : exigences et hiérarchie documentaire.
3. [État du projet](project/STATE.md) : situation opérationnelle connue.
4. Le contrat de l'agent concerné dans `project/agents/`.
5. [Workflows opérationnels](project/workflow/WORKFLOWS.md) : processus et transitions.
6. Le cadrage du sprint concerné dans `project/sprint/`.

Les contrats du BUILDER et de l'AUDITOR sont validés et définissent leurs mandats procéduraux. Les workflows restent proposés tant qu'ils n'ont pas reçu une validation humaine explicite. Les limites techniques décrites dans les contrats ne sont pas garanties par GitHub ou l'environnement d'exécution tant que les contrôles correspondants ne sont pas configurés et vérifiés.

## Organisation

- `project/agents/` : contrats opérationnels des agents.
- `project/workflow/` : processus et transitions.
- `project/decisions/` : décisions et ADR, avec identifiants traçables.
- `project/sprint/` : cadrage et planification des sprints.
- `project/STATE.md` : état opérationnel, soumis à validation humaine.
- `docs/` : documentation normative du produit.
- `report/audit_report/` : rapports d'audit indépendants.
- `report/sprint_report/` : rapports d'exécution et de clôture.
- `app/` : code et ressources de l'application.

## Règles communes

- Une proposition n'est pas une décision. Seule une validation humaine explicite rend une décision applicable.
- Le code décrit l'implémentation observée ; il ne définit pas les exigences.
- En cas de contradiction documentaire, l'agent suspend l'action concernée, signale le conflit et demande un arbitrage humain.
- Une décision validée qui modifie une exigence doit être intégrée dans le document normatif concerné avant la clôture du sprint.
- Les autorisations exceptionnelles sont écrites, datées, limitées à une tâche et consignées.
- L'AUDITOR travaille dans une session indépendante, établit ses constats à partir des preuves et ne modifie jamais le code.
- Aucun agent ne s'attribue de droits supplémentaires par interprétation.

## État des contrôles

Les règles déclaratives ne prouvent pas qu'une protection technique est active. Chaque contrôle technique doit être qualifié explicitement comme :

- `non configuré` : absent ou non mis en place ;
- `configuré` : paramétré, mais pas encore vérifié ;
- `vérifié` : son fonctionnement a été testé et une preuve est disponible.

Ne jamais présenter un contrôle comme actif ou vérifié sans preuve.

## Statut

Ce dépôt dispose d'un socle de gouvernance en cours de stabilisation. Les contrats du BUILDER et de l'AUDITOR sont validés. Les workflows, la référence du projet, les gabarits et les contrôles techniques conservent chacun leur statut propre ; une proposition ne devient applicable qu'après validation humaine explicite. La validation d'une règle procédurale ne prouve pas que son contrôle technique est actif.
