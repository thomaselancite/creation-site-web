# creation-site-web

Dépôt de l'agence web simulée : une équipe d'agents Claude conçoit et développe des sites vitrines **HTML statiques** pour des clients. Chaque site est publié en **préproduction** sur l'hébergement **OVHcloud** de l'agence ; le travail des agents s'arrête à cette préproduction (`https://tests.tfntn.fr/clients/<nom-client>/`). La mise en ligne chez le client est faite par Thomas (directeur de clientèle), éventuellement avec le workflow manuel `deploy-production.yml` (voir `docs/deploiement-production.md`).

## Organisation

| Couche | Rôle |
|---|---|
| **Notion** (page « Agence Web ») | Source de vérité : clients, briefs, livrables, décisions |
| **Ce dépôt GitHub** | Méthode de l'agence (racine) + un dossier par client (`clients/`) |
| **GitHub Actions** | Envoi automatique de chaque `clients/<nom>/site/` vers OVH |
| **OVHcloud** (hébergement de l'agence, offre Pro) | Préproduction : `https://<domaine-agence>/clients/<nom>/` (non indexée) |

## Arborescence

```
CLAUDE.md                     règles communes à tous les agents
.claude/agents/               une fiche par agent (chef de projet, rédacteur, SEO…)
docs/                         déroulé d'un projet, déploiement, modèles
clients/<nom-client>/site/    le site d'un client (seul ce dossier est publié)
clients/<nom-client>/docs/    documents de travail du client (non publiés)
.github/workflows/            déploiement OVH + test de connexion
```

## Branches

- `main` → envoyée automatiquement en préproduction sur OVH à chaque fusion.
- Branches de travail des agents `agent/<nom-client>/<role>-<sujet>` → pull request vers `main` ; seul Thomas fusionne.

## Démarrer un client

1. Créer le Client, le Projet et le Brief dans Notion.
2. Demander au **chef de projet** de lancer le cadrage ; il crée le dossier `clients/<nom-client>/`.
3. Déploiement : voir [`docs/deploiement-ovh.md`](docs/deploiement-ovh.md).
