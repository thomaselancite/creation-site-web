# Déroulé d'un projet

| # | Étape | Agent(s) | Entrée | Livrable (Notion) | Validation |
|---|---|---|---|---|---|
| 1 | Brief | Thomas | Échange client | Client + Projet + Brief | — |
| 2 | Cadrage | Chef de projet | Brief | « Cadrage & questions » + questions dans le Journal | Thomas |
| 3 | Stratégie & arborescence | Stratège UX | Brief validé | « Stratégie », « Arborescence » | Client |
| 4 | Contenus | Rédacteur, SEO, Directeur artistique | Arborescence validée | « Textes », « SEO », « Charte graphique » | Client |
| 5 | Développement | Développeur | Contenus validés | Pull request vers `main` + livrable « Code / pull request » ; après fusion, préproduction sur `https://<domaine-agence>/clients/<nom-client>/` | Thomas |
| 6 | Recette | Recette, Conformité | Site en préproduction | « Rapport de recette », « Conformité » | Client |
| 7 | Livraison | Chef de projet (mode autonome) ou Thomas | Recette sans anomalie bloquante/majeure | Fusion dans `main`, préproduction vérifiée sur `https://tests.tfntn.fr/clients/<nom-client>/`, projet « Livré ». La mise en ligne chez le client est faite ensuite par Thomas. | Thomas (en bloc, à la fin) |

> En **mode autonome** (par défaut), la colonne « Validation » n'est pas bloquante : Thomas valide en bloc à la fin. En **mode accompagné**, chaque étape attend la validation indiquée.

## Comment lancer l'équipe
Dans une session Claude ouverte sur ce dépôt :

> « Chef de projet : lance le cadrage du projet <nom du projet> à partir de son brief Notion. »

Le chef de projet délègue ensuite aux autres agents (`.claude/agents/`) et rend compte à Thomas.

## Retours client
Thomas saisit le retour dans le champ `Retour client` du livrable, passe son statut à « À corriger », et ajoute une entrée « Retour client » dans le Journal. L'agent concerné produit la version suivante.
