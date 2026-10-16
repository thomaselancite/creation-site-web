# Dossiers clients

Un dossier par client, nommé en minuscules, chiffres et tirets (ex. `dupont-menuiserie`) :

```
clients/<nom-client>/
  site/        le site du client (seul ce dossier est envoyé sur OVH)
  docs/        documents de travail éventuels (non publiés)
```

- Préproduction : `clients/<nom-client>/site/` est envoyé vers `<OVH_REMOTE_DIR>/clients/<nom-client>/`, consultable à l'adresse `https://<votre-domaine>/clients/<nom-client>/` (non indexée).
- Mise en ligne définitive : faite par Thomas, hors du travail des agents (outil disponible : workflow `deploy-production.yml` et fichier `production.json`, voir `docs/deploiement-production.md`).
- Les infos client, le brief et les livrables restent dans Notion (page « Agence Web »).
