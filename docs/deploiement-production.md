# Mise en ligne chez le client (production)

> **Réservé à Thomas.** Le travail des agents s'arrête à la préproduction
> (`https://tests.tfntn.fr/clients/<client>/`). Les agents n'utilisent que l'action `explore`
> (lecture seule), notamment avec `check_url` pour vérifier la préproduction.

Tous les sites clients sont hébergés sur **l'hébergement OVH de l'agence** (un domaine par
client, ajouté en multisite). Le workflow `.github/workflows/deploy-production.yml` réutilise
donc les **secrets déjà en place pour la préproduction** (`OVH_SFTP_HOST`, `OVH_SFTP_USER`,
`OVH_SFTP_PASSWORD`, `OVH_SFTP_PORT`) : **aucun réglage GitHub par client**.

## Par client : un fichier dans le dépôt (aucun secret)

`clients/<client>/production.json` :

```json
{ "remote_dir": "dossier-du-multisite", "site_url": "https://domaine-du-client" }
```

`remote_dir` est le dossier racine du domaine, tel qu'indiqué dans l'onglet **Multisite** de
l'hébergement OVH. Le chef de projet peut le retrouver seul avec l'action `explore`.

Côté OVH, Thomas ajoute seulement le domaine du client en multisite (comme pour tfntn.fr).

## Actions (lancement manuel, depuis `main`)

- `explore` : liste les dossiers de l'hébergement et signale ceux qui contiennent un site
  ou un marqueur de l'agence. N'écrit rien.
- `dry_run` : vérifie tout et simule l'envoi. N'écrit rien.
- `deploy` : envoie `clients/<client>/site/`, ajoute `.htaccess` (`ErrorDocument 404 /404.html`)
  s'il n'y en a pas et un marqueur `.agence-<client>`, puis contrôle en ligne
  (200 sur `/`, `/robots.txt`, `/sitemap.xml` ; 404 sur une page inexistante).

## Compte rendu

Chaque exécution écrit son compte rendu dans la branche `resultats`, fichier
`<client>/dernier.md` (et `<client>/<numéro d'exécution>.md`). Le chef de projet le lit via
l'API GitHub (droit Contents), car les journaux d'exécution sont hébergés sur un domaine
qui lui est inaccessible.

## Garde-fous

- Refus hors de `main`, s'il reste un `[À COMPLÉTER]`, si `remote_dir` est vide, contient `..`,
  ou pointe sur la racine de l'agence ou sur `clients/`.
- Refus si le dossier porte le marqueur d'un autre client.
- Refus si le dossier contient déjà un site sans marqueur, sauf `first_deploy=true` (premier
  envoi dans un dossier dont on est sûr qu'il est celui du client).
- Rien n'est supprimé sur l'hébergement (ajout et remplacement seulement).

## Jeton du chef de projet

`github-token.txt` (fine-grained, dépôt `creation-site-web`) : Contents, Pull requests,
Actions en lecture/écriture ; Workflows en écriture.
