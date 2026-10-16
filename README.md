# creation-site-web

Dépôt de production de l'agence web simulée : une équipe d'agents Claude conçoit et développe des sites vitrines **HTML statiques**, déployés automatiquement sur l'hébergement **OVHcloud**.

## Organisation

| Couche | Rôle |
|---|---|
| **Notion** (page « Agence Web ») | Source de vérité : clients, briefs, livrables, décisions |
| **Ce dépôt GitHub** | Code du site (`site/`), consignes des agents (`CLAUDE.md`, `.claude/agents/`), documentation (`docs/`) |
| **GitHub Actions** | Déploiement automatique du dossier `site/` vers OVH (`.github/workflows/deploy-ovh.yml`) |
| **OVHcloud** | Hébergement en production (offre Pro) |

## Arborescence

```
CLAUDE.md                     règles communes à tous les agents
.claude/agents/               une fiche par agent (chef de projet, rédacteur, SEO…)
docs/process.md               déroulé d'un projet et points de validation
docs/deploiement-ovh.md       mise en service du déploiement automatique
site/                         le site publié (seul ce dossier part sur OVH)
.github/workflows/            déploiement OVH
```

## Branches

- `main` → **production** (déploiement automatique sur OVH)
- `preview` → **préproduction** (déployée seulement si le secret `OVH_REMOTE_DIR_PREVIEW` est défini)
- branches de travail des agents → fusionnées dans `preview` par pull request

## Démarrage

1. Renseigner les secrets GitHub : voir [`docs/deploiement-ovh.md`](docs/deploiement-ovh.md).
2. Créer le client, le projet et le brief dans Notion.
3. Demander au **chef de projet** de lancer le cadrage.
