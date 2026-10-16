# Dossiers clients

Un dossier par client, nommé en minuscules, chiffres et tirets (ex. `dupont-menuiserie`) :

```
clients/<nom-client>/
  site/        le site du client (seul ce dossier est envoyé sur OVH)
  docs/        documents de travail éventuels (non publiés)
```

- Préproduction : `clients/<nom-client>/site/` est envoyé vers `<OVH_REMOTE_DIR>/clients/<nom-client>/`, consultable à l'adresse `https://<votre-domaine>/clients/<nom-client>/` (non indexée).
- Mise en ligne définitive : Thomas récupère le contenu de `site/` et le déploie lui-même sur l'hébergement du client.
- Les infos client, le brief et les livrables restent dans Notion (page « Agence Web »).
