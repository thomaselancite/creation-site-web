# Déroulé d'un projet

| # | Étape | Agent(s) | Entrée | Livrable (Notion) | Validation |
|---|---|---|---|---|---|
| 1 | Brief | Thomas | Échange client | Client + Projet + Brief | — |
| 2 | Cadrage | Chef de projet | Brief | « Cadrage & questions » + questions dans le Journal | Thomas |
| 3 | Stratégie & arborescence | Stratège UX | Brief validé | « Stratégie », « Arborescence » | Client |
| 4 | Contenus | Rédacteur, SEO, Directeur artistique | Arborescence validée | « Textes », « SEO », « Charte graphique » | Client |
| 5 | Développement | Développeur | Contenus validés | Pull request vers `preview` + livrable « Code / pull request » | Thomas |
| 6 | Recette | Recette, Conformité | Site en préproduction | « Rapport de recette », « Conformité » | Client |
| 7 | Mise en production | Thomas | Recette validée | Fusion `preview` → `main` → déploiement OVH | — |

## Comment lancer l'équipe
Dans une session Claude ouverte sur ce dépôt :

> « Chef de projet : lance le cadrage du projet <nom du projet> à partir de son brief Notion. »

Le chef de projet délègue ensuite aux autres agents (`.claude/agents/`) et rend compte à Thomas.

## Retours client
Thomas saisit le retour dans le champ `Retour client` du livrable, passe son statut à « À corriger », et ajoute une entrée « Retour client » dans le Journal. L'agent concerné produit la version suivante.
