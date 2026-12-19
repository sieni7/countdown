# COUNTDOWN — Cadrage du Sprint 1

**Version :** 1.0  
**Statut :** Validé par le propriétaire  
**Date de validation :** 19 décembre 2026  
**Branche d'exécution prévue :** `dev_sprint_1`

## 1. Objectif

Livrer une première version fonctionnelle de COUNTDOWN affichant le temps restant jusqu'au **1er janvier 2027 à 00:00:00, heure d'Abidjan**.

Le Sprint 1 établit un socle simple, fiable, responsive et testable, destiné à accueillir les évolutions ultérieures.

## 2. Décisions de référence validées

- **Architecture :** P2, HTML, CSS et JavaScript natifs, sans framework lourd.
- **Fuseau de référence :** Abidjan (UTC+0).
- **Personnalisation :** approche mixte, hors périmètre de ce sprint.
- **Son :** clic sonore retenu comme orientation, hors périmètre de ce sprint.
- **Référence visuelle :** affichage LED rouge à sept segments, fond noir et léger halo lumineux.
- **Format temporel :** `JJJ:HH:MM:SS` — trois chiffres pour les jours, puis deux chiffres pour les heures, minutes et secondes.
- **Comportement à l'échéance :** afficher `000:00:00:00` à partir de l'instant cible et maintenir cet affichage, sans valeur négative, redirection ni rechargement automatique.
- **Robustesse temporelle :** le résultat doit être indépendant du fuseau horaire local du navigateur. Le même instant cible doit produire le même temps restant dans les configurations Abidjan, Paris et New York.
- **Gouvernance Git :** une branche dédiée par sprint ; `main` doit être protégée ; une tâche atomique correspond à un commit Conventional Commits distinct.

## 3. Périmètre

### Inclus

1. Initialisation de l'application.
2. Configuration isolée de la date cible.
3. Moteur de calcul du compte à rebours.
4. Affichage `JJJ:HH:MM:SS` en style LED rouge à sept segments.
5. Actualisation régulière du compte à rebours.
6. Gestion de l'échéance et maintien à zéro.
7. Adaptation mobile et desktop.
8. Tests unitaires et contrôles complémentaires, notamment multi-fuseaux.
9. Documentation et Sprint Report.
10. Audit indépendant du résultat du sprint.

### Exclus

- Personnalisation avancée et choix de thèmes.
- Gestion de plusieurs comptes à rebours.
- Musique, effets sonores et animations complexes.
- Partage, comptes utilisateurs ou stockage distant.
- Dépendances externes non autorisées.
- Fusion ou publication automatique.

Toute extension du périmètre requiert un arbitrage explicite du propriétaire.

## 4. Configuration temporelle

Instant cible recommandé :

`2027-01-01T00:00:00Z`

Cet instant correspond à minuit à Abidjan le 1er janvier 2027. Il doit être interprété comme un instant absolu, non comme une heure locale à réinterpréter selon le navigateur.

Le moteur calcule la différence entre cet instant et l'instant courant. Il ne doit pas dépendre du fuseau local de l'appareil.

## 5. Architecture initiale

Structure indicative, à ajuster sans complexification injustifiée :

```text
app/
├── index.html
├── config.js
├── css/
│   └── style.css
└── js/
    └── countdown.js
```

Principes :
- séparation du contenu, de la présentation, de la configuration et de la logique ;
- code lisible, maintenable et testable ;
- aucune dépendance externe non autorisée ;
- date cible modifiable sans réécrire le moteur.

## 6. Tâches atomiques

| ID | Tâche | Résultat attendu |
|---|---|---|
| S1-T01 | Configurer et vérifier la protection de `main` | Push direct et force push interdits ; suppression interdite ; changements proposés par Pull Request |
| S1-T02 | Créer la branche `dev_sprint_1` depuis `main` | Branche dédiée créée après vérification de la protection |
| S1-T03 | Initialiser la structure de l'application | Structure minimale créée |
| S1-T04 | Construire la structure HTML | Interface initiale fonctionnelle |
| S1-T05 | Isoler la configuration temporelle | Instant cible configurable et non ambigu |
| S1-T06 | Développer le moteur du compte à rebours | Calcul fiable des quatre unités |
| S1-T07 | Réaliser l'affichage LED | Format et style de référence respectés |
| S1-T08 | Gérer les limites et l'échéance | Transitions correctes et maintien à zéro |
| S1-T09 | Adapter l'interface | Utilisation lisible sur mobile et desktop |
| S1-T10 | Tester et contrôler | Tests unitaires, limites temporelles et multi-fuseaux exécutés |
| S1-T11 | Produire le Sprint Report | Rapport traçable et résultats documentés |

Chaque tâche atomique donne lieu à **un commit distinct** respectant Conventional Commits. Le message doit décrire précisément la tâche réalisée. Aucun commit ne doit regrouper plusieurs tâches atomiques indépendantes.

La protection de `main` est un préalable bloquant au développement applicatif. Si les permissions GitHub ne permettent pas de la configurer, le BUILDER s'arrête et signale le blocage au propriétaire ; il ne contourne pas la règle.

## 7. Déroulement obligatoire

1. Vérifier/configurer la protection de `main`.
2. Créer `dev_sprint_1` depuis `main`.
3. Exécuter les tâches atomiques et produire un commit par tâche.
4. Exécuter les tests unitaires et les autres contrôles prévus.
5. Produire le Sprint Report après les tests.
6. Réaliser l'audit indépendant après la production du Sprint Report.
7. Transmettre le résultat et les réserves au propriétaire.
8. Attendre la décision explicite du propriétaire avant toute fusion ou publication.

L'audit porte sur le code final, les critères d'acceptation, les preuves de tests et le Sprint Report. Il ne remplace ni les tests ni la décision du propriétaire.

## 8. Livrables

- Application fonctionnelle du Sprint 1.
- Code source organisé.
- Configuration de la date cible.
- Tests et résultats documentés.
- Historique des commits.
- Sprint Report.
- Rapport d'audit indépendant.

## 9. Condition de clôture

Le sprint est techniquement prêt pour décision lorsque toutes les tâches sont terminées, les contrôles exécutés, le Sprint Report produit et l'audit réalisé.

La validation finale, la fusion dans `main` et toute publication relèvent exclusivement d'une décision explicite du propriétaire.
