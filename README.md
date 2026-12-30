# API Books — support de cours L3

Ce projet est un squelette d'API REST réalisé avec **Node.js, TypeScript et Express**.
Il sert de support pour apprendre à construire progressivement un backend organisé en
couches : routes, contrôleurs, services, repository et modèles.

## 1. Prérequis

Installez les outils suivants avant de commencer :

- Node.js récent (version LTS recommandée) ;
- pnpm, gestionnaire de paquets utilisé par ce projet ;
- un terminal ;
- un client HTTP comme curl, Postman ou Insomnia.

Vérifiez vos installations :

```bash
node --version
pnpm --version
```

Le projet indique `pnpm@12.29.0` comme version de référence.

## 2. Installation

Depuis le dossier du projet :

```bash
pnpm install
```

Créez ensuite un fichier `.env` à la racine si nécessaire. Un exemple de configuration
est fourni ci-dessous :

```bash
cp .env.example .env
```

## 3. Lancer le serveur

### En développement

```bash
pnpm dev
```

Le serveur écoute alors généralement sur `http://localhost:3000`.

### En production ou après compilation

```bash
pnpm build
pnpm start
```

La compilation transforme `src/` en JavaScript dans `dist/`.

## 5. Comprendre l'architecture

```text
src/
├── main.ts                         # démarrage d'Express et branchement des middlewares
├── routes/                         # URLs et méthodes HTTP
│   └── book_router.ts
├── controllers/                    # traduction requête/réponse HTTP
│   └── book_controller.ts
├── services/                       # règles métier et orchestration
│   └── book_service.ts
├── repositories/                   # accès aux données
│   └── book_repository.ts
├── models/                         # formes des objets métier
│   └── book.ts
├── types/                          # types d'API et schémas Joi
├── middlewares/                    # validation, erreurs et journalisation HTTP
├── constants/                      # codes et statuts HTTP
└── utils/                          # fonctions utilitaires et logger
```

Chaque couche a une responsabilité précise. Par exemple, un contrôleur ne devrait pas
contenir directement du code de lecture de fichier ou de base de données.

## 6. Fichiers importants

- `src/main.ts` : crée le serveur Express et monte `/books`.
- `src/routes/book_router.ts` : déclare les routes des livres.
- `src/controllers/book_controller.ts` : reçoit les requêtes HTTP.
- `src/services/book_service.ts` : appelle le repository.
- `src/repositories/book_repository.ts` : point d'entrée de la persistance.
- `src/models/book.ts` : décrit un livre en TypeScript.
- `src/types/schema/book_schema.ts` : définit les règles de validation Joi.
- `src/middlewares/api_error_handler_middleware.ts` : uniformise les erreurs API.
- `src/utils/logger.ts` : configure les logs console et fichiers.

Les journaux sont écrits dans le dossier `logs/`.

## 7. Commandes disponibles

| Commande        | Utilité                                              |
| --------------- | ---------------------------------------------------- |
| `pnpm install`  | installer les dépendances                            |
| `pnpm dev`      | lancer le serveur en développement                   |
| `pnpm build`    | compiler TypeScript vers `dist/`                     |
| `pnpm start`    | lancer la version compilée                           |
| `pnpm lint`     | vérifier le format et le style avec Biome            |
| `pnpm lint:fix` | corriger automatiquement certains problèmes de style |
| `pnpm test`     | commande réservée aux futurs tests                   |

Avant de remettre un travail, lancez au minimum :

```bash
pnpm build
pnpm lint
```
