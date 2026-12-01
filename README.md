# METRO – Les ingrédients d'une marque forte

> Tous les ingrédients pour construire une marque forte. Édition spéciale 2026.
> Rapport de **Gaspard SEROUL**, INSEEC BBA4 – Entrepreneuriat (cours *Brand & Corporate Strategy*).

Site web interactif qui présente un rapport de stratégie de marque sous la forme d'un catalogue marchand inspiré de METRO. Le visiteur joue le rôle d'un client professionnel : il parcourt 4 rayons et 33 fiches produits, et remplit un **panier de connaissances**. Le « prix » de chaque fiche est son temps de lecture, et le total en caisse est toujours de 0,00 €.

*Projet pédagogique, non affilié à METRO.*

---

## 1. Structure du projet

```
metro-strategie-marque/
├── index.html          Structure de la page (à la racine, obligatoire pour GitHub Pages)
├── style.css           Charte graphique METRO (bleu #003B70, jaune #FFDF00)
├── script.js           Toutes les interactions (aucune dépendance)
├── data.js             TOUT le contenu du rapport : c'est le seul fichier à remplir
├── README.md           Ce fichier
├── .nojekyll           Indique à GitHub Pages de servir les fichiers tels quels
├── images/
│   ├── accueil/        hero.jpg (grande photo du bandeau d'accueil)
│   ├── partie-1/       Rayon 1 : rayon.jpg, 1-1.jpg … 1-9.jpg, frise-1.jpg … frise-5.jpg
│   ├── partie-2/       Rayon 2 : rayon.jpg, 2-1.jpg … 2-11.jpg, logo-metro.png
│   ├── partie-3/       Rayon 3 : rayon.jpg, 3-1.jpg … 3-10.jpg
│   └── partie-4/       Rayon 4 : rayon.jpg, 4-1.jpg … 4-3.jpg
└── documents/
    └── rapport-metro.pdf   Votre rapport au format PDF
```

HTML5, CSS3 et JavaScript natif uniquement. Il n'y a ni React, ni npm, ni compilation, ni serveur, ni base de données, et tous les chemins sont relatifs.

## 2. Publier sur GitHub Pages

1. Créez un dépôt public nommé **`metro-strategie-marque`** sur GitHub.
2. Cliquez sur **Add file → Upload files** et glissez **le contenu** du dossier : `index.html` doit se trouver à la racine du dépôt, pas dans un sous-dossier. Le fichier `.nojekyll` est caché sur certains ordinateurs ; il est facultatif.
3. Cliquez sur **Commit changes**.
4. Allez dans **Settings → Pages**. Dans *Build and deployment*, choisissez **Source : Deploy from a branch**, **Branch : main**, dossier **/ (root)**, puis cliquez sur **Save**.
5. Après une à deux minutes, le site est en ligne à l'adresse
   `https://VOTRE-NOM-UTILISATEUR.github.io/metro-strategie-marque/`

Pour l'essayer en local, il suffit d'ouvrir `index.html` d'un double-clic dans votre navigateur.

## 3. Intégrer le contenu du rapport

Ouvrez `data.js` dans un éditeur de texte (VS Code, Bloc-notes…). Chaque texte entre `[crochets]` est un emplacement à remplacer par votre texte.

- **Introduction et conclusion** : `introduction.contenu` et `conclusion.contenu`.
- **Les 33 fiches** : le tableau `fiches`. Chaque fiche contient :
  - `description` : la courte phrase affichée sur la carte produit ;
  - `contenu` : le texte intégral de la sous-partie, avec un paragraphe par ligne ;
  - `sources` : les sources citées dans la sous-partie ;
  - `lecture` : laissez `null` pour un calcul automatique (200 mots par minute) ;
  - `miseEnAvant: true` place la fiche dans la « Sélection de la semaine » de l'accueil.
- **Intertitres, listes, tableaux, schémas et citations** : écrivez-les dans `contenu` comme blocs (le mode d'emploi se trouve en haut de `data.js`). Exemple de tableau :
  ```js
  { type: "tableau", titre: "Tableau 3 – …", entetes: ["Critère", "METRO"], lignes: [["…", "…"]], source: "…" }
  ```
- **Modules interactifs** : `frise` (1.2), `adn` (1.4), `kapferer` (1.6), `positionnement` (1.8), `logo` (2.4), `comparateur` (2.8, 3.2, 3.8) et `swot` (4.1), en bas de `data.js`.
- **Bibliographie générale** : `bibliographie`.

> Attention aux guillemets : si votre texte contient `"`, écrivez `\"` ou utilisez les guillemets français « ». Si le site s'affiche vide après une modification, il manque probablement une virgule ou un guillemet dans `data.js`.

## 4. Ajouter les images

Déposez vos images dans `images/partie-X/` en reprenant les noms indiqués ci-dessus (`1-1.jpg` pour la fiche 1.1, etc.). Tant qu'une image manque, le site affiche à sa place un cadre **« Image à ajouter »** qui indique le chemin attendu. Vous pouvez aussi modifier le champ `image` d'une fiche dans `data.js` pour utiliser un autre nom de fichier.

Les noms de fichiers sont sensibles à la casse sur GitHub Pages : `Photo.JPG` et `photo.jpg` sont deux fichiers différents.

## 5. Fonctionnalités

| Fonction | Où |
|---|---|
| Barre de recherche (avec suggestions) parmi les 33 fiches | En-tête |
| Panier de connaissances (ajout, retrait, animation, temps total) | Cartes, fiches, page Panier |
| Favoris | Cœur sur chaque carte et fiche |
| Progression de lecture (« Marquer comme lue », reprise de lecture) | Fiches, accueil, sommaire |
| Filtres par rayon et par statut (lues, non lues, favoris, panier, interactives) et tri | Rayons, catalogue |
| Plan interactif du magasin | Accueil, menu « Plan du magasin » |
| Frise chronologique, ADN à 6 piliers, prisme de Kapferer, carte de positionnement, logo à zones cliquables, comparateur de concepts, SWOT interactive | Fiches 1.2, 1.4, 1.6, 1.8, 2.4, 2.8, 3.2, 3.8, 4.1 |
| Fiche précédente / suivante | Bas de chaque fiche |
| Sommaire académique | Menu « Sommaire » |
| Bibliographie et sources | Pied de page, sommaire |
| Mode lecture sans distraction | Bouton « œil » du menu |
| Impression du rapport complet | Bouton « imprimante » du menu |
| Passage en caisse : ticket imprimable, statistiques, conclusion, remerciement | Menu « Passage en caisse » |
| Interface responsive (ordinateur, tablette, smartphone) et navigation au clavier | Partout |

Le panier, les favoris, la progression et le mode lecture sont enregistrés dans le **localStorage** du navigateur. Aucune donnée personnelle n'est collectée ni envoyée. Le lien « Réinitialiser ma visite » du pied de page efface tout.

## 6. Personnaliser le design

Les couleurs se trouvent au début de `style.css` (variables `--blue` et `--yellow`). Les bandeaux promotionnels, le slogan et la mention légale se modifient dans `data.js` (`bandeaux` et `meta`).

---

*Projet pédagogique réalisé dans le cadre du cours Brand & Corporate Strategy (INSEEC). Ce site n'est ni affilié à METRO, ni approuvé par METRO. Les marques citées appartiennent à leurs propriétaires respectifs.*
