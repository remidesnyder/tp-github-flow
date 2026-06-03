# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet respecte le [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Aucun changement noté

---

## [1.1.0] - 2026-06-03

### Ajouté
- Pagination pour l'endpoint `GET /tasks` via les query params `?page=` et `?limit=` :
    - Support ajouté dans `TasksController.findAll` et `TasksService.findAll` (utilisation de `skip` / `take` de Prisma).
    - Comportement : sans `page` ni `limit` le comportement reste identique (tous les résultats triés par `createdAt DESC`). Si l'un des paramètres est fourni, la pagination est activée ; valeurs par défaut : `limit = 10`, `page = 1`.
    - Exemple : `GET /tasks?page=2&limit=5` renvoie la 2ᵉ page de 5 tâches les plus récentes.
    - Les valeurs non numériques ou ≤ 0 sont actuellement ignorées (traitées comme absentes).

### Modifié
- Mise à jour de `TasksController` et `TasksService` pour propulser et gérer les paramètres de pagination `page`/`limit`.
- Tests unitaires mis à jour/ajoutés pour couvrir le comportement de pagination (mock de `PrismaService.task.findMany` avec `skip`/`take`).

---

## [1.0.0] - 2026-06-03

### Ajouté
- Structure initiale de l'application NestJS avec Prisma ORM.
- Module `Tasks` complet (Controller, Service, DTOs et Entités) pour la gestion du CRUD des tâches.
- Ajout du filtrage par statut (`done`) dans la méthode `findAll` du `TasksService`.
- Tests unitaires initiaux pour l'ensemble des services et contrôleurs.

### Modifié
- Mise à jour du mock de `PrismaService` dans les tests pour prendre en compte les paramètres de filtrage optionnels.