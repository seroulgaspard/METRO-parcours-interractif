# METRO – Les ingrédients d'une marque forte

Site interactif tiré du rapport *METRO – Les ingrédients d'une marque forte* (Gaspard SEROUL, INSEEC BBA4, cours Brand & Corporate Strategy).
Le rapport est présenté comme un magasin METRO : 4 rayons et 33 fiches-produits, un panier, des favoris, un plan du magasin et une caisse qui imprime un ticket de lecture.

Projet pédagogique. Ce site n'est ni affilié à METRO ni approuvé par METRO.

## Structure

```
index.html              page unique (le site navigue avec des ancres #/…)
style.css               design METRO, responsive, impression
script.js               navigation, modules interactifs, panier, favoris, progression
data.js                 tout le contenu du rapport (texte intégral, 33 fiches)
sources.json            crédits et licences de toutes les images
telecharger-photos.ps1  télécharge les 37 photos des cartes dans images/cartes/ (Windows)
telecharger-photos.sh   même chose pour macOS / Linux
.nojekyll               désactive Jekyll sur GitHub Pages
documents/METRO_Catalogue_Marque.pdf
images/cartes/          photos commerciales des cartes (créé par telecharger-photos.ps1)
images/site/            bannière d'accueil, enseignes des rayons
images/partie-1 … partie-4/   visuels des fiches
```

Aucun framework, aucune compilation, aucun serveur : HTML, CSS, JavaScript et SVG natifs. Les données de visite (panier, favoris, fiches lues ou consultées) restent dans le `localStorage` du navigateur. Aucune donnée personnelle n'est collectée.

## Mise en ligne sur le dépôt existant

1. Ouvrir https://github.com/seroulgaspard/METRO-parcours-interactif.
2. Décompresser le ZIP. Son contenu (index.html, style.css, etc.) doit se trouver **à la racine** du dépôt, pas dans un sous-dossier.
3. *Add file → Upload files*, glisser tout le contenu du dossier décompressé (dossiers `images` et `documents` compris), puis *Commit changes*. Les fichiers existants du même nom sont remplacés. Supprimer à la main les anciens fichiers devenus inutiles s'il y en a (par exemple un ancien `documents/rapport-metro.pdf`).
4. Vérifier que `.nojekyll` a bien été envoyé. Les fichiers commençant par un point sont parfois masqués par le système : au besoin, créer sur GitHub un fichier vide nommé `.nojekyll` via *Add file → Create new file*.
5. *Settings → Pages* : Source « Deploy from a branch », branche `main`, dossier `/ (root)`.
6. Après une ou deux minutes, le site est à l'adresse https://seroulgaspard.github.io/METRO-parcours-interactif/

L'adresse reste la même : rien dans le code ne dépend du nom du dépôt, tous les chemins sont relatifs.

Pour tester en local : ouvrir `index.html` dans un navigateur. Tout fonctionne, sauf la liste des crédits de la page « Service client », qui lit `sources.json` et nécessite un serveur (GitHub Pages, ou `python3 -m http.server` dans le dossier).

## Modifier le contenu

Tout le texte est dans `data.js`, objet `SITE_DATA` :

- `meta` : titre, auteur, formation, chemin du PDF ;
- `introduction`, `conclusion`, `bibliographie`, `remerciement` ;
- `rayons` : les 4 parties et leur introduction ;
- `fiches` : les 33 fiches. Chaque fiche a `ref`, `rayon`, `titre`, `description`, `cardImage`, `detailImage` (quand la fiche a une illustration académique), `contenu` et `sources`.

Deux types d'images :

- `cardImage` : photographie commerciale affichée sur la carte du catalogue **et en haut de la fiche détaillée** (même photo), ainsi que pour les rayons de l'accueil, la bannière de rayon et le panier. Champs : `src` (fichier local dans `images/cartes/`), `url` (même photo sur Unsplash), `alt`, `credit`, `page`.
- `detailImage` : illustration académique de la fiche (infographie, prisme, photographies fournies). Elle est affichée dans le corps du contenu, sous la présentation du produit ; les schémas, graphiques et modules interactifs y restent aussi.

Ordre d'affichage d'une carte : le fichier local `src`, sinon la photo en ligne `url`, sinon un visuel neutre METRO.

Le champ `contenu` est une liste de blocs :

| Bloc | Rendu |
|---|---|
| `"texte"` | paragraphe |
| `{ t: "h", x: "…" }` | intertitre |
| `{ t: "quote", x: "…" }` | citation |
| `{ t: "box", x: "…" }` / `{ t: "note", x: "…" }` | encadré, note ou avertissement méthodologique |
| `{ t: "list", items: […] }` | liste |
| `{ t: "table", head: […], rows: [[…]] }` | tableau |
| `{ t: "img", src, alt, cap, credit }` | image avec légende, agrandissable |
| `{ t: "carousel", items: [ {src, alt, cap} ] }` | carrousel |
| `{ t: "mod", m: "kapferer", … }` | module interactif (frise, ring, tabs, kapferer, persona, swot…) |

Chaque module interactif a aussi une version texte complète (bouton « Afficher tout le contenu en texte »), utilisée pour l'impression et la page « Rapport complet ».

## Images

### Photos des cartes (catalogue)

Les 37 photos (33 fiches + 4 rayons) viennent d'Unsplash, sous Licence Unsplash (réutilisation gratuite, y compris commerciale, sans autorisation). Les auteurs sont crédités dans `sources.json` et sur la page « Service client ».
Pour les intégrer au dépôt : lancer `telecharger-photos.ps1` (clic droit > Exécuter avec PowerShell) dans le dossier du site, puis envoyer le dossier `images/cartes/` sur GitHub. Sans ce dossier, le site charge les mêmes photos directement depuis Unsplash.
Ces photos illustrent l'univers d'un magasin de gros ; elles ne montrent ni des produits ni des halles METRO.

### Illustrations des fiches

Convention de nommage : `images/partie-N/N-M_description.jpg` (par exemple `images/partie-2/2-4_couverture.jpg`).
Pour remplacer un visuel, garder le même nom de fichier, ou changer le champ `cardImage` ou le bloc `img` de la fiche dans `data.js`. Si une image est introuvable, le site affiche un visuel neutre METRO au lieu d'un bloc vide.

Chaque image est créditée dans `sources.json`. Les images fournies par l'auteur ont une licence **non vérifiée** : avant toute diffusion publique, vérifier que leur réutilisation est autorisée. Aucune photo n'est présentée comme une archive historique, une halle METRO identifiée ou une preuve de partenariat.

## Fonctionnalités

Accueil avec introduction et problématique, 4 rayons filtrables et triables (référence, temps de lecture), catalogue avec recherche dans le texte intégral, 33 fiches détaillées, 31 modules interactifs, panier, favoris, fiches lues et consultées, progression sauvegardée, plan du magasin (accueil, rayons, service client, caisses), passage en caisse avec ticket imprimable, sommaire académique, bibliographie et crédits, mode lecture, impression du rapport complet, téléchargement du PDF, navigation au clavier, responsive mobile.
