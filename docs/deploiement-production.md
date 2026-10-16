# Mise en ligne chez le client (production)

Le workflow `.github/workflows/deploy-production.yml` envoie `clients/<client>/site/` à la
racine de l'hébergement du client, puis vérifie que le site répond. Il se lance **à la main**
(onglet Actions > « Mise en ligne chez le client » > Run workflow) ou par le chef de projet
via l'API GitHub, **uniquement depuis `main`**.

## Mise en service, une fois par client (Thomas)

1. GitHub > dépôt > **Settings > Environments > New environment**.
   Nom : `prod-<client>` (exactement le nom du dossier, ex. `prod-thomas-fonteneau-marketing`).
2. Dans cet environnement, **Environment secrets** :

| Secret | Contenu | Obligatoire |
|---|---|---|
| `SFTP_HOST` | serveur SFTP de l'hébergement du client (espace client OVH > Hébergements > FTP-SSH), sans `sftp://` | oui |
| `SFTP_USER` | identifiant FTP/SSH | oui |
| `SFTP_PASSWORD` | mot de passe FTP/SSH | oui |
| `REMOTE_DIR` | dossier racine du site du client (onglet « Multisite » : ex. `www`) | oui |
| `SITE_URL` | adresse définitive, ex. `https://tfntn.fr` | oui |
| `SFTP_PORT` | port, 22 par défaut | non |

3. Facultatif : **Required reviewers** = Thomas, si chaque mise en ligne doit attendre
   son clic d'approbation (le chef de projet ne pourra alors plus livrer seul).

Les identifiants restent dans GitHub : jamais dans le dépôt, ni dans Notion.

## Ce que fait le workflow

1. Refuse de tourner hors de `main`, si le dossier client n'existe pas, s'il reste un
   repère `[À COMPLÉTER]` dans le site, ou si un secret manque.
2. Ajoute un `.htaccess` contenant `ErrorDocument 404 /404.html` **si le site n'en a pas
   déjà un** (option `htaccess`, activée par défaut). Attention : il remplace un
   `.htaccess` déjà présent à la racine de l'hébergement du client.
3. Envoie les fichiers en SFTP (ajout et remplacement ; rien n'est supprimé sur
   l'hébergement). Option `dry_run` : simulation sans envoi.
4. Contrôle en ligne : `/`, `/robots.txt`, `/sitemap.xml` doivent répondre 200, une page
   inexistante doit répondre 404. Résultat dans le résumé de l'exécution.

## Jeton du chef de projet

Pour lancer ce workflow et lire son résultat, le jeton `github-token.txt` (fine-grained,
dépôt `creation-site-web`) doit avoir : Contents (lecture/écriture), Pull requests
(lecture/écriture), Actions (lecture/écriture), Workflows (écriture).
