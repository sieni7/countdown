# COUNTDOWN — Sprint Report S1

**Version :** 1.0  
**Date :** 19 décembre 2026  
**Branche :** `dev_sprint_1`  
**Commit de référence :** `7a09ec30417ba14384ed53df6c901c1549245cb2`  
**Statut :** Exécution BUILDER terminée — audit indépendant et décision du propriétaire en attente.

## 1. Synthèse

Le socle applicatif du Sprint 1 a été réalisé sur la branche dédiée `dev_sprint_1`. L'application utilise HTML, CSS et JavaScript natifs, sans dépendance externe. La cible est l'instant absolu `2027-01-01T00:00:00Z`, correspondant à minuit à Abidjan.

L'affichage est construit en segments LED rouges, au format `JJJ:HH:MM:SS`. Le moteur calcule la durée à partir de timestamps absolus, borne le résultat à zéro et arrête son actualisation lorsque l'échéance est atteinte.

## 2. Traçabilité des tâches et commits

| Tâche | Réalisation | Commit |
|---|---|---|
| S1-T01 | Contrôle de la protection de `main` : GitHub indique `protected: true`. Les paramètres détaillés n'ont pas pu être lus par l'intégration. | Contrôle externe, aucun commit |
| S1-T02 | Branche `dev_sprint_1` créée depuis le commit de `main` après fusion documentaire. | Création de branche |
| S1-T03 | Structure minimale `app/`, `css/`, `js/`, `tests/`. | `8bf8ec6355ab6474144a7f9d37c939dc982cd308` |
| S1-T04 | Page HTML française et structure sémantique. | `d68990e7b76e41b0e4d0f678187b01d7e9e73e7c` |
| S1-T05 | Configuration isolée de la cible UTC et de l'intervalle. | `0087ba4b12f3a00c32b49199ead982608959fa98` |
| S1-T06 | Moteur pur : calcul, décomposition et formatage. | `5c2a9237ea917b14486b38a18f29ecd9df7c08b6` |
| S1-T07 | Affichage LED à sept segments et rendu dynamique. | `6843cd9906ec2a5bd5eb7d18b9390f6c1019221d` |
| S1-T08 | Borne à zéro à l'échéance et arrêt de l'intervalle. | `1dcc95ac6aca130c9bf32b51ca0bb1cd7cd43f1f` |
| S1-T09 | Ajustements responsive pour petits écrans et desktop. | `c73c0113b4c1e30b905cb11e72f73975d0faddde` |
| S1-T10 | Tests unitaires Node.js intégrés au dépôt. | `7a09ec30417ba14384ed53df6c901c1549245cb2` |
| S1-T11 | Rapport d'exécution du sprint. | Enregistrement de ce rapport |

## 3. Fichiers livrés

- `app/index.html`
- `app/config.js`
- `app/css/style.css`
- `app/js/countdown.js`
- `app/js/main.js`
- `app/package.json`
- `app/tests/countdown.test.js`

Aucune bibliothèque ou dépendance externe n'a été ajoutée.

## 4. Tests et contrôles exécutés

Commande exécutée dans un environnement Node.js v22.16.0, à partir des fichiers source récupérés depuis la branche `dev_sprint_1` :

```sh
npm test
```

Résultat :

- 8 tests réussis ;
- 0 échec ;
- 0 test ignoré.

Couverture des tests :
- instant cible UTC ;
- durée supérieure à 100 jours ;
- décomposition jours/heures/minutes/secondes ;
- frontières de jour, heure et minute ;
- format `JJJ:HH:MM:SS` ;
- instant exact de l'échéance et dépassement ;
- cohérence pour `Africa/Abidjan`, `Europe/Paris` et `America/New_York` ;
- validation des paramètres invalides.

Contrôles de syntaxe exécutés avec `node --check` sur `main.js`, `countdown.js` et `config.js` : réussis.

**Limite de reproductibilité :** l'exécution a été faite dans un répertoire temporaire local contenant les versions récupérées des fichiers de la branche. Aucun workflow CI n'a été ajouté ni déclenché.

## 5. Évaluation des critères d'acceptation

| Critères | Statut BUILDER | Commentaire |
|---|---|---|
| CA-01 | Non vérifié | Pas de navigateur disponible pour vérifier le chargement et la console. |
| CA-02 à CA-05 | Conforme sur preuves de code/tests | Cible absolue, calcul, unités et format couverts. |
| CA-06 | Partiellement vérifié | Intervalle d'une seconde présent dans le code ; comportement navigateur non observé. |
| CA-07 à CA-10 | Conforme sur preuves de code/tests | Limites, absence de négatif, maintien à zéro et configuration testés ou inspectés. |
| CA-11 à CA-13 | Partiellement vérifié | CSS LED rouge, fond noir et halo présents ; rendu visuel réel non capturé. |
| CA-14 à CA-16 | Non vérifié | CSS responsive implémenté ; contrôle visuel mobile/desktop non réalisé. |
| CA-17 à CA-20 | Conforme sur preuves de code | Séparation, absence de dépendance externe et tests présents. |
| CA-21 | Partiellement vérifié | Tests unitaires et syntaxe exécutés ; contrôle navigateur et CI non exécutés. |
| CA-22 | Non vérifié intégralement | L'API de branche renvoie `protected: true`, mais l'intégration reçoit 403 sur l'endpoint détaillant les règles. Les interdictions exactes de push direct, force push et suppression restent à confirmer dans l'interface GitHub. |
| CA-23 à CA-24 | Conforme | Branche dédiée et commits distincts par tâche applicative. |
| CA-25 | Produit | Le présent rapport est disponible. |
| CA-26 | En attente | Audit indépendant non réalisé par le BUILDER. |
| CA-27 | Conforme à ce stade | Aucune fusion vers `main` ni publication applicative effectuée. |

## 6. Réserves et points à traiter

1. **Protection de `main` :** l'état protégé est confirmé par la liste des branches GitHub. La lecture détaillée des règles est refusée à l'intégration (HTTP 403). Vérifier dans GitHub que la règle exige une Pull Request, bloque les force pushes et les suppressions, et interdit les pushes directs.
2. **Validation visuelle :** ouvrir `app/index.html` dans un navigateur et vérifier au minimum 320 px, 360 px, 768 px et desktop. Conserver des captures pour CA-01 et CA-11 à CA-16.
3. **Contrôle navigateur :** vérifier la console, le nombre de chiffres, l'actualisation et le maintien à zéro.
4. **Audit indépendant :** l'AUDITOR doit examiner directement la branche, les sources, les tests et ce rapport dans une session distincte. Aucun rapport d'audit n'est produit par le BUILDER.
5. **Workflow documentaire :** le contenu des workflows a été validé par le propriétaire dans l'échange de travail, mais l'en-tête de `project/workflow/WORKFLOWS.md` sur `main` indique encore « proposé ». Le BUILDER n'a pas modifié ce document, conformément à son contrat.

## 7. Conclusion du BUILDER

Les tâches applicatives S1-T03 à S1-T10 ont été implémentées et les tests unitaires disponibles ont réussi. S1-T11 est matérialisée par ce rapport.

Le Sprint 1 est **prêt pour audit avec réserves**, et non déclaré accepté ou clôturé. Les critères visuels, la vérification détaillée de la protection de branche et l'audit indépendant restent ouverts.

Aucune fusion ni publication ne sera effectuée sans décision explicite du propriétaire.
