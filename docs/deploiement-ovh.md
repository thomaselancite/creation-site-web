# Mise en service du déploiement automatique vers OVH

Le fichier `.github/workflows/deploy-ovh.yml` envoie le contenu du dossier `site/` sur l'hébergement OVH en **SFTP** à chaque push sur `main` (production) ou `preview` (préproduction), dès que `site/` change. On peut aussi le lancer à la main (onglet **Actions** → « Déploiement OVH » → **Run workflow**).

Tant que les secrets ne sont pas renseignés, le workflow **s'arrête sans erreur** avec un avertissement.

## 1. Récupérer les informations dans l'espace client OVH
**Web Cloud → Hébergements → votre hébergement** :
- onglet **FTP - SSH** : serveur, port, login de l'utilisateur FTP ; vérifier que **SFTP** est activé pour cet utilisateur (ou « FTP, SFTP et SSH ») ; si besoin, changer le mot de passe via « … » ;
- onglet **Mes sites** : le **dossier racine** du domaine (c'est là que le site doit être envoyé).

Références : documentation OVHcloud « Activer SFTP », « Hébergement web - Comment utiliser l'accès SSH », « Publier un site sur son hébergement web ».

## 2. Créer les secrets dans GitHub
Dépôt → **Settings → Secrets and variables → Actions → New repository secret** :

| Secret | Valeur | Obligatoire |
|---|---|---|
| `OVH_SFTP_HOST` | serveur affiché dans l'onglet FTP - SSH | oui |
| `OVH_SFTP_PORT` | port SFTP (22 par défaut si absent) | non |
| `OVH_SFTP_USER` | login FTP | oui |
| `OVH_SFTP_PASSWORD` | mot de passe de ce login | oui |
| `OVH_REMOTE_DIR` | dossier racine du site de production (onglet Mes sites) | oui |
| `OVH_REMOTE_DIR_PREVIEW` | dossier d'un sous-domaine de préproduction (ex. `preprod.mondomaine.fr`) | non |

> Les secrets ne sont jamais visibles dans le code ni dans les journaux GitHub. Ne les écrivez dans aucun fichier du dépôt.

## 3. Premier déploiement
1. Si OVH a créé une page par défaut (`index.html`) dans le dossier racine, la supprimer (recommandation OVH).
2. Onglet **Actions** → « Déploiement OVH » → **Run workflow** sur `main`.
3. Vérifier le journal, puis ouvrir le site.

## Comportement et limites
- Les fichiers sont **ajoutés ou remplacés** ; les fichiers présents sur OVH mais supprimés du dépôt **ne sont pas effacés** (choix prudent). Pour une synchronisation stricte, ajouter `--delete` à la commande `mirror` après avoir vérifié `OVH_REMOTE_DIR`.
- La clé d'hôte SFTP est acceptée automatiquement (`sftp:auto-confirm`). Pour un niveau de sécurité supérieur, on pourra épingler l'empreinte du serveur.
- Les serveurs GitHub Actions n'ont pas d'adresse IP fixe : si une restriction IP est configurée sur l'hébergement, le déploiement sera refusé.
