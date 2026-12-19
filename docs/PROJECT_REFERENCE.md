# COUNTDOWN — Référence du projet

> **Statut :** proposé  
> **Date :** 2026-12-19  
> **Auteur :** équipe projet / assistance IA  
> **Validé par :** en attente

## 1. Objet

COUNTDOWN est un projet de compte à rebours personnalisable. Le présent document a vocation à devenir la référence normative centrale du projet, après validation humaine.

Ce document initial fixe uniquement les règles de gouvernance documentaire. Il ne vaut pas validation des choix fonctionnels ou techniques de l'application.

## 2. Hiérarchie des sources

Pour déterminer les exigences applicables, respecter l'ordre suivant :

1. Décisions explicitement validées par l'humain.
2. Le présent document de référence.
3. Spécifications fonctionnelles et techniques validées.
4. Cadrage et critères d'acceptation du sprint validé.
5. Code de l'application, qui constitue une preuve de l'implémentation et non une source normative.

Les rapports d'audit et de sprint constatent des faits et des résultats ; ils ne modifient pas, à eux seuls, les exigences.

## 3. Gestion des contradictions

Lorsqu'un agent détecte une contradiction, une information manquante ou une exigence ambiguë :

- il suspend uniquement l'action affectée ;
- il identifie précisément les documents et passages en conflit ;
- il décrit l'impact ;
- il sollicite un arbitrage humain ;
- il ne choisit pas silencieusement une interprétation.

## 4. Cycle de vie des décisions

Chaque décision reçoit un identifiant unique, par exemple `DEC-001` ou `ADR-001`, et un statut parmi :

- `proposé`
- `provisoire`
- `validé`
- `abandonné`

Une décision validée est conservée dans `project/decisions/`. Si elle modifie une exigence, le document normatif concerné est mis à jour avant la clôture du sprint. L'historique de décision assure la traçabilité ; la référence et les spécifications à jour exposent la règle actuellement applicable.

## 5. Autorité et modifications

Aucun agent ne peut modifier de sa propre initiative les documents normatifs, les contrats d'agents ou les décisions validées. Toute modification requiert une autorisation humaine explicite, écrite et limitée.

Une autorisation ponctuelle précise au minimum : identifiant, agent, tâche, ressource ou chemin concerné, action autorisée, date et autorité approbatrice.

## 6. État du projet

`project/STATE.md` est un résumé opérationnel, pas une source normative. Un agent peut proposer sa mise à jour. La version officielle est validée et enregistrée par l'humain.

## 7. Contrôle et évolution

Les règles déclaratives doivent être complétées par des workflows et, lorsque possible, des contrôles techniques : permissions d'accès, protection de branche, revue obligatoire et contrôles CI.

Toute évolution de cette référence suit une proposition documentée et une validation humaine explicite.
