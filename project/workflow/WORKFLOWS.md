# COUNTDOWN — Workflows opérationnels

> **Statut :** proposé — validation humaine requise  
> **Version :** 0.1  
> **Date :** 2026-12-19  
> **Objet :** décrire les enchaînements minimaux entre le propriétaire du projet, le BUILDER et l'AUDITOR.

## 1. Principes communs

1. Aucun sprint ne démarre sans cadrage et critères d'acceptation explicitement validés par le propriétaire du projet.
2. Le BUILDER réalise le travail autorisé ; l'AUDITOR l'évalue indépendamment ; le propriétaire arbitre, accepte et clôture.
3. Une proposition, un rapport ou un verdict d'agent ne vaut pas validation humaine.
4. Les documents normatifs et les décisions ne sont modifiés qu'avec autorisation humaine explicite.
5. Toute étape doit laisser une trace vérifiable : cadrage, décision, rapport, preuve de test ou validation.
6. Si une contradiction ou un blocage affecte une action, seul le travail concerné est suspendu. L'agent expose le problème et demande un arbitrage.

## 2. Workflow A — Préparation et autorisation d'un sprint

**Acteurs :** propriétaire du projet, avec contribution éventuelle du BUILDER.

### Entrées
- référence et spécifications applicables ;
- décisions validées ;
- état opérationnel du projet ;
- besoin ou objectif du sprint.

### Séquence
1. Le propriétaire définit l'objectif et le périmètre envisagé.
2. Le BUILDER peut analyser la faisabilité et signaler risques, dépendances, ambiguïtés et tâches nécessaires.
3. Le cadrage du sprint est préparé avec, au minimum :
   - identifiant et objectif ;
   - périmètre inclus et exclusions ;
   - tâches et livrables attendus ;
   - critères d'acceptation testables ;
   - stratégie et preuves de test attendues ;
   - dépendances, risques et points ouverts ;
   - conditions de suspension et éléments nécessitant arbitrage.
4. Le propriétaire examine le cadrage et arbitre les points ouverts.
5. Le propriétaire valide explicitement le cadrage et autorise le démarrage.
6. Le cadrage validé est enregistré dans `project/sprint/`. Les décisions nécessaires sont consignées dans `project/decisions/`.

### Sortie / porte de contrôle
**Sprint autorisé** uniquement si le périmètre, les critères d'acceptation et les livrables sont explicites et validés. Sans validation explicite, le sprint reste en préparation.

## 3. Workflow B — Exécution par le BUILDER

**Acteur responsable :** BUILDER.

### Entrées
- cadrage de sprint validé ;
- sources normatives applicables ;
- contrat BUILDER validé ;
- autorisations particulières, le cas échéant.

### Séquence
1. Le BUILDER confirme qu'il a consulté les sources applicables et reformule brièvement le périmètre autorisé.
2. Il vérifie que les accès et ressources nécessaires sont disponibles.
3. Il réalise les tâches dans les chemins autorisés par son contrat.
4. Il exécute les tests prévus et conserve les résultats reproductibles.
5. En cas d'écart, d'ambiguïté ou de changement de périmètre nécessaire, il suspend l'action affectée et demande un arbitrage. Il ne modifie pas seul le cadrage.
6. Il prépare un rapport de sprint dans `report/sprint_report/` comprenant :
   - tâches réalisées et non réalisées ;
   - fichiers et composants modifiés ;
   - tests exécutés et résultats ;
   - critères satisfaits, non satisfaits ou non vérifiés ;
   - écarts, risques et réserves ;
   - preuves permettant la vérification ;
   - éventuelles propositions de décision ou de changement.
7. Il remet les livrables à l'AUDITOR et signale que le travail est prêt pour audit.

### Sortie / porte de contrôle
Le travail passe à l'audit lorsque les livrables, le rapport et les preuves sont disponibles. « Prêt pour audit » ne signifie ni conforme ni accepté.

## 4. Workflow C — Audit indépendant

**Acteur responsable :** AUDITOR.

### Entrées
- cadrage et critères d'acceptation validés ;
- sources normatives et décisions applicables ;
- livrables et preuves accessibles ;
- contrat AUDITOR validé.

### Séquence
1. L'AUDITOR démarre dans une session distincte de celle du BUILDER.
2. Il consulte lui-même les sources normatives et confirme le périmètre d'audit.
3. Il examine directement les livrables, changements et preuves ; les déclarations du BUILDER ne remplacent pas les vérifications.
4. Il évalue chaque critère d'acceptation : conforme, non conforme ou non vérifiable, avec preuve et explication.
5. Il consigne les défauts, leur impact, leur localisation et les éléments qui restent incertains.
6. Il rédige un rapport indépendant dans `report/audit_report/`.
7. Il formule un verdict motivé en utilisant l'échelle de verdict approuvée par le projet. Si cette échelle n'est pas encore définie, il signale cette lacune et présente toute qualification comme proposition, non comme règle établie.
8. Il transmet le rapport au propriétaire du projet et au BUILDER pour la suite du processus.

### Sortie / porte de contrôle
Le rapport d'audit constitue le résultat du contrôle, pas une décision d'acceptation. Le propriétaire décide de poursuivre vers la clôture, d'autoriser des corrections, de demander un complément d'audit ou d'arbitrer une réserve.

## 5. Workflow D — Correction et réaudit

**Acteurs :** propriétaire du projet, BUILDER, puis AUDITOR.

### Déclencheur
Le rapport d'audit révèle un ou plusieurs critères non satisfaits, des preuves insuffisantes ou des réserves nécessitant une décision.

### Séquence
1. Le propriétaire examine le rapport et décide explicitement :
   - d'autoriser un plan de correction ;
   - de demander une clarification ou une preuve complémentaire ;
   - d'accepter une réserve, si cela est compatible avec les règles du projet ;
   - de modifier le périmètre par un arbitrage formel ;
   - ou d'arrêter le sprint.
2. Si des corrections sont autorisées, le BUILDER prépare un plan reliant chaque constat à une action et à un test de vérification.
3. Le BUILDER exécute les corrections dans son périmètre autorisé, sans modifier le rapport d'audit initial.
4. Il produit un rapport de correction dans `report/sprint_report/`, avec les fichiers touchés, les tests et les preuves.
5. L'AUDITOR, dans une session indépendante, vérifie les corrections et les éventuelles régressions.
6. Il publie un rapport de réaudit qui référence les constats initiaux et indique pour chacun : corrigé, non corrigé, partiellement corrigé ou non vérifiable.
7. Le propriétaire décide de la suite.

### Escalade
Si les corrections échouent, si un défaut réapparaît ou si le périmètre doit être modifié, le BUILDER remet un dossier factuel comprenant :
- les constats initiaux ;
- les corrections tentées ;
- les résultats des vérifications ;
- les défauts encore présents ;
- les risques et conséquences ;
- les options et décisions attendues.

Le propriétaire arbitre la suite. **Aucun nombre maximal de cycles de correction n'est fixé par le présent workflow** : ce seuil reste à décider explicitement.

### Sortie / porte de contrôle
Un réaudit n'efface jamais le rapport initial. L'historique des constats, corrections et résultats reste consultable.

## 6. Workflow E — Acceptation, clôture et mise à jour de STATE

**Acteur décisionnaire :** propriétaire du projet.

### Entrées
- livrables du sprint ;
- rapport du BUILDER ;
- rapport d'audit et, le cas échéant, rapports de correction/réaudit ;
- liste des critères d'acceptation et des réserves.

### Séquence
1. Le propriétaire examine les résultats et le verdict de l'AUDITOR.
2. Il décide explicitement :
   - d'accepter le sprint ;
   - d'accepter avec réserves clairement consignées ;
   - de refuser l'acceptation et de demander une suite ;
   - ou de suspendre/arrêter le sprint.
3. Les réserves acceptées sont consignées avec leur justification, leur impact et leur traitement ultérieur éventuel. L'acceptation d'une réserve ne doit jamais être attribuée à un agent.
4. Les décisions prises sont enregistrées dans `project/decisions/` si elles ont une portée durable.
5. Si une décision modifie une exigence, le document normatif concerné est mis à jour par l'humain ou après autorisation écrite explicite, avant la clôture documentaire du sprint.
6. Le BUILDER peut proposer une mise à jour de `project/STATE.md`, mais ne la rend pas officielle.
7. Le propriétaire valide et enregistre la mise à jour de STATE ainsi que les rapports finaux.
8. Le sprint est déclaré accepté et clôturé sur le plan du projet uniquement après la décision explicite du propriétaire et la validation de la mise à jour documentaire prévue ci-dessus.
9. **Fusion Git :** après l'acceptation du sprint, le propriétaire décide séparément d'autoriser ou non la fusion des changements concernés vers la branche principale. L'acceptation du sprint n'effectue pas automatiquement la fusion. La fusion vers `main` reste une action sous autorité humaine ; si une protection technique existe, son état doit être vérifié conformément à la section 8.
10. **Publication :** après la fusion, le propriétaire décide séparément d'autoriser ou non la publication ou la mise à disposition du livrable. Une fusion ne vaut pas autorisation de publication. Si aucune publication n'est prévue pour le sprint, cette étape est notée « sans objet ».
11. Les trois événements — acceptation du sprint, fusion Git et publication — sont consignés séparément avec leur date, leur périmètre et la référence du commit ou de la version concernée, le cas échéant.

### Sortie / portes de contrôle
La décision d'acceptation, l'autorisation de fusion et l'autorisation de publication sont trois décisions distinctes du propriétaire. Aucun rapport de sprint, verdict d'audit ou événement Git ne vaut automatiquement décision pour l'étape suivante.

## 7. Traçabilité minimale

Pour chaque sprint, conserver les éléments suivants, selon leur existence :

- cadrage validé et critères d'acceptation ;
- décisions et arbitrages associés ;
- rapport d'exécution du BUILDER ;
- preuves de tests ;
- rapport d'audit ;
- plans et rapports de correction ;
- rapports de réaudit ;
- décision d'acceptation ou de clôture ;
- mise à jour validée de STATE.

Les rapports doivent se référencer mutuellement par identifiant de sprint, version ou commit afin de permettre de reconstituer la séquence.

## 8. Contrôles techniques — état distinct de la règle

Le présent workflow décrit le fonctionnement attendu. Il ne prouve pas que les protections techniques sont déjà actives.

L'état des contrôles techniques du dépôt est suivi de manière centralisée dans `project/STATE.md`, conformément aux définitions de `docs/PROJECT_REFERENCE.md` :
- `non configuré` ;
- `configuré` ;
- `vérifié`, avec preuve.

Le rapport de chaque sprint mentionne les contrôles techniques pertinents pour les changements réalisés et renvoie aux preuves disponibles. Il ne redéfinit pas leur état global et ne présente jamais un contrôle comme vérifié sans preuve.

La fusion vers la branche principale reste réservée à une validation humaine. Tant que la protection de branche n'est pas effectivement configurée et testée, cette règle doit être appliquée comme procédure manuelle et ne doit pas être présentée comme garantie technique.

## 9. Points à arbitrer avant stabilisation

Les éléments suivants ne sont pas inventés ni considérés comme approuvés par ce document :

1. échelle officielle des verdicts d'audit et leurs conditions d'emploi ;
2. niveaux de gravité des constats et règles associées ;
3. nombre maximal de cycles de correction avant escalade ;
4. conventions précises de branches, commits, pull requests et tags ;
5. mécanismes techniques réellement disponibles selon l'environnement d'exécution des agents.

Ces points peuvent être traités progressivement, en privilégiant le nécessaire au Sprint 1 pilote.

## 10. Statut

Ce document est une proposition de workflow minimal. Il devient applicable après validation humaine explicite. Les règles procédurales ne doivent pas être présentées comme techniquement garanties tant que les contrôles correspondants ne sont pas configurés et vérifiés.
