# COUNTDOWN — Critères d'acceptation du Sprint 1

**Version :** 1.0  
**Statut :** Validé par le propriétaire  
**Date de validation :** 19 décembre 2026  
**Référence :** [Cadrage du Sprint 1](SPRINT_1.md)

## 1. Objet et règles d'évaluation

Ce document définit les conditions vérifiables d'acceptation du Sprint 1.

Chaque critère reçoit l'un des statuts suivants :

- **Accepté** : conformité démontrée par une preuve vérifiable.
- **Non accepté** : non-conformité constatée.
- **Non vérifié** : test ou preuve manquant.
- **Non applicable** : justification documentée et acceptée par le propriétaire.

Un critère non vérifié ne peut pas être considéré comme accepté.

## 2. Critères fonctionnels

| ID | Critère | Condition d'acceptation |
|---|---|---|
| CA-01 | Chargement | L'application se charge sans erreur bloquante dans la console. |
| CA-02 | Instant cible | La cible est exactement le 1er janvier 2027 à 00:00:00, heure d'Abidjan, soit `2027-01-01T00:00:00Z`. |
| CA-03 | Indépendance du fuseau | Le calcul repose sur un instant absolu et ne varie pas selon le fuseau local du navigateur. |
| CA-04 | Format | L'affichage suit le format `JJJ:HH:MM:SS`, avec trois chiffres pour les jours et deux pour chaque autre unité. |
| CA-05 | Calcul | Les jours, heures, minutes et secondes correspondent exactement au temps restant. |
| CA-06 | Actualisation | Le compte à rebours se met à jour régulièrement et les secondes évoluent correctement. |
| CA-07 | Transitions | Les passages minute/heure/jour respectent les limites de 60 secondes, 60 minutes et 24 heures. |
| CA-08 | Absence de négatif | Aucune unité affichée ne devient négative. |
| CA-09 | Échéance | À l'instant cible et après celui-ci, l'affichage est exactement `000:00:00:00` et y reste. Aucun rechargement ou redirection automatique. |
| CA-10 | Configuration | La date cible peut être modifiée dans la configuration sans réécriture du moteur de calcul. |

## 3. Critères visuels et ergonomiques

| ID | Critère | Condition d'acceptation |
|---|---|---|
| CA-11 | Style LED | Les chiffres reprennent le style d'un afficheur LED rouge à sept segments. |
| CA-12 | Fond et halo | Le fond est noir ; le halo rouge reste léger et ne nuit pas à la lisibilité. |
| CA-13 | Lisibilité | Les chiffres et les unités sont clairement identifiables et suffisamment contrastés. |
| CA-14 | Mobile | Aucun débordement horizontal ni chevauchement ne gêne l'utilisation sur mobile. |
| CA-15 | Desktop | L'affichage reste lisible et correctement proportionné sur ordinateur. |
| CA-16 | Responsive | Le redimensionnement de la fenêtre ne casse pas la disposition. |

## 4. Critères techniques et de gouvernance

| ID | Critère | Condition d'acceptation |
|---|---|---|
| CA-17 | Séparation | HTML, CSS, configuration et logique sont séparés. |
| CA-18 | Maintenabilité | Le code est lisible, organisé et sans duplication injustifiée. |
| CA-19 | Dépendances | Aucune dépendance externe non autorisée n'est introduite. |
| CA-20 | Tests unitaires | Les fonctions essentielles du moteur disposent de tests unitaires. |
| CA-21 | Résultats de tests | Tous les tests et contrôles prévus sont exécutés ; résultats et éventuels échecs sont documentés. |
| CA-22 | Protection de `main` | La protection est active et vérifiée ; push direct, force push et suppression sont interdits ; les changements passent par Pull Request. |
| CA-23 | Branche de sprint | Le travail applicatif est réalisé sur `dev_sprint_1`, créée depuis `main`. |
| CA-24 | Commits | Chaque tâche atomique possède un commit distinct conforme à Conventional Commits. |
| CA-25 | Sprint Report | Le rapport est produit après l'exécution des tests et référence tâches, commits, critères, résultats et réserves. |
| CA-26 | Audit | L'audit indépendant est réalisé après le Sprint Report et examine le code, les preuves et les critères. |
| CA-27 | Décision humaine | Aucune fusion ou publication n'intervient sans décision explicite du propriétaire. |

## 5. Scénarios de tests minimaux

### 5.1 Calcul et limites

1. Temps restant supérieur à 100 jours.
2. Temps restant inférieur à 24 heures.
3. Temps restant inférieur à une heure.
4. Passage de 60 à 59 secondes restantes.
5. Passage d'une minute à la minute précédente.
6. Passage d'une heure à l'heure précédente.
7. Passage d'un jour au jour précédent.
8. Instant cible exactement atteint.
9. Instant cible dépassé.
10. Modification de la date cible dans la configuration.

Les tests doivent couvrir les limites exactes et éviter de dépendre du temps réel d'exécution : utiliser une horloge simulée ou une fonction de calcul testable avec des instants fournis.

### 5.2 Indépendance multi-fuseaux

Exécuter le même test avec les fuseaux suivants :

- `Africa/Abidjan` (UTC+0).
- `Europe/Paris` (UTC+1 le 1er janvier).
- `America/New_York` (UTC−5 le 1er janvier).

Pour un même instant courant simulé et une même cible `2027-01-01T00:00:00Z`, les trois environnements doivent produire exactement la même durée restante. Le test doit vérifier l'instant cible, pas seulement l'heure affichée par l'ordinateur.

### 5.3 Compatibilité visuelle

- Vérifier au minimum une largeur mobile étroite et une largeur desktop.
- Vérifier l'absence de débordement horizontal.
- Vérifier que les neuf chiffres et les séparateurs restent lisibles.
- Vérifier que les libellés des unités restent associés aux bonnes valeurs.

## 6. Preuves attendues

Pour chaque critère, le BUILDER fournit une preuve adaptée :

- résultat de test automatisé et nom du test ;
- capture d'écran pour les critères visuels ;
- configuration ou extrait de code pour les critères techniques ;
- paramètres de protection GitHub vérifiés pour CA-22 ;
- historique Git pour CA-23 et CA-24 ;
- liens vers le Sprint Report et le rapport d'audit pour CA-25 et CA-26.

Les captures d'écran seules ne prouvent pas la correction du calcul temporel.

## 7. Conditions de présentation à l'acceptation

Le Sprint 1 peut être soumis au propriétaire lorsque :

1. Toutes les tâches du cadrage sont terminées ou les écarts sont explicitement déclarés.
2. Les tests unitaires et autres contrôles sont exécutés.
3. Les résultats, y compris les échecs, sont documentés.
4. Le Sprint Report est disponible.
5. L'audit indépendant est terminé.
6. Les anomalies, réserves et critères non vérifiés sont identifiés.

Un verdict d'audit favorable ne vaut pas autorisation automatique de fusion.

## 8. Décision finale

Le propriétaire décide de l'acceptation du Sprint 1 et des suites à donner : corrections, acceptation avec réserves, nouvelle vérification, fusion ou publication.

Aucune fusion dans `main` ni publication ne peut être réalisée sans cette décision explicite.

## 9. Traçabilité obligatoire dans le Sprint Report

Le rapport doit établir le lien entre :

- chaque tâche atomique et son commit ;
- chaque critère d'acceptation et son statut ;
- chaque test et son résultat ;
- chaque preuve et son emplacement ;
- chaque anomalie ou réserve et son traitement ;
- le verdict de l'auditeur et la décision du propriétaire.
