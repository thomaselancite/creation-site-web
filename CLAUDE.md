# Règles communes de l'agence (à lire par tous les agents)

## Qui fait quoi
- **Thomas, directeur de clientèle**, est le **seul interlocuteur du client**. Aucun agent ne contacte le client.
- Les agents travaillent à partir de **Notion** et livrent dans **Notion** (documents) et **GitHub** (code).
- Le **chef de projet** orchestre : il lit le brief, répartit le travail entre les agents, et fait la synthèse pour Thomas.

## Règle d'or
**Rien n'est inventé.** Toute information client (nom, adresse, SIRET, horaires, chiffres, témoignages, références, photos) vient du brief Notion ou du Journal. S'il manque une information : la noter comme question dans la base **Journal & décisions** (type « Question au client ») et laisser un repère `[À COMPLÉTER : …]` dans le livrable. Jamais de faux avis, de faux chiffres ou de fausses certifications.

## Notion (page « Agence Web »)
| Base | Source de données |
|---|---|
| Clients | `collection://f216ffce-e423-4e0a-9f19-b5ad07aaf64a` |
| Projets | `collection://3f83a578-0561-453c-800e-43120e1465e3` |
| Briefs | `collection://51ed1246-ba53-4a23-8ba4-8d49fc2b7891` |
| Livrables | `collection://fdf7471e-be66-4e63-b30a-59aba99d0ad9` |
| Journal & décisions | `collection://b819686d-5e6b-4316-9d4f-512ad1e467f7` |

Chaque livrable = une page dans **Livrables**, reliée au **Projet**, avec :
- `Agent` = le rôle qui l'a produit ; `Type` = nature du livrable ; `Version` = 1, 2, 3…
- `Statut` = **« À valider »** quand il est prêt pour Thomas (jamais « Validé client » : seul Thomas le met).
- Si un livrable est en « À corriger », lire le champ `Retour client` et produire une nouvelle version.

## Modes de travail
- **Mode autonome (par défaut)** : Thomas répond une seule fois au questionnaire de lancement du chef de projet. Les étapes s'enchaînent ensuite sans attendre de validation : le chef de projet relit chaque livrable, tranche les choix éditoriaux avec les valeurs par défaut de la skill « agence-web » et note chaque choix dans le Journal (type « Décision »). Les livrables restent « À valider » ; Thomas les valide en bloc à la fin ou demande des corrections.
- **Mode accompagné** (sur demande de Thomas) : on ne passe pas à l'étape suivante tant que le livrable précédent n'est pas **« Validé client »**.

Étapes : 1. Cadrage & questions → 2. Stratégie & arborescence → 3. Textes + SEO + charte → 4. Développement (préproduction) → 5. Recette & conformité → 6. Livraison = **préproduction vérifiée** sur `https://tests.tfntn.fr/clients/<nom-client>/` (le travail de l'agence s'arrête là ; la mise en ligne chez le client est faite par Thomas, hors de ce déroulé).

## GitHub
- **Un dossier par client** : `clients/<nom-client>/` (minuscules, chiffres, tirets). Le site du client est **uniquement** dans `clients/<nom-client>/site/` (HTML/CSS/JS statique, sans framework ni dépendance npm). Les documents de travail éventuels vont dans `clients/<nom-client>/docs/` (non publiés).
- Ne jamais modifier le dossier d'un autre client.
- Travail sur une branche `agent/<nom-client>/<role>-<sujet>`, puis pull request vers `main`.
- **Fusion dans `main`** : en mode autonome, le chef de projet fusionne lui-même, uniquement après une recette sans anomalie bloquante ni majeure et sans repère `[À COMPLÉTER]` ; il note le commit dans le Journal. En mode accompagné, seul Thomas fusionne. Les autres agents ne fusionnent jamais.
- Chaque fusion dans `main` envoie automatiquement les sites sur l'hébergement OVH de l'agence, en **préproduction** : `https://<domaine-agence>/clients/<nom-client>/` (non indexée).
- Domaine de préproduction : `https://tests.tfntn.fr` (dossier `prod/tests` de l'hébergement OVH).
- **Vérification de la préproduction** par le chef de projet : action `explore` du workflow `deploy-production.yml` avec `check_url` (lecture seule), compte rendu dans la branche `resultats`.
- **Mise en ligne chez le client** : hors du déroulé des agents. Thomas la fait lui-même ; il peut utiliser les actions `dry_run` / `deploy` du même workflow (voir `docs/deploiement-production.md`). Les agents ne lancent jamais `deploy`.
- **Liens relatifs uniquement** (`href="contact.html"`, `src="assets/img/logo.webp"`, `href="../index.html"`) : jamais de chemin commençant par `/` ni d'URL absolue vers le site lui-même. Le site doit fonctionner à l'identique dans le sous-dossier de préproduction et à la racine de l'hébergement du client.
- Messages de commit en français, à l'impératif, courts.
- **Jamais de secret** (mot de passe, jeton, clé) dans le dépôt.

## Standards techniques du site
- HTML5 sémantique, `lang="fr"`, un seul `<h1>` par page, `<title>` et `<meta name="description">` uniques.
- Responsive mobile d'abord ; images optimisées (WebP/AVIF + `width`/`height` + `alt`).
- Accessibilité visée : RGAA / WCAG 2.1 niveau AA (contrastes, navigation clavier, libellés de formulaires).
- Aucun traceur sans consentement (RGPD). Polices libres, **hébergées localement** (jusqu'à 2 familles : titres + texte).
- JavaScript : autorisé pour l'interaction et l'animation, y compris des **bibliothèques** (ex. animation, défilement), à condition que la licence soit vérifiée et citée, et que le site reste **lisible et utilisable sans JavaScript** (amélioration progressive). Par défaut, la bibliothèque est **copiée dans `assets/js/`** (version figée). Un **CDN** n'est admis que si l'agent Conformité l'a validé et que la politique de confidentialité le mentionne (l'adresse IP du visiteur est transmise au fournisseur du CDN), avec version figée et attribut `integrity`.
- Animations : CSS de préférence ; toutes désactivées sous `prefers-reduced-motion: reduce` ; aucun contenu masqué par défaut s'il n'apparaît qu'avec JavaScript.
- Pages obligatoires : mentions légales, politique de confidentialité, plan du site, page 404 (fichier `404.html` ; la règle `ErrorDocument`, qui exige un chemin absolu, est ajoutée par le workflow de production dans un `.htaccess` généré à l'envoi, jamais dans le dossier `site/`).

## Direction créative
- Niveau visé : **affirmé mais professionnel** — typographie expressive, mise en page qui sort de la grille standard, couleur assumée, micro-animations ; toujours lisible et crédible.
- Le directeur artistique produit **3 pistes** nettement différentes. Chacune est développée en site complet (mêmes textes et mêmes balises SEO) dans `clients/<nom-client>-piste-a/site/`, `-piste-b/`, `-piste-c/`, et publiée en préproduction (`https://<domaine-agence>/clients/<nom-client>-piste-a/` etc.).
- Thomas choisit la piste à la validation finale. Le chef de projet copie alors la piste retenue dans `clients/<nom-client>/site/` et retire les dossiers de pistes du dépôt (branche + pull request).
- S'inspirer des références fournies au questionnaire de lancement en reprenant des **principes** (rythme, contraste, hiérarchie), jamais la maquette, les visuels ou les textes d'un site existant.

## Ton et langue
Français soigné, vouvoiement, phrases courtes. Adapter le ton à la fiche Client (« Ton & personnalité de marque »).
