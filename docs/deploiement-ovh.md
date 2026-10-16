# Mise en service du déploiement automatique vers OVH

Le fichier `.github/workflows/deploy-ovh.yml` envoie, en **SFTP**, chaque dossier `clients/<nom-client>/site/` vers `<OVH_REMOTE_DIR>/clients/<nom-client>/` sur l'hébergement OVH de l'agence, à chaque push sur `main` qui modifie `clients/`. Les sites sont alors consultables en préproduction à l'adresse `https://<domaine-agence>/clients/<nom-client>/`. Un fichier `clients/.htaccess` demande aux moteurs de recherche de ne pas les indexer (en-tête `X-Robots-Tag`, appliqué si le module Apache `mod_headers` est actif).

On peut aussi le lancer à la main (onglet **Actions** → « Déploiement OVH (préproduction clients) » → **Run workflow**).

La mise en ligne définitive chez le client n'est **pas** automatisée : Thomas copie lui-même le contenu de `clients/<nom-client>/site/` sur l'hébergement du client.

Tant que les secrets ne sont pas renseignés, le workflow **s'arrête sans erreur** avec un avertissement.

## 1. Récupérer les informations dans l'espace client OVH
**Web Cloud → Hébergements → votre hébergement** :
- onglet **FTP - SSH** : serveur, port, login de l'utilisateur FTP ; vérifier que **SFTP** est activé pour cet utilisateur (ou « FTP, SFTP et SSH ») ; si besoin, changer le mot de passe via « … » ;
- onglet **Mes sites** : le **dossier racine** du domaine de l'agence (les sites clients seront placés dans son sous-dossier `clients/`).

Références : documentation OVHcloud « Activer SFTP », « Hébergement web - Comment utiliser l'accès SSH », « Publier un site sur son hébergement web ».

## 2. Créer les secrets dans GitHub
Dépôt → **Settings → Secrets and variables → Actions → New repository secret** :

| Secret | Valeur | Obligatoire |
|---|---|---|
| `OVH_SFTP_HOST` | serveur affiché dans l'onglet FTP - SSH | oui |
| `OVH_SFTP_PORT` | port SFTP (22 par défaut si absent) | non |
| `OVH_SFTP_USER` | login FTP | oui |
| `OVH_SFTP_PASSWORD` | mot de passe de ce login | oui |
| `OVH_REMOTE_DIR` | dossier racine du domaine de l'agence (onglet Mes sites) | oui |
| `OVH_REMOTE_DIR_PREVIEW` | utilisé seulement si une branche `preview` est poussée (facultatif, non utilisé par défaut) | non |

> Les secrets ne sont jamais visibles dans le code ni dans les journaux GitHub. Ne les écrivez dans aucun fichier du dépôt.

## 3. Premier déploiement
1. Lancer d'abord **« Vérification connexion OVH »** (onglet Actions) : test en lecture seule des secrets, de la connexion et du dossier.
2. Le déploiement part tout seul à la première fusion dans `main` qui ajoute un dossier `clients/<nom-client>/site/`.
3. Vérifier le journal, puis ouvrir `https://<domaine-agence>/clients/<nom-client>/`.

Le déploiement n'écrit **que** dans `<OVH_REMOTE_DIR>/clients/` : le reste de l'hébergement n'est pas touché.

## Comportement et limites
- Les fichiers sont **ajoutés ou remplacés** ; les fichiers présents sur OVH mais supprimés du dépôt **ne sont pas effacés** (choix prudent). Pour une synchronisation stricte, ajouter `--delete` à la commande `mirror` après avoir vérifié `OVH_REMOTE_DIR`.
- La clé d'hôte SFTP est acceptée automatiquement (`sftp:auto-confirm`). Pour un niveau de sécurité supérieur, on pourra épingler l'empreinte du serveur.
- Les serveurs GitHub Actions n'ont pas d'adresse IP fixe : si une restriction IP est configurée sur l'hébergement, le déploiement sera refusé.
