# Plateforme d'information communale avec assistant IA

## 1. Objectif du projet

Concevoir et déployer une plateforme modulaire de gestion documentaire et d'assistance conversationnelle basée sur le RAG (*Retrieval-Augmented Generation*), intégrant la gestion des rôles, l'approbation des documents, le suivi des anomalies signalées par les utilisateurs et une chaîne d'intégration continue conteneurisée.

## 2. Acteurs et responsabilités

| Acteur | Responsabilités |
|---|---|
| **Utilisateur standard** | Consulte et recherche les documents publiés, pose des questions au chatbot, signale des bugs et suit leur statut. |
| **Contributeur / Éditeur** | Téléverse, met à jour et organise les documents, puis les soumet à approbation. |
| **Administrateur système / Sécurité** | Gère les comptes, les rôles et les permissions, approuve ou rejette les documents et assure la supervision globale. |
| **Modérateur / Support technique** | Approuve ou rejette les documents ; trie, qualifie, assigne et clôture les signalements de bugs. |

## 3. Exigences fonctionnelles

### A. Module d'authentification (IAM / RBAC), Node.js

- Inscription, connexion, rafraîchissement et révocation de jetons (JWT).
- Gestion granulaire des rôles et des permissions (par ressource et par action).
- Journalisation des événements sensibles (connexions, échecs, changements de droits).

### B. Module documents, Node.js

- CRUD complet, gestion des versions et métadonnées.
- Consultation publique des documents publiés ; ajout, modification et suppression réservés aux rôles autorisés.
- Validation du format, de la taille et de l'intégrité lors du téléversement.
- Approbation obligatoire par un modérateur ou un administrateur avant publication et ingestion.
- L'ancienne version approuvée reste publiée tant que la nouvelle n'est pas approuvée.
- Notification à Django lors de la publication, de la mise à jour approuvée, de la dépublication ou de la suppression.

### C. Module de signalement (bugs et retours), Node.js

- Création de tickets (titre, description, sévérité, étapes de reproduction, version, captures et journaux).
- Statuts : `Ouvert`, `En cours`, `Résolu`, `Fermé`, `Rejeté`.
- Commentaires internes et externes.
- Historique consultable par l'utilisateur et tableau de tri pour le support et l'administrateur.

### D. Service RAG (Django), réalisé par l'enseignant

- **Application `ingestion`** : traitement des seuls documents approuvés (extraction, découpage, *embeddings*, indexation), réindexation et retrait de l'index.
- **Application `discussion`** : boucle de conversation, recherche dans les documents indexés, réponses avec citations des sources et historique.

### E. Traces et audit, Node.js

- Enregistrement des actions pertinentes dans des tables d'audit : connexions et échecs, changements de droits, ajout, modification, approbation, rejet et suppression de documents, changements de statut des tickets.
- Pour chaque trace : auteur, action, objet concerné, date et résultat.
- Aucun mot de passe ni jeton dans les traces.

## 4. Communication entre les services

- **Dans Node.js** : `EventEmitter` pour les événements internes entre modules.
- **Entre Node.js et Django** : webhooks HTTP authentifiés (ou file de messages Redis ou RabbitMQ). `EventEmitter` ne fonctionne pas entre deux processus.
- Les échecs d'envoi vers Django doivent être enregistrés et relancés.

## 5. Livrables et exigences techniques

- **Conteneurisation** : un `Dockerfile` par service (Node.js et Django), *multi-stage* si nécessaire, et un fichier Docker Compose.
- **Images** : publication sur **Docker Hub**, versionnées par tag Git ou par commit.
- **Pipeline CI** : *linting*, tests unitaires et d'intégration, scan de sécurité, construction et publication des images.
- **Observabilité et contrats** : API documentée (OpenAPI / Swagger), variables d'environnement documentées, *healthchecks* (`/health`).
- **Documentation** : `README.md` expliquant l'utilisation du projet.

## 6. Répartition des équipes

| Équipe | Membres |
|---|---|
| Authentification et permissions | Abdel, **Essoronda** |
| Signalement | Baba Traore, **Agao Rois**, ASSIPKA Izandi |
| Documents | Dadja Godwin, **Fahouzia**, Rahma, Youssif |
| Traces et audit | Grâce, Florian, **KONDI Ganietou**, Abdoulaye |
| CI/CD et conteneurisation | Dieudonné, **Stephani** |
| Service RAG (Django) | Chaque étudiant à la rentré |

## 7. Travail à faire

- [ ] Réaliser les diagrammes de cas d'utilisation et de classes.
- [ ] Réaliser le diagramme d'architecture montrant les interactions entre les composants.
- [ ] Définir le contrat d'API entre Node.js et Django.
- [ ] Répartir les tâches au sein de chaque équipe.
- [ ] Créer un nouveau projet Git sur `ifnti-dev`.

## 8. Règles Git

- Les branches `main` et `dev` sont protégées : aucun envoi direct, deux approbations avant toute fusion.
- Les branches de fonctionnalité sont fusionnées dans `dev`.
- `dev` est fusionnée dans `main` lorsqu'un lot de fonctionnalités est terminé, testé et validé.
- Chaque version validée sur `main` reçoit un tag Git.

```text
main
└── dev
    ├── auth
    ├── documents
    ├── signalement
    ├── traces
    └── ci-cd
```