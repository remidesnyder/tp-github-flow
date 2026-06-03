# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet respecte le [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Ajouté
- Implémentation du filtrage par statut (`done`) dans la méthode `findAll` du `TasksService`.
- Ajout de tests unitaires pour valider le comportement du filtre dans `tasks.service.spec.ts`.

### Modifié
- Mise à jour du mock de `PrismaService` dans les tests pour prendre en compte les paramètres de filtrage optionnels.

---

## [1.0.0] - 2026-06-03

### Ajouté
- Structure initiale de l'application NestJS avec Prisma ORM.
- Module `Tasks` complet (Controller, Service, DTOs et Entités) pour la gestion du CRUD des tâches.
- Tests unitaires initiaux pour l'ensemble des services et contrôleurs.