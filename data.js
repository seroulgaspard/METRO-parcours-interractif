/* =====================================================================
   data.js — Contenu intégral du rapport « METRO – Les ingrédients d'une marque forte »
   Source : METRO_Catalogue_Marque.pdf (41 pages) – Gaspard SEROUL, INSEEC BBA4.
   ---------------------------------------------------------------------
   Le texte des fiches est repris mot pour mot du rapport. Seule la mise
   en page change (paragraphes reconstitués, tableaux, modules interactifs).

   Blocs de contenu disponibles (champ "contenu" d'une fiche) :
     "Texte"                                   → paragraphe
     { t: "h", x: "Intertitre" }               → intertitre
     { t: "quote", x: "…" }                    → citation mise en avant (« “ » du PDF)
     { t: "box", x: "…", titre: "…" }          → encadré de réflexion
     { t: "note", x: "…" }                     → note / précaution méthodologique
     { t: "list", items: [ … ], ordered: true }
     { t: "tiles", items: [ { n, titre, x } ] } → blocs numérotés
     { t: "table", head: [ … ], rows: [ [ … ] ], caption, note }
     { t: "stats", items: [ { v, l } ], note }  → chiffres clés
     { t: "jalons", items: [ { date, x } ] }    → mini-frise
     { t: "img", src, cap, credit }            → image (cliquable pour agrandir)
     { t: "carousel", items: [ { src, cap, credit } ] }
     { t: "mod", m: "nom-du-module", … }       → composant interactif (voir script.js)
   ===================================================================== */

const CREDIT_AUTEUR = "Visuel fourni par l'auteur du rapport";
const CREDIT_SVG = "Illustration originale créée pour le site";

const SITE_DATA = {
  meta: {
    nom: "METRO – Les ingrédients d'une marque forte",
    slogan: "Tous les ingrédients pour construire une marque forte.",
    edition: "Édition spéciale 2026",
    auteur: "Gaspard SEROUL",
    formation: "INSEEC BBA4 – Entrepreneuriat",
    cours: "Brand & Corporate Strategy",
    surtitre: "Catalogue d'analyse de marque",
    signature: "Distribution professionnelle B2B · Origine allemande – Depuis 1964",
    mentionRapport: "Rapport – Cours de Brand & Corporate Strategy, INSEEC",
    pdf: "documents/METRO_Catalogue_Marque.pdf",
    heroImage: "images/site/accueil-banniere.jpg",
    mention: "Projet pédagogique réalisé dans le cadre du cours Brand & Corporate Strategy (INSEEC). Ce site n'est ni affilié à METRO, ni approuvé par METRO. Les marques citées appartiennent à leurs propriétaires respectifs."
  },

  bandeaux: [
    "Édition spéciale 2026 · 33 références de stratégie de marque en rayon",
    "Tout le savoir à 0,00 € : seul le temps de lecture compte",
    "Votre panier, vos favoris et votre progression sont sauvegardés sur cet appareil",
    "Nouveau : le rapport original est disponible en PDF au service client"
  ],

  accueil:
    "Bienvenue chez METRO. Aujourd'hui, votre panier ne contiendra pas des produits alimentaires, mais tous les ingrédients nécessaires pour comprendre et construire une marque forte. Parcourez nos quatre rayons et sélectionnez les connaissances qui vous intéressent.",

  remerciement:
    "Merci pour votre visite. Vous disposez désormais des ingrédients nécessaires pour comprendre comment METRO construit, développe et entretient une marque forte.",

  /* ---------------- Introduction (p. 1 et 3 du PDF) ---------------- */
  introduction: {
    titre: "Introduction",
    sousTitre: "METRO – Les ingrédients d'une marque forte",
    problematique:
      "À travers ce rapport, je souhaite comprendre comment METRO est parvenu à construire une marque forte sur un marché B2B, où les décisions d'achat sont souvent considérées comme plus rationnelles que sur un marché B2C.",
    contenu: [
      "Pour répondre à cette problématique, mon analyse s'articulera autour de trois axes : l'identité de marque, l'analyse sémio-discursive et l'analyse médiatico-culturelle."
    ],
    axes: [
      { n: "01", titre: "L'identité de marque", x: "Partie 1 – L'identité et l'ADN de METRO" },
      { n: "02", titre: "L'analyse sémio-discursive", x: "Partie 2 – Les signes, les symboles, les discours et les représentations" },
      { n: "03", titre: "L'analyse médiatico-culturelle", x: "Partie 3 – L'univers culturel et les contenus de marque" }
    ]
  },

  /* ---------------- Conclusion (p. 40) ---------------- */
  conclusion: {
    titre: "Conclusion générale",
    contenu: [
      "À travers ce rapport, j'ai pu constater que METRO représente bien plus qu'une entreprise spécialisée dans le commerce de gros.",
      "Depuis sa création, la marque a construit une identité autour de l'indépendance entrepreneuriale, de l'expertise professionnelle et de l'accompagnement des métiers de bouche.",
      "Son mythe fondateur repose sur une innovation commerciale qui a permis de simplifier l'approvisionnement des professionnels. Au fil du temps, METRO a su enrichir cette proposition de valeur en développant de nouveaux services, de nouveaux canaux et de nouvelles formes de communication.",
      "L'analyse sémio-discursive m'a permis de comprendre que chaque élément de la marque, qu'il s'agisse du logo, des couleurs, du discours ou de l'aménagement des halles, contribue à transmettre une identité et à construire une perception.",
      "L'analyse médiatico-culturelle a également montré que METRO cherche à s'inscrire dans un univers plus large que celui de la distribution. En s'associant à la gastronomie, aux producteurs et aux entrepreneurs, la marque développe une légitimité culturelle qui renforce son positionnement.",
      "En tant qu'étudiant spécialisé en entrepreneuriat, je considère que le principal enseignement de cette étude réside dans la capacité d'une entreprise à associer son développement économique à une véritable stratégie de marque.",
      "Une marque forte ne repose pas uniquement sur sa notoriété ou sur la qualité de ses produits. Elle repose sur sa capacité à construire une identité cohérente, à tenir ses promesses et à évoluer avec les attentes de son marché.",
      { t: "quote", x: "METRO illustre ainsi une idée que je considère comme fondamentale dans l'entrepreneuriat : pour réussir durablement, une entreprise doit chercher à contribuer à la réussite de ses clients." }
    ]
  },

  /* ---------------- Sources et bibliographie (p. 41) ---------------- */
  bibliographie: {
    head: ["Source", "Utilisation"],
    rows: [
      ["METRO France – Nous connaître", "Identité, valeurs et positionnement"],
      ["METRO – Histoire", "Frise chronologique"],
      ["METRO – Marques propres", "Architecture de marque"],
      ["METRO – Bocuse d'Or", "Analyse médiatico-culturelle"],
      ["METRO – Engagement RSE", "Responsabilité et codes émergents"],
      ["METRO – Engagé pour l'Avenir", "Discours et engagements"],
      ["Jean-Noël Kapferer", "Prisme d'identité"],
      ["Cours de Brand & Corporate Strategy, INSEEC", "Méthodes et concepts"],
      ["Carnet de bord METRO", "Exercices réalisés durant le semestre"]
    ]
  },

  /* ---------------- Les 4 rayons = les 4 parties ---------------- */
  rayons: [
    {
      id: 1, nom: "Fruits et légumes", theme: "Les racines de la marque", partie: "L'identité et l'ADN de METRO",
      description: "L'identité et l'ADN de METRO : carte d'identité, histoire, mythe fondateur, plateforme, prisme, persona et positionnement.",
      cardImage: {"src": "images/cartes/rayon-1.jpg", "url": "https://images.unsplash.com/photo-1632776350300-11016768b521?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Légumes en cagettes de bois", "credit": "Photo : mk. s / Unsplash", "page": "https://unsplash.com/photos/a-variety-of-vegetables-are-displayed-in-wooden-crates-tHHFiw6GNEU", "licence": "Licence Unsplash"},
      detailImage: "images/site/rayon-1_couverture.svg", icone: "leaf", intro: []
    },
    {
      id: 2, nom: "Épicerie", theme: "Les ingrédients de la communication", partie: "L'analyse sémio-discursive",
      description: "Les signes, les symboles, les discours et les représentations utilisés par METRO.",
      cardImage: {"src": "images/cartes/rayon-2.jpg", "url": "https://images.unsplash.com/photo-1784501025488-001592b6ee31?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Épices en vrac sur un marché", "credit": "Photo : Jameson Berrios / Unsplash", "page": "https://unsplash.com/photos/various-colorful-spices-piled-high-in-a-market-tfbzEN-GjW4", "licence": "Licence Unsplash"},
      detailImage: "images/site/rayon-2_couverture.svg", icone: "jar",
      intro: [
        "L'analyse sémio-discursive permet d'étudier les signes, les symboles, les discours et les représentations utilisés par une marque pour transmettre son identité.",
        "Dans le cas de METRO, cette analyse est particulièrement intéressante, car l'entreprise doit réussir à construire un univers reconnaissable tout en conservant une communication adaptée à une clientèle professionnelle."
      ]
    },
    {
      id: 3, nom: "Produits frais et gastronomie", theme: "La culture de marque", partie: "L'analyse médiatico-culturelle",
      description: "L'univers culturel de METRO et ses contenus de marque : Brand Content, partenariats, canaux et mesure de la performance.",
      cardImage: {"src": "images/cartes/rayon-3.jpg", "url": "https://images.unsplash.com/photo-1764207594001-32e4519ebf5d?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Meules de fromage sur étagères", "credit": "Photo : Malcolm Broström / Unsplash", "page": "https://unsplash.com/photos/round-cheeses-arranged-on-wooden-shelves-5YjRIGv2WeE", "licence": "Licence Unsplash"},
      detailImage: "images/site/rayon-3_couverture.svg", icone: "chef",
      intro: [
        "L'analyse médiatico-culturelle permet de comprendre comment une marque s'inscrit dans un univers culturel et développe des contenus afin de construire une relation avec ses publics.",
        "Dans le cas de METRO, cet univers repose principalement sur la gastronomie, les métiers de bouche, la transmission du savoir-faire et l'entrepreneuriat indépendant."
      ]
    },
    {
      id: 4, nom: "Matériel professionnel", theme: "Les outils de l'entrepreneur", partie: "Analyse critique et vision entrepreneuriale",
      description: "SWOT, recommandations stratégiques et enseignements appliqués au projet Alderia Distribution.",
      cardImage: {"src": "images/cartes/rayon-4.jpg", "url": "https://images.unsplash.com/photo-1589109807644-924edf14ee09?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Cuisine professionnelle en inox", "credit": "Photo : Ricardo Gomez Angel / Unsplash", "page": "https://unsplash.com/photos/commercial-kitchen-with-stainless-steel-equipment-rO6709B116E", "licence": "Licence Unsplash"},
      detailImage: "images/site/rayon-4_couverture.svg", icone: "tool",
      intro: [
        "Cette quatrième partie ne figure pas directement sur le tableau du professeur. Je l'ai ajoutée afin d'apporter une réflexion personnelle et de dépasser la simple restitution des notions du cours."
      ]
    }
  ],

  /* Les quatre méthodes de contenu (3.3 à 3.6) – définitions reprises du rapport */
  methodes: [
    { ref: "3.3", nom: "Association", x: "L'association consiste à rapprocher l'identité d'une marque d'un contenu, d'une personnalité ou d'un événement culturel.", exemple: "Le Bocuse d'Or" },
    { ref: "3.4", nom: "Intégration", x: "L'intégration consiste à inscrire la marque ou ses produits directement dans un contenu.", exemple: "Un chef qui réalise une recette avec des produits fournis par METRO" },
    { ref: "3.5", nom: "Édition", x: "L'édition désigne ici la capacité de la marque à construire et à diffuser sa propre ligne éditoriale.", exemple: "Catalogues, guides, articles, recettes et contenus pédagogiques" },
    { ref: "3.6", nom: "Commande", x: "La commande consiste pour une marque à faire réaliser un contenu par un acteur externe.", exemple: "Une recette réalisée par un chef partenaire, un reportage sur un producteur" }
  ],

  /* =================== LES 33 FICHES =================== */
  fiches: [
    /* ======================= RAYON 1 ======================= */
    {
      ref: "1.1", rayon: 1, titre: "Carte d'identité de la marque", titreRapport: "Carte d'identité de la marque",
      description: "Qui est METRO ? Création, origine, marché, clientèle et chiffres clés en France.",
      cardImage: {"src": "images/cartes/1-1_pommes-rouges.jpg", "url": "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Pommes rouges en vrac", "credit": "Photo : Matheus Cenali / Unsplash", "page": "https://unsplash.com/photos/bunch-of-red-apples-wXuzS9xR49M", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-1_carte-identite.jpg", credit: CREDIT_AUTEUR, miseEnAvant: true,
      contenu: [
        { t: "box", titre: "METRO", x: "Distribution professionnelle B2B<br>Origine allemande – Depuis 1964" },
        { t: "table", caption: "Carte d'identité de METRO", head: ["Caractéristiques", "Informations"], rows: [
          ["Nom", "METRO"], ["Création", "1964"], ["Pays d'origine", "Allemagne"], ["Implantation en France", "1971"],
          ["Secteur", "Commerce de gros"], ["Marché", "B2B"], ["Clients", "Restaurateurs, hôteliers, commerçants et artisans"],
          ["Activité", "Distribution alimentaire et non alimentaire"], ["Modèle historique", "Cash & Carry"],
          ["Positionnement", "Partenaire des professionnels indépendants"], ["Couleurs identitaires", "Bleu et jaune"]
        ] },
        { t: "stats", items: [
          { v: "400 000", l: "Clients en France" }, { v: "99", l: "Halles METRO" },
          { v: "9 000", l: "Collaborateurs" }, { v: "20 000", l: "Références en halles" }
        ], note: "Chiffres communiqués sur le site institutionnel de METRO France." },
        { t: "img", src: "images/partie-1/1-1_carte-identite.jpg", cap: "Synthèse visuelle de l'identité de METRO", credit: CREDIT_AUTEUR },
        "METRO se distingue des grandes surfaces traditionnelles par la nature de sa clientèle. L'entreprise s'adresse principalement à des professionnels qui achètent des produits dans le cadre d'une activité économique.",
        "Cette différence est fondamentale, car les clients ne recherchent pas uniquement un produit qui leur plaît. Ils recherchent un produit qui leur permettra de générer du chiffre d'affaires, de satisfaire leur propre clientèle et de dégager une marge commerciale.",
        "D'un point de vue entrepreneurial, METRO intervient donc directement dans la chaîne de création de valeur de ses clients. L'entreprise doit être capable de comprendre leurs contraintes économiques et opérationnelles afin de leur proposer des solutions adaptées.",
        { t: "quote", x: "La réussite de METRO dépend, en partie, de la réussite de ses propres clients." }
      ],
      sources: ["METRO France – Nous connaître (identité, valeurs et positionnement)", "Site institutionnel de METRO France (chiffres clés)"]
    },
    {
      ref: "1.2", rayon: 1, titre: "Histoire et frise chronologique", titreRapport: "L'histoire de METRO et sa frise chronologique",
      description: "De la naissance du Cash & Carry en 1964 à l'écosystème de services d'aujourd'hui, en huit étapes.",
      cardImage: {"src": "images/cartes/1-2_etal-legumes.jpg", "url": "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Étal de légumes frais", "credit": "Photo : Thomas Le / Unsplash", "page": "https://unsplash.com/photos/vegetable-stand-photo-pRJhn4MbsMM", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-2_halle-ancienne.jpg", credit: CREDIT_AUTEUR,
      contenu: [
        { t: "mod", m: "frise", etapes: [
          { date: "1964", titre: "La naissance du concept", x: "METRO développe en Allemagne son modèle Cash & Carry, destiné aux professionnels." },
          { date: "1971", titre: "L'arrivée en France", x: "METRO commence son développement sur le marché français." },
          { date: "1981-1989", titre: "Adaptation du concept", x: "Développement d'un format de point de vente plus compact, d'environ 3 300 m²." },
          { date: "1990-1999", titre: "Expansion territoriale", x: "Création de 50 points de vente en France durant cette période." },
          { date: "2000-2009", titre: "Développement des services", x: "L'entreprise enrichit progressivement son offre et investit dans la formation." },
          { date: "2019", titre: "Accélération du commerce digital", x: "Développement du e-commerce et évolution du parcours d'achat." },
          { date: "2022", titre: "Renforcement du réseau français", x: "Ouverture du 99e point de vente à Lyon-Gerland." },
          { date: "Aujourd'hui", titre: "Un écosystème de services", x: "Association des halles physiques, de la livraison, du commerce en ligne et des outils numériques.", img: "images/partie-1/1-2_halle-rayonnages.jpg", cap: "Rayonnages d'une halle METRO (photographie fournie, date non précisée)" }
        ] },
        { t: "note", x: "Sources : historique de METRO France et carnet de bord initial." },
        "L'évolution historique de METRO permet de comprendre qu'une entreprise ne peut pas conserver indéfiniment le même modèle économique sans s'adapter à son environnement.",
        { t: "carousel", items: [
          { src: "images/partie-1/1-2_halle-ancienne.jpg", cap: "Une halle METRO (photographie fournie ; date et lieu non précisés)", credit: CREDIT_AUTEUR },
          { src: "images/partie-1/1-2_halle-rayonnages.jpg", cap: "Rayonnages en halle (photographie fournie ; date et lieu non précisés)", credit: CREDIT_AUTEUR }
        ] },
        "Au départ, METRO répondait principalement à une problématique d'approvisionnement. Avec le développement de la concurrence, des nouvelles technologies et des habitudes de consommation, l'entreprise a progressivement élargi son activité.",
        "Cette évolution représente une forme d'innovation continue. METRO ne cherche pas à abandonner son activité historique, mais à l'enrichir afin de conserver sa pertinence sur le marché.",
        { t: "quote", x: "En tant que futur entrepreneur, je retiens de cette évolution qu'un modèle économique performant à un moment donné ne garantit pas nécessairement la réussite future de l'entreprise." }
      ],
      sources: ["METRO – Histoire (frise chronologique)", "Carnet de bord METRO"]
    },
    {
      ref: "1.3", rayon: 1, titre: "Histoire phare et mythe fondateur", titreRapport: "L'histoire phare et le mythe fondateur de METRO",
      description: "Le Cash & Carry de 1964 et le récit de l'indépendance entrepreneuriale : le professionnel en héros, METRO en allié.",
      cardImage: {"src": "images/cartes/1-3_tomates.jpg", "url": "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Tomates fraîches vues de dessus", "credit": "Photo : Lars Blankers / Unsplash", "page": "https://unsplash.com/photos/top-view-of-tomatoes-6Z7Ss9jlEL0", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-3_couverture.jpg", credit: CREDIT_AUTEUR,
      contenu: [
        "Le mythe fondateur correspond à l'histoire autour de laquelle une marque construit son identité, sa légitimité et sa raison d'être.",
        "Dans le cas de METRO, ce mythe repose sur la création du modèle Cash & Carry en Allemagne en 1964.",
        { t: "img", src: "images/partie-1/1-3_couverture.jpg", cap: "Un professionnel et son chariot devant une halle METRO (photographie fournie ; date non précisée)", credit: CREDIT_AUTEUR, side: true },
        "Avant le développement de ce modèle, les restaurateurs et les commerçants pouvaient être confrontés à une multitude de fournisseurs, ce qui complexifiait leur approvisionnement.",
        "METRO apporte une réponse à cette problématique en regroupant dans un même espace une grande diversité de marchandises accessibles aux professionnels. Ces derniers peuvent choisir leurs produits, les payer et les emporter directement.",
        { t: "h", x: "Cette innovation apporte quatre bénéfices majeurs :" },
        { t: "tiles", items: [
          { n: "01", titre: "Une simplification des achats." }, { n: "02", titre: "Un gain de temps." },
          { n: "03", titre: "Une plus grande autonomie." }, { n: "04", titre: "Une meilleure maîtrise de l'approvisionnement." }
        ] },
        "Cependant, la véritable force de cette histoire ne repose pas uniquement sur l'innovation commerciale. Elle réside dans la capacité de METRO à construire un récit autour de l'indépendance entrepreneuriale.",
        { t: "mod", m: "recit" },
        "Dans ce récit, le professionnel indépendant représente le héros. Il possède un savoir-faire, une ambition et la volonté de développer son activité. METRO intervient comme l'allié qui lui fournit les ressources nécessaires à sa réussite.",
        { t: "box", titre: "Interprétation du récit fondateur de METRO", x: "Ce mythe reste pertinent aujourd'hui, car les difficultés rencontrées par les entrepreneurs indépendants existent toujours, même si elles ont évolué.<br><br>La promesse historique de METRO peut ainsi être résumée par une idée : donner aux entrepreneurs les moyens de réussir tout en préservant leur indépendance." }
      ],
      sources: ["METRO – Histoire", "Carnet de bord METRO"]
    },
    {
      ref: "1.4", rayon: 1, titre: "ADN de la marque", titreRapport: "L'ADN de la marque",
      description: "Les six piliers qui constituent l'ADN de METRO, de l'expertise professionnelle à l'indépendance entrepreneuriale.",
      cardImage: {"src": "images/cartes/1-4_carottes.jpg", "url": "https://images.unsplash.com/photo-1556934776-9ce92a5ce665?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Carottes fraîches", "credit": "Photo : Irina / Unsplash", "page": "https://unsplash.com/photos/orange-carrots-lot-WZbJPdz42VM", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-4_couverture.jpg", credit: CREDIT_AUTEUR, miseEnAvant: true,
      contenu: [
        "L'ADN d'une marque représente l'ensemble des éléments fondamentaux qui définissent son identité. Il permet de comprendre ce qu'elle est, ce qu'elle défend et les raisons pour lesquelles elle existe.",
        "Après avoir étudié METRO, j'ai identifié six piliers principaux qui constituent son ADN.",
        { t: "mod", m: "ring", centre: "ADN", sous: "METRO", items: [
          { n: "01", titre: "L'expertise professionnelle", x: ["METRO développe une connaissance approfondie des métiers de bouche. Cette expertise lui permet d'adapter ses produits, ses conditionnements et ses services aux attentes de sa clientèle.", "La marque cherche ainsi à créer une valeur supplémentaire difficilement reproductible par un distributeur généraliste."] },
          { n: "02", titre: "La performance économique", x: ["Les professionnels doivent maîtriser leurs coûts et préserver leur rentabilité. METRO intègre cette dimension dans sa proposition de valeur en proposant des produits adaptés aux volumes et aux budgets des entreprises."] },
          { n: "03", titre: "La proximité", x: ["La proximité est à la fois géographique et humaine. Elle repose sur la présence physique des halles, mais également sur la relation entre les collaborateurs et les clients.", "Cette relation permet de mieux comprendre les besoins du marché et d'adapter l'offre."] },
          { n: "04", titre: "La confiance", x: ["Dans une relation B2B, la confiance constitue un actif stratégique. Un restaurateur dépend directement de la disponibilité et de la qualité de ses approvisionnements.", "Une défaillance du fournisseur peut avoir des conséquences sur son activité et sa réputation."] },
          { n: "05", titre: "L'innovation", x: ["Le développement du commerce en ligne, de la livraison et des services numériques montre la volonté de METRO d'anticiper l'évolution du marché.", "L'innovation permet également à l'entreprise de trouver de nouvelles sources de création de valeur."] },
          { n: "06", titre: "L'indépendance entrepreneuriale", x: ["METRO valorise les commerçants et les restaurateurs qui développent leur propre activité.", "Cette dimension donne une signification plus humaine à son modèle économique et constitue un prolongement de son mythe fondateur."] }
        ] },
        { t: "img", src: "images/partie-1/1-4_couverture.jpg", cap: "L'ADN de METRO : cinq moments, une constante (infographie)", credit: CREDIT_AUTEUR }
      ],
      sources: ["METRO France – Nous connaître", "Carnet de bord METRO"]
    },
    {
      ref: "1.5", rayon: 1, titre: "Plateforme de marque", titreRapport: "La plateforme de marque",
      description: "Raison d'être, mission, vision, valeurs, promesse, preuves et personnalité : une synthèse personnelle.",
      cardImage: {"src": "images/cartes/1-5_oranges.jpg", "url": "https://images.unsplash.com/photo-1648989976792-5a58bdd3ad05?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Pile d'oranges", "credit": "Photo : Eugene Golovesov / Unsplash", "page": "https://unsplash.com/photos/a-pile-of-oranges-sitting-next-to-each-other-VEQu7a2yN6E", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-5_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "La plateforme de marque permet de formaliser les éléments stratégiques qui orientent les décisions et la communication d'une entreprise.",
        { t: "mod", m: "tabs", style: "plateforme", head: ["Élément", "Analyse de METRO"], items: [
          { label: "Raison d'être", x: ["Contribuer à la réussite des professionnels indépendants."] },
          { label: "Mission", x: ["Faciliter leurs choix et leur activité quotidienne."] },
          { label: "Vision", x: ["Devenir leur partenaire privilégié sur le long terme."] },
          { label: "Valeurs", x: ["Confiance, passion, expertise et entrepreneuriat."] },
          { label: "Promesse", x: ["Apporter des produits et des solutions adaptés aux besoins professionnels."] },
          { label: "Preuves", x: ["Réseau de halles, marques propres, services, livraison et expertise."] },
          { label: "Personnalité", x: ["Professionnelle, pragmatique et accessible."] }
        ] },
        { t: "note", x: "Cette plateforme est une synthèse personnelle construite à partir de la communication institutionnelle de METRO, et non une reproduction de sa plateforme officielle." },
        "Ce qui me paraît intéressant dans cette plateforme, c'est la cohérence entre les intérêts économiques de METRO et ceux de ses clients. Plus un restaurateur développe son activité, plus ses besoins en approvisionnement peuvent augmenter.",
        { t: "box", x: "METRO a donc intérêt à investir dans la réussite de ses clients plutôt que de rechercher uniquement une rentabilité immédiate." }
      ],
      sources: ["METRO France – Nous connaître", "Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "1.6", rayon: 1, titre: "Prisme d'identité de Kapferer", titreRapport: "Le prisme d'identité de Kapferer",
      description: "Physique, personnalité, culture, relation, reflet et mentalisation : le prisme de Jean-Noël Kapferer appliqué à METRO.",
      cardImage: {"src": "images/cartes/1-6_citrons.jpg", "url": "https://images.unsplash.com/photo-1432457990754-c8b5f21448de?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Citrons jaunes", "credit": "Photo : Ernest Porzi / Unsplash", "page": "https://unsplash.com/photos/bunch-of-yellow-lemon-Z-Y6I45f9kQ", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-6_couverture.jpg", credit: CREDIT_AUTEUR, miseEnAvant: true,
      contenu: [
        "Le prisme d'identité de Jean-Noël Kapferer permet d'analyser une marque à travers six dimensions complémentaires.",
        { t: "h", x: "Prisme d'identité appliqué à METRO" },
        { t: "mod", m: "kapferer", items: [
          { id: "physique", n: "01", nom: "Le physique", x: ["Le physique correspond aux éléments tangibles permettant d'identifier la marque : son logo, ses couleurs, ses halles, ses emballages et ses conditionnements professionnels."] },
          { id: "personnalite", n: "02", nom: "La personnalité", x: ["Si METRO était une personne, je la considérerais comme un entrepreneur expérimenté, pragmatique, organisé et capable de transmettre ses connaissances.", "Sa personnalité repose davantage sur la crédibilité et l'efficacité que sur le divertissement."] },
          { id: "culture", n: "03", nom: "La culture", x: ["METRO s'inscrit dans une culture entrepreneuriale fondée sur le travail, l'autonomie, la performance et la transmission du savoir-faire culinaire."] },
          { id: "relation", n: "04", nom: "La relation", x: ["La marque cherche à dépasser la simple relation commerciale entre un fournisseur et un acheteur pour construire une relation de partenariat."] },
          { id: "reflet", n: "05", nom: "Le reflet", x: ["Le client représenté par METRO est généralement un professionnel passionné, indépendant, dynamique et responsable de la réussite de son établissement."] },
          { id: "mentalisation", n: "06", nom: "La mentalisation", x: ["À travers ses achats chez METRO, le client peut renforcer le sentiment d'être un entrepreneur compétent, organisé et capable de maîtriser son activité."] }
        ] },
        { t: "box", x: "Ce prisme permet de constater que METRO possède une identité relativement cohérente entre son univers physique, ses valeurs et sa proposition commerciale." },
        { t: "img", src: "images/partie-1/1-6_couverture.jpg", cap: "Le prisme d'identité de METRO – analyse détaillée selon le modèle de Kapferer (infographie)", credit: CREDIT_AUTEUR }
      ],
      sources: ["Jean-Noël Kapferer (prisme d'identité)", "Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "1.7", rayon: 1, titre: "Persona", titreRapport: "Le persona de METRO",
      description: "Thomas, 38 ans, restaurateur indépendant : la fiche client d'un persona fictif représentant la cible.",
      cardImage: {"src": "images/cartes/1-7_legumes-verts.jpg", "url": "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Légumes verts et salades", "credit": "Photo : nrd / Unsplash", "page": "https://unsplash.com/photos/bunch-of-vegetables-D6Tu_L3chLE", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-7_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        { t: "mod", m: "persona", nom: "Thomas, 38 ans", mention: "Persona fictif représentant la clientèle cible", initiale: "T",
          profil: ["Restaurateur indépendant", "Gérant d'une petite équipe", "Responsable des achats et de la rentabilité de son établissement."],
          head: ["Caractéristiques", "Description"],
          rows: [
            ["Objectifs", "Développer son restaurant et fidéliser sa clientèle."],
            ["Besoins", "Qualité, disponibilité, rapidité et prix compétitifs."],
            ["Motivations", "Réussite entrepreneuriale et passion pour la cuisine."],
            ["Contraintes", "Trésorerie, manque de temps et coûts d'exploitation."],
            ["Habitudes", "Achats professionnels réguliers et comparaison des fournisseurs."],
            ["Critères de décision", "Prix, qualité, fiabilité et praticité."],
            ["Frustrations", "Ruptures de stock, retards et augmentation des prix."]
          ] },
        "La construction de ce persona permet de mieux comprendre les attentes auxquelles METRO doit répondre.",
        "Thomas ne cherche pas simplement à acheter des produits alimentaires. Il cherche à optimiser l'ensemble de son activité.",
        "Par exemple, une commande livrée en retard peut perturber un service entier. De même, une augmentation du prix des matières premières peut directement réduire la rentabilité de son restaurant.",
        { t: "box", x: "Pour METRO, comprendre ces problématiques permet de développer des services à forte valeur ajoutée et d'améliorer la fidélisation." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC", "Carnet de bord METRO"]
    },
    {
      ref: "1.8", rayon: 1, titre: "Positionnement stratégique", titreRapport: "Le positionnement stratégique",
      description: "Offre étendue, expertise professionnelle et services complémentaires : une carte de positionnement qualitative.",
      cardImage: {"src": "images/cartes/1-8_poivrons.jpg", "url": "https://images.unsplash.com/photo-1774712471470-5aa92dfc94ae?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Rangées de poivrons jaunes, orange et rouges", "credit": "Photo : Judith Chambers / Unsplash", "page": "https://unsplash.com/photos/rows-of-colorful-bell-peppers-in-yellow-orange-and-red-ICg9zFfjlwE", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-8_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "Le positionnement correspond à la place qu'une marque souhaite occuper dans l'esprit de ses clients par rapport à ses concurrents.",
        "METRO possède un positionnement qui combine plusieurs dimensions : une offre étendue, une expertise professionnelle et des services complémentaires.",
        { t: "mod", m: "positionnement", centre: "METRO", dims: ["Offre étendue", "Expertise professionnelle", "Services complémentaires"] },
        { t: "note", x: "Carte de positionnement qualitative, issue de mon interprétation et non d'une étude quantitative." },
        "L'objectif de METRO est de ne pas être perçu uniquement comme un distributeur proposant des prix intéressants, mais comme un partenaire capable d'accompagner les professionnels dans le développement de leur activité.",
        "Cette stratégie permet potentiellement de réduire la dépendance de l'entreprise à une concurrence exclusivement fondée sur les prix.",
        "En effet, une entreprise qui se différencie uniquement par ses tarifs peut rapidement perdre ses clients lorsqu'un concurrent propose une offre moins chère."
      ],
      sources: ["METRO France – Nous connaître (positionnement)"]
    },
    {
      ref: "1.9", rayon: 1, titre: "Identité et image de marque", titreRapport: "L'identité et l'image de marque",
      description: "Ce que METRO souhaite représenter face à ce que les clients perçoivent réellement.",
      cardImage: {"src": "images/cartes/1-9_fruits-marche.jpg", "url": "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Fruits variés sur un marché", "credit": "Photo : Jacopo Maiarelli / Unsplash", "page": "https://unsplash.com/photos/assorted-fruits-at-the-market--gOUx23DNks", "licence": "Licence Unsplash"},
      detailImage: "images/partie-1/1-9_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "Il est important de distinguer l'identité de marque de l'image de marque.",
        { t: "mod", m: "compare", a: "Identité de marque", b: "Image de marque", rows: [
          ["Ce que METRO souhaite représenter.", "Ce que les clients perçoivent réellement."],
          ["Construction interne.", "Perception externe."],
          ["Partenaire des entrepreneurs.", "Grossiste, fournisseur ou partenaire selon les clients."],
          ["Expertise et accompagnement.", "Expérience réellement vécue par les professionnels."]
        ] },
        "L'un des enjeux stratégiques de METRO consiste à réduire l'écart entre ces deux dimensions.",
        "Si l'entreprise souhaite être perçue comme un partenaire, mais que ses clients la considèrent uniquement comme un lieu d'approvisionnement, sa stratégie de marque n'est pas pleinement aboutie.",
        { t: "box", x: "Il est donc nécessaire de traduire les promesses de communication en actions concrètes." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },

    /* ======================= RAYON 2 ======================= */
    {
      ref: "2.1", rayon: 2, titre: "Les cinq leviers et dimensions des codes de marque", titreRapport: "Les cinq leviers et dimensions des codes de marque",
      description: "Visuel, verbal, narratif, sensoriel et pratique : les cinq dimensions à travers lesquelles s'expriment les codes de METRO.",
      cardImage: {"src": "images/cartes/2-1_pates.jpg", "url": "https://images.unsplash.com/photo-1551462147-ff29053bfc14?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Pâtes sèches de trois formes", "credit": "Photo : Heather Gill / Unsplash", "page": "https://unsplash.com/photos/uncooked-three-pastas-SJ7uORconic", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-1_couverture.jpg", credit: CREDIT_AUTEUR, miseEnAvant: true,
      contenu: [
        "Dans mon carnet de bord, j'avais étudié les cinq dimensions à travers lesquelles les codes de METRO s'expriment : le visuel, le verbal, le narratif, le sensoriel et le pratique.",
        { t: "mod", m: "tabs", style: "leviers", items: [
          { label: "Visuel", titre: "Premier levier : le visuel", x: [
            "Le levier visuel regroupe l'ensemble des éléments graphiques et physiques permettant de reconnaître METRO.",
            "L'utilisation du bleu et du jaune, les espaces de vente industriels, les photographies de produits et les grands conditionnements construisent un univers professionnel.",
            "Contrairement aux grandes surfaces traditionnelles, METRO ne cherche pas principalement à reproduire un environnement familial ou récréatif. L'aménagement des halles privilégie la fonctionnalité, la lisibilité et l'efficacité."
          ], quote: "Ces éléments traduisent visuellement la promesse de la marque.", img: "images/partie-1/1-2_halle-rayonnages.jpg", cap: "Grands conditionnements et rayonnages en halle (photographie fournie)" },
          { label: "Verbal", titre: "Deuxième levier : le verbal", x: [
            "Le levier verbal correspond aux mots, aux expressions et au ton employés par METRO.",
            "Son vocabulaire est principalement orienté autour de l'expertise, de la qualité, de la rentabilité, de la proximité et du savoir-faire professionnel.",
            "METRO communique avec un ton concret et rassurant, adapté aux préoccupations économiques de sa clientèle."
          ], quote: "La marque cherche ainsi à démontrer qu'elle comprend les réalités du métier de ses clients." },
          { label: "Narratif", titre: "Troisième levier : le narratif", x: [
            "Le levier narratif concerne les histoires racontées par la marque.",
            "METRO met en scène des chefs, des commerçants, des producteurs et des artisans afin de valoriser leurs parcours et leur savoir-faire.",
            "L'entreprise ne se présente pas systématiquement comme le personnage principal. Elle donne une place importante aux professionnels qui utilisent ses produits."
          ], quote: "Cette stratégie permet de rendre la marque plus humaine et de créer une identification auprès de sa clientèle." },
          { label: "Sensoriel", titre: "Quatrième levier : le sensoriel", x: [
            "Le levier sensoriel rassemble les éléments liés aux cinq sens.",
            "Dans les halles METRO, la fraîcheur des produits, leurs couleurs, leurs textures et leur présentation participent à l'expérience d'achat.",
            "La possibilité d'observer et de sélectionner directement les marchandises permet au professionnel d'évaluer leur qualité avant de les acheter."
          ], quote: "L'expérience sensorielle joue donc un rôle dans la construction de la confiance." },
          { label: "Pratique", titre: "Cinquième levier : le pratique", x: [
            "Le levier pratique représente la manière dont la marque s'intègre concrètement dans la vie quotidienne de ses clients.",
            "Chez METRO, il se manifeste à travers les conditionnements professionnels, les différents modes d'achat, les solutions logistiques et les outils numériques."
          ], quote: "Cette dimension est essentielle dans un environnement B2B, car la qualité de l'expérience dépend directement de la capacité du fournisseur à simplifier l'activité de ses clients." }
        ] },
        { t: "img", src: "images/partie-2/2-1_couverture.jpg", cap: "Où chercher les codes ? Les cinq dimensions d'analyse appliquées à METRO (infographie)", credit: CREDIT_AUTEUR }
      ],
      sources: ["Carnet de bord METRO", "Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "2.2", rayon: 2, titre: "Les trois âges des codes", titreRapport: "Les trois âges des codes de catégorie",
      description: "Codes résiduels, dominants et émergents : du grossiste historique au partenaire digital et responsable.",
      cardImage: {"src": "images/cartes/2-2_riz.jpg", "url": "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Grains de riz blanc", "credit": "Photo : Pierre Bamin / Unsplash", "page": "https://unsplash.com/photos/raw-white-rice-grains-background--LdilhDx3sk", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-2_couverture.jpg", credit: CREDIT_AUTEUR,
      contenu: [
        "Une marque évolue dans un secteur possédant déjà ses propres codes. Ces codes peuvent être classés en trois catégories : résiduels, dominants et émergents.",
        { t: "mod", m: "ages", items: [
          { id: "residuels", label: "Résiduels", titre: "Les codes résiduels : le grossiste historique", x: [
            "Les codes résiduels correspondent aux héritages historiques d'un secteur. Ils sont moins représentatifs de son évolution actuelle, mais restent présents dans son identité.",
            "Chez METRO, ils se retrouvent dans les entrepôts industriels, les achats en grandes quantités, les catalogues papier et les relations commerciales principalement transactionnelles.",
            "Ils rappellent les origines du Cash & Carry."
          ], box: "L'entreprise doit conserver les avantages de ces codes sans rester enfermée dans une image de grossiste traditionnel." },
          { id: "dominants", label: "Dominants", titre: "Les codes dominants : le fournisseur professionnel", x: [
            "Les codes dominants représentent les standards actuellement attendus sur le marché.",
            "Dans le secteur de la distribution professionnelle, ils concernent la compétitivité des prix, la disponibilité, la qualité, la traçabilité, la sécurité alimentaire et l'efficacité logistique.",
            "METRO doit maîtriser ces codes afin de rester crédible face à ses concurrents."
          ], quote: "Cependant, respecter les standards du marché ne suffit pas nécessairement à créer un avantage concurrentiel." },
          { id: "emergents", label: "Émergents", titre: "Les codes émergents : le partenaire digital et responsable", x: [
            "Les codes émergents correspondent aux nouvelles tendances susceptibles de transformer le secteur.",
            "Chez METRO, ils se manifestent notamment par la digitalisation, l'accompagnement personnalisé, la responsabilité environnementale et l'intégration de nouveaux services."
          ], quote: "D'un point de vue entrepreneurial, ces codes représentent des opportunités de développement. Une entreprise capable de les identifier suffisamment tôt peut acquérir un avantage concurrentiel et anticiper les attentes futures de ses clients." }
        ] },
        { t: "note", x: "Représentation théorique de l'évolution des codes, sans données quantitatives." },
        { t: "img", src: "images/partie-2/2-2_couverture.jpg", cap: "Les trois âges des codes de METRO (infographie)", credit: CREDIT_AUTEUR }
      ],
      sources: ["METRO – Engagement RSE (responsabilité et codes émergents)", "Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "2.3", rayon: 2, titre: "Codes suivis, détournés et en rupture", titreRapport: "Les codes suivis, détournés et en rupture",
      description: "La mayonnaise METRO Chef de 4,7 kg, la valorisation des producteurs et les services numériques DISH.",
      cardImage: {"src": "images/cartes/2-3_bocaux-sauce.jpg", "url": "https://images.unsplash.com/photo-1598103466091-d1e35f5822c7?w=800&h=600&fit=crop&q=75&fm=jpg&crop=bottom", "alt": "Bocaux de sauce tomate", "credit": "Photo : Anshu A / Unsplash", "page": "https://unsplash.com/photos/three-clear-glass-jars-on-brown-wooden-table-mVUs_adTiX8", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-3_couverture.jpg", credit: CREDIT_AUTEUR,
      contenu: [
        "L'intérêt de l'analyse des codes est de comprendre comment METRO se positionne par rapport aux conventions de son marché.",
        { t: "mod", m: "cards", style: "codes", items: [
          { tag: "Suivre les codes", visuel: "4,7 kg", sous: "Mayonnaise METRO Chef", titre: "Le conditionnement professionnel", x: [
            "La mayonnaise METRO Chef en conditionnement de 4,7 kg illustre les codes traditionnels de la distribution B2B.",
            "Le grand conditionnement répond aux besoins des restaurateurs en matière de volume, de praticité et de coût unitaire.",
            "METRO respecte ici les conventions du secteur afin de conserver sa légitimité auprès des professionnels."
          ] },
          { tag: "Détourner les codes", visuel: "Producteur", sous: "Origine et savoir-faire", titre: "La valorisation des producteurs", x: [
            "METRO transforme un produit alimentaire relativement standard en support de communication autour de l'origine et du savoir-faire.",
            "Dans un modèle de distribution traditionnel, une pomme peut être présentée principalement à travers son prix, sa variété et son conditionnement.",
            "En mettant en avant le producteur et son exploitation, METRO ajoute une dimension humaine et culturelle à l'achat.",
            "La marque ne commercialise plus seulement un produit, mais également une histoire, une origine et un engagement."
          ] },
          { tag: "Rompre avec les codes", visuel: "DISH", sous: "Services numériques", titre: "Les services numériques DISH", x: [
            "METRO dépasse le cadre de la distribution de marchandises en proposant des solutions numériques aux restaurateurs.",
            "Cette stratégie constitue une rupture relative avec l'image traditionnelle du commerce de gros.",
            "L'entreprise intervient désormais dans d'autres dimensions de l'activité professionnelle, comme la gestion ou la présence numérique.",
            "Cette évolution peut renforcer la fidélisation, car la relation commerciale ne repose plus exclusivement sur l'approvisionnement."
          ] }
        ] },
        { t: "img", src: "images/partie-2/2-3_couverture.jpg", cap: "Quels codes METRO suit, détourne ou rompt ? (infographie)", credit: CREDIT_AUTEUR }
      ],
      sources: ["METRO – Marques propres", "Carnet de bord METRO"]
    },
    {
      ref: "2.4", rayon: 2, titre: "Analyse sémiologique du logo", titreRapport: "L'analyse sémiologique du logo",
      description: "Le bleu, le jaune, la typographie, le contraste et la lisibilité : ce que dit le logo de METRO.",
      cardImage: {"src": "images/cartes/2-4_huile.jpg", "url": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Huile en burette de verre", "credit": "Photo : Roberta Sorge / Unsplash", "page": "https://unsplash.com/photos/clear-glass-cruet-bottle-uOBApnN_K7w", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-4_couverture.svg", credit: CREDIT_SVG, miseEnAvant: true,
      contenu: [
        "Le logo de METRO constitue l'un des principaux éléments de reconnaissance de la marque.",
        { t: "mod", m: "logo", zones: [
          { id: "bleu", nom: "Le bleu", x: "Il peut évoquer le sérieux, la stabilité, la confiance et le professionnalisme. Il correspond à la volonté de construire une relation fiable avec une clientèle B2B." },
          { id: "jaune", nom: "Le jaune", x: "Il attire l'attention et peut évoquer le dynamisme, l'accessibilité et l'énergie commerciale." },
          { id: "contraste", nom: "Le contraste", x: "La combinaison de ces couleurs crée un contraste visuel important, permettant une identification rapide de l'enseigne." },
          { id: "typographie", nom: "La typographie", x: "La typographie repose sur des lettres capitales épaisses, relativement simples et facilement lisibles." },
          { id: "lisibilite", nom: "La lisibilité", x: "Ce choix graphique peut être interprété comme une volonté de transmettre une image de solidité et d'efficacité." }
        ] },
        { t: "box", x: "Contrairement à certaines marques qui utilisent des logos particulièrement complexes pour raconter une histoire, METRO privilégie une identité graphique fonctionnelle." }
      ],
      sources: ["METRO France – Nous connaître"]
    },
    {
      ref: "2.5", rayon: 2, titre: "Architecture de marque", titreRapport: "L'architecture de marque",
      description: "METRO Chef, METRO Professional et Aro : trois marques propres pour segmenter l'offre.",
      cardImage: {"src": "images/cartes/2-5_sauce-tomate.jpg", "url": "https://images.unsplash.com/photo-1752627559682-9b7f0f0ded4e?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Sauce tomate en préparation", "credit": "Photo : stephan de MARANTHI / Unsplash", "page": "https://unsplash.com/photos/tomato-sauce-being-stirred-with-a-wooden-spoon-GDn4iLAJijo", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-5_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "METRO dispose également de plusieurs marques propres lui permettant de segmenter son offre.",
        { t: "mod", m: "cards", style: "marques", items: [
          { tag: "Marque propre", titre: "METRO Chef", x: ["Une offre alimentaire professionnelle orientée vers la qualité, la régularité et la créativité culinaire."] },
          { tag: "Marque propre", titre: "METRO Professional", x: ["Une offre d'équipements et de matériel conçue pour répondre aux contraintes professionnelles."] },
          { tag: "Marque propre", titre: "Aro", x: ["Une marque orientée vers les produits essentiels et la maîtrise des coûts."] }
        ] },
        { t: "note", x: "Source : présentation officielle des marques propres METRO." },
        "Le développement de marques propres présente plusieurs intérêts économiques.",
        "Il permet à METRO de différencier son assortiment, de mieux maîtriser son offre, de couvrir différents niveaux de prix et de renforcer la fidélisation.",
        { t: "box", x: "Contrairement à un produit national pouvant être commercialisé dans de nombreux réseaux, une marque exclusive crée une raison supplémentaire de revenir chez le distributeur." }
      ],
      sources: ["METRO – Marques propres (architecture de marque)"]
    },
    {
      ref: "2.6", rayon: 2, titre: "Énonciateur", titreRapport: "L'énonciateur de METRO",
      description: "Qui prend la parole au nom de METRO ? L'entreprise, ses collaborateurs, des experts, des chefs, des producteurs et des clients.",
      cardImage: {"src": "images/cartes/2-6_epices.jpg", "url": "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Épices variées", "credit": "Photo : Ratul Ghosh / Unsplash", "page": "https://unsplash.com/photos/a-variety-of-spices-on-a-white-table-NPrWYa69Mz0", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-6_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "L'énonciateur représente celui qui prend la parole au sein du discours de marque.",
        "Dans le cas de METRO, l'énonciateur principal est l'entreprise elle-même, qui adopte une posture de spécialiste de la distribution professionnelle.",
        "Cependant, cette prise de parole peut être incarnée par différents acteurs : les collaborateurs, les experts, les chefs cuisiniers, les producteurs ou encore les clients.",
        { t: "mod", m: "voix", centre: "METRO", sous: "Énonciateur principal", items: ["Les collaborateurs", "Les experts", "Les chefs cuisiniers", "Les producteurs", "Les clients"] },
        "L'utilisation de plusieurs énonciateurs permet de renforcer la crédibilité du discours.",
        "Un chef qui présente une recette apporte une légitimité technique, tandis qu'un restaurateur qui partage son expérience apporte une preuve plus proche de la réalité du client.",
        { t: "box", x: "METRO construit donc un discours collectif autour de son écosystème professionnel." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "2.7", rayon: 2, titre: "Ethos", titreRapport: "L'ethos de la marque",
      description: "Compétence, confiance et proximité : les trois formes d'ethos développées par METRO.",
      cardImage: {"src": "images/cartes/2-7_farine.jpg", "url": "https://images.unsplash.com/photo-1549590143-d5855148a9d5?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Farine, œufs et fouet", "credit": "Photo : Mae Mu / Unsplash", "page": "https://unsplash.com/photos/person-pouring-flour-on-table-beside-eggs-and-whisk-rgRbqFweGF0", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-7_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "L'ethos correspond à l'image que l'énonciateur construit de lui-même à travers son discours.",
        "METRO développe principalement trois formes d'ethos.",
        { t: "mod", m: "cards", style: "ethos", items: [
          { tag: "01", titre: "L'ethos de compétence", x: ["La marque se présente comme une entreprise possédant une expertise technique et commerciale approfondie."] },
          { tag: "02", titre: "L'ethos de confiance", x: ["Elle cherche à rassurer les professionnels concernant la qualité, la disponibilité et la fiabilité de son offre."] },
          { tag: "03", titre: "L'ethos de proximité", x: ["Elle adopte la posture d'un partenaire qui comprend les difficultés de ses clients et souhaite les accompagner."] }
        ] },
        "Ce qui distingue l'ethos de METRO de celui d'une marque grand public est la place centrale de la compétence professionnelle.",
        "METRO doit convaincre ses clients qu'elle possède les connaissances et les ressources nécessaires pour les aider à réussir."
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "2.8", rayon: 2, titre: "Ethos, logos et pathos", titreRapport: "Le discours de marque : ethos, logos et pathos",
      description: "Crédibilité, arguments rationnels et émotion : les trois dimensions de la rhétorique appliquées à METRO.",
      cardImage: {"src": "images/cartes/2-8_cannelle-epices.jpg", "url": "https://images.unsplash.com/photo-1581600140682-d4e68c8cde32?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Cannelle, anis étoilé et épices", "credit": "Photo : Marion Botella / Unsplash", "page": "https://unsplash.com/photos/cinnamon-sticks-and-assorted-culinary-spices-uaHShoIDGeo", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-8_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "La communication de METRO peut également être analysée à travers les trois dimensions de la rhétorique.",
        { t: "mod", m: "tabs", style: "rhetorique", head: ["Dimension", "Application à METRO"], items: [
          { label: "Ethos", x: ["Crédibilité, expertise et légitimité professionnelle."] },
          { label: "Logos", x: ["Arguments rationnels : tarifs, volumes, qualité et services."] },
          { label: "Pathos", x: ["Passion du métier, fierté entrepreneuriale et réussite."] }
        ] },
        "METRO utilise principalement le logos et l'ethos, car sa clientèle doit prendre des décisions économiquement justifiées.",
        "Toutefois, le pathos intervient également dans sa communication à travers la valorisation des producteurs, des chefs et des entrepreneurs.",
        "Cette combinaison permet de créer une relation qui n'est pas uniquement rationnelle, mais également émotionnelle.",
        { t: "box", x: "Même dans un marché B2B, les décisions sont prises par des individus qui possèdent des valeurs, des ambitions et des préférences." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "2.9", rayon: 2, titre: "Slogan et signatures de marque", titreRapport: "Le slogan et les signatures de marque",
      description: "« Engagé pour les entrepreneurs » et « Engagé pour l'Avenir » : la notion d'engagement au cœur du discours.",
      cardImage: {"src": "images/cartes/2-9_bocaux.jpg", "url": "https://images.unsplash.com/photo-1640348784724-93f7b14d8047?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Étagère de bocaux", "credit": "Photo : Ray Shrewsberry / Unsplash", "page": "https://unsplash.com/photos/a-wooden-shelf-filled-with-lots-of-jars-of-food-bhni1zsPiio", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-9_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "Le slogan permet de résumer une promesse ou un positionnement à travers une formule facilement mémorisable.",
        "METRO utilise notamment dans sa communication institutionnelle les formulations :",
        { t: "mod", m: "signatures", items: ["« Engagé pour les entrepreneurs »", "« Engagé pour l'Avenir »"] },
        "La notion d'engagement est particulièrement intéressante.",
        "Elle permet de dépasser la simple logique transactionnelle et de construire un discours autour de la responsabilité, de la proximité et du partenariat.",
        "Le mot engagement implique également une forme de continuité. Il ne s'agit pas uniquement de proposer une offre à un instant donné, mais de construire une relation durable.",
        "L'usage du terme entrepreneur valorise directement le client en reconnaissant son indépendance et son ambition.",
        { t: "note", x: "Ces formulations constituent des signatures et des axes de communication réels de METRO, sans nécessairement représenter un slogan institutionnel unique et permanent." }
      ],
      sources: ["METRO – Engagé pour l'Avenir (discours et engagements)"]
    },
    {
      ref: "2.10", rayon: 2, titre: "Univers visuel et lieux d'expression", titreRapport: "L'univers visuel et les lieux d'expression de la marque",
      description: "Halles, emballages, catalogues, véhicules, site Internet et événements : six points de contact.",
      cardImage: {"src": "images/cartes/2-10_entrepot.jpg", "url": "https://images.unsplash.com/photo-1785332976732-df01aa7b2fc2?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Entrepôt de produits emballés", "credit": "Photo : ADAIR DOS SANTOS / Unsplash", "page": "https://unsplash.com/photos/a-large-warehouse-interior-filled-with-shelves-of-packaged-goods-NDPnodOfTOI", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-10_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        { t: "mod", m: "lieux", items: [
          { n: "01", titre: "Les halles", x: "Visibilité et reconnaissance.", icone: "store" },
          { n: "02", titre: "Les emballages", x: "Qualité et usage professionnel.", icone: "box" },
          { n: "03", titre: "Les catalogues", x: "Prix, assortiment et informations.", icone: "book" },
          { n: "04", titre: "Les véhicules", x: "Disponibilité et logistique.", icone: "truck" },
          { n: "05", titre: "Le site Internet", x: "Accessibilité et digitalisation.", icone: "globe" },
          { n: "06", titre: "Les événements", x: "Expertise et légitimité.", icone: "star" }
        ] },
        "L'ensemble de ces lieux constitue des points de contact entre METRO et ses clients.",
        "La cohérence de l'identité visuelle à travers ces différents supports permet de renforcer la reconnaissance et la mémorisation de la marque.",
        "Pour une entreprise, cette cohérence est essentielle, car chaque interaction contribue à construire son image.",
        { t: "box", x: "Une marque ne se résume donc pas à sa publicité. Son environnement physique, ses collaborateurs, ses produits et ses services participent également à sa communication." }
      ],
      sources: ["Carnet de bord METRO"]
    },
    {
      ref: "2.11", rayon: 2, titre: "Résultats et choix stratégiques", titreRapport: "Les résultats et les choix stratégiques",
      description: "Livraison professionnelle et ventes en ligne : deux indicateurs de l'évolution vers un modèle multicanal.",
      cardImage: {"src": "images/cartes/2-11_fruits-secs.jpg", "url": "https://images.unsplash.com/photo-1784741924166-af7f9f220afc?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Fruits secs, thés et épices", "credit": "Photo : Lothar Boris Piltz / Unsplash", "page": "https://unsplash.com/photos/a-vibrant-display-of-various-dried-fruits-teas-and-spices-yU_L8HwlBeY", "licence": "Licence Unsplash"},
      detailImage: "images/partie-2/2-11_couverture.jpg", credit: CREDIT_AUTEUR,
      contenu: [
        { t: "note", x: "Dans le PDF du rapport, cette section figure entre les sections 2.3 et 2.4. Elle est classée ici en 2.11, selon la numérotation du rapport." },
        "Dans mon carnet de bord initial, j'avais relevé deux indicateurs illustrant l'évolution de METRO vers un modèle multicanal.",
        { t: "stats", style: "kpi", items: [
          { v: "+14 %", l: "Livraison professionnelle", d: "Progression du chiffre d'affaires en 2024/25" },
          { v: "+19 %", l: "Ventes en ligne", d: "Progression du chiffre d'affaires en 2024/25" }
        ], note: "Chiffres repris du carnet de bord précédent, à contrôler dans le rapport annuel du groupe avant impression." },
        "Ces indicateurs illustrent l'intérêt stratégique du développement de nouveaux canaux.",
        { t: "box", x: "L'évolution de la marque ne relève donc pas uniquement d'une transformation de son discours. Elle accompagne une transformation de son modèle économique." },
        { t: "img", src: "images/partie-2/2-11_couverture.jpg", cap: "Une preuve concrète de l'évolution de METRO (infographie)", credit: CREDIT_AUTEUR }
      ],
      sources: ["Carnet de bord METRO (chiffres à contrôler dans le rapport annuel du groupe)"]
    },

    /* ======================= RAYON 3 ======================= */
    {
      ref: "3.1", rayon: 3, titre: "Univers culturel de METRO", titreRapport: "L'univers culturel de METRO",
      description: "La gastronomie comme patrimoine culturel : passion, excellence, transmission et commerce indépendant.",
      cardImage: {"src": "images/cartes/3-1_boucherie.jpg", "url": "https://images.unsplash.com/photo-1584048603508-4b31894439a9?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Viandes en vitrine", "credit": "Photo : Josie Keam / Unsplash", "page": "https://unsplash.com/photos/raw-meat-on-display-counter-IwVzbH0N0Ds", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-1_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "METRO évolue dans un environnement où l'alimentation représente bien plus qu'un simple besoin physiologique.",
        "La gastronomie constitue un patrimoine culturel, un savoir-faire, une source de créativité et un secteur économique important.",
        "En associant son identité à cet univers, METRO bénéficie de valeurs qui dépassent son activité commerciale.",
        { t: "mod", m: "valeurs", intro: "La marque peut ainsi être associée à", items: ["la passion", "l'excellence", "la transmission", "l'authenticité", "la défense du commerce indépendant"] },
        "La marque peut ainsi être associée à la passion, à l'excellence, à la transmission, à l'authenticité et à la défense du commerce indépendant.",
        { t: "box", x: "Cette stratégie permet également de créer une forme d'appartenance. Les clients de METRO peuvent se reconnaître dans une communauté de professionnels partageant des problématiques et des ambitions similaires." }
      ],
      sources: ["METRO – Bocuse d'Or (analyse médiatico-culturelle)", "Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "3.2", rayon: 3, titre: "Brand Content et Branded Content", titreRapport: "Le Brand Content et le Branded Content",
      description: "Deux façons de produire du contenu au-delà de la publicité, et la frontière parfois floue entre elles.",
      cardImage: {"src": "images/cartes/3-2_poissons.jpg", "url": "https://images.unsplash.com/photo-1507991426709-5bbee2c6a189?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Poissons frais en caisse", "credit": "Photo : Duangphorn Wiriya / Unsplash", "page": "https://unsplash.com/photos/edible-fish-on-crate-lot-vJzsb8W2lhQ", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-2_couverture.svg", credit: CREDIT_SVG, miseEnAvant: true,
      contenu: [
        "Ces deux notions permettent d'étudier la façon dont les marques développent des contenus qui dépassent le cadre traditionnel de la publicité.",
        { t: "mod", m: "compare", a: "Brand Content", b: "Branded Content", labels: ["Définition", "Univers", "Exemple", "Objectif"], rows: [
          ["Contenu développé à l'initiative de la marque.", "Contenu dans lequel la marque est associée ou intégrée."],
          ["Construction d'un univers éditorial propre.", "Association avec un univers éditorial, culturel ou médiatique."],
          ["Exemple : guide professionnel METRO.", "Exemple : partenariat autour d'un concours gastronomique."],
          ["Objectif : développer l'expertise et la relation.", "Objectif : renforcer la visibilité et les associations de marque."]
        ] },
        { t: "note", x: "Cette distinction est utilisée ici comme grille d'analyse. Dans la pratique, certains contenus peuvent se trouver à la frontière entre ces catégories." },
        { t: "h", x: "Le Brand Content de METRO" },
        "METRO peut créer des contenus destinés à informer, conseiller et accompagner ses clients.",
        "Ces contenus répondent directement aux problématiques des professionnels, par exemple la gestion des coûts, la création d'une carte, la saisonnalité des produits ou l'évolution des tendances alimentaires.",
        "L'objectif est de devenir une source d'information reconnue.",
        { t: "box", x: "Cette stratégie présente un intérêt entrepreneurial important : une entreprise capable de fournir gratuitement une information utile peut attirer des prospects, renforcer sa crédibilité et favoriser leur conversion commerciale." },
        { t: "h", x: "Le Branded Content de METRO" },
        "À travers ses partenariats, METRO associe son identité à des contenus et des événements possédant leur propre valeur culturelle ou médiatique.",
        "Cette stratégie lui permet de bénéficier de la notoriété, de la crédibilité et des valeurs de ces univers.",
        { t: "box", x: "Elle permet également d'atteindre une audience qui ne serait pas nécessairement réceptive à une publicité commerciale traditionnelle." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "3.3", rayon: 3, titre: "Association du contenu de marque", titreRapport: "L'association du contenu de marque",
      description: "Le Bocuse d'Or : partenaire depuis 2005, sponsor principal depuis 2013.",
      cardImage: {"src": "images/cartes/3-3_dressage.jpg", "url": "https://images.unsplash.com/photo-1775513153018-0c7ac7899751?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Chef dressant une assiette gastronomique", "credit": "Photo : Alfonso Betancourt / Unsplash", "page": "https://unsplash.com/photos/chef-carefully-plating-a-gourmet-dish-with-tweezers-q4nWGwVM2Vk", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-3_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        { t: "mod", m: "methodes", actif: "3.3" },
        "L'association consiste à rapprocher l'identité d'une marque d'un contenu, d'une personnalité ou d'un événement culturel.",
        { t: "h", x: "Exemple : le Bocuse d'Or" },
        { t: "jalons", items: [ { date: "2005", x: "Partenaire du Bocuse d'Or" }, { date: "2013", x: "Sponsor principal" } ] },
        "METRO est partenaire du Bocuse d'Or depuis 2005 et sponsor principal depuis 2013.",
        "Ce partenariat constitue un exemple particulièrement pertinent de stratégie d'association.",
        "Le Bocuse d'Or représente l'excellence culinaire, la créativité, la précision technique et la reconnaissance internationale.",
        "En s'associant à cet événement, METRO cherche à bénéficier de ces valeurs et à renforcer sa légitimité dans l'univers gastronomique.",
        "Ce type de partenariat permet à METRO de dépasser son image de grossiste en se positionnant dans un univers gastronomique valorisant.",
        { t: "box", x: "Pour une entreprise, le choix d'un partenaire ne doit donc pas uniquement être déterminé par sa visibilité, mais également par la cohérence entre ses valeurs et celles de la marque." }
      ],
      sources: ["METRO – Bocuse d'Or"]
    },
    {
      ref: "3.4", rayon: 3, titre: "Intégration du contenu de marque", titreRapport: "L'intégration du contenu de marque",
      description: "Quand le produit devient un élément utile au contenu, comme les ingrédients fournis lors des épreuves du Bocuse d'Or.",
      cardImage: {"src": "images/cartes/3-4_sauce-viande.jpg", "url": "https://images.unsplash.com/photo-1663530761401-15eefb544889?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Chef nappant une pièce de viande", "credit": "Photo : Urban Gyllström / Unsplash", "page": "https://unsplash.com/photos/chef-pouring-sauce-over-plated-steak-MaWMfm-HCqQ", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-4_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        { t: "mod", m: "methodes", actif: "3.4" },
        "L'intégration consiste à inscrire la marque ou ses produits directement dans un contenu.",
        "Contrairement à une simple apparition publicitaire, la marque devient un élément utile au déroulement du contenu.",
        "Par exemple, lorsqu'un chef réalise une recette avec des produits fournis par METRO, les marchandises deviennent des éléments constitutifs du contenu culinaire.",
        { t: "box", x: "Le produit n'interrompt pas l'expérience du spectateur. Il participe directement à sa réalisation." },
        "Dans le cadre du Bocuse d'Or, METRO indique notamment fournir des ingrédients utilisés lors des épreuves. Cela illustre une intégration qui dépasse la simple présence du logo.",
        "Cette approche permet de démontrer l'utilité et la qualité d'un produit dans un contexte réel.",
        "Pour METRO, elle présente un avantage supplémentaire : les professionnels peuvent imaginer comment intégrer les produits dans leur propre activité."
      ],
      sources: ["METRO – Bocuse d'Or"]
    },
    {
      ref: "3.5", rayon: 3, titre: "Édition du contenu de marque", titreRapport: "L'édition du contenu de marque",
      description: "Catalogues, guides, articles, recettes et contenus pédagogiques : METRO comme média de référence.",
      cardImage: {"src": "images/cartes/3-5_assiette.jpg", "url": "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Assiette gastronomique", "credit": "Photo : Jay Wennington / Unsplash", "page": "https://unsplash.com/photos/dish-on-white-ceramic-plate-N_Y88TWmGwA", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-5_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        { t: "mod", m: "methodes", actif: "3.5" },
        "L'édition désigne ici la capacité de la marque à construire et à diffuser sa propre ligne éditoriale.",
        "METRO dispose de plusieurs supports lui permettant de développer cette stratégie : catalogues, guides, articles, recettes et contenus pédagogiques.",
        "L'entreprise peut ainsi choisir les sujets abordés, les informations transmises, le ton employé et les formats utilisés.",
        "En développant ces supports, METRO cherche à devenir un média de référence auprès de sa clientèle professionnelle.",
        "D'un point de vue économique, cette stratégie permet de multiplier les occasions de contact avec les clients, y compris lorsqu'ils ne sont pas directement dans une démarche d'achat.",
        { t: "box", x: "Elle contribue donc à construire une relation plus régulière." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "3.6", rayon: 3, titre: "Commande de contenu de marque", titreRapport: "La commande de contenu de marque",
      description: "Faire réaliser un contenu par un chef, un vidéaste, une agence ou un journaliste, sans perdre la cohérence éditoriale.",
      cardImage: {"src": "images/cartes/3-6_fromages.jpg", "url": "https://images.unsplash.com/photo-1770833255726-5db635f26abd?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Parts de fromage alignées", "credit": "Photo : blackieshoot / Unsplash", "page": "https://unsplash.com/photos/wedge-shaped-pieces-of-cheese-arranged-in-rows-Xtdnxu4MRyY", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-6_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        { t: "mod", m: "methodes", actif: "3.6" },
        "La commande consiste pour une marque à faire réaliser un contenu par un acteur externe.",
        "Cela peut concerner un chef cuisinier, un vidéaste, une agence de communication, un journaliste spécialisé ou un créateur de contenu.",
        "Dans le cas de METRO, cette stratégie peut prendre la forme d'une recette réalisée par un chef partenaire, d'un reportage sur un producteur ou d'une vidéo consacrée aux difficultés rencontrées par les restaurateurs.",
        "La commande de contenu permet d'accéder à une expertise et à une créativité que l'entreprise ne possède pas nécessairement en interne.",
        "Elle peut également renforcer la crédibilité du message lorsque le contenu est incarné par un professionnel reconnu.",
        { t: "box", x: "Cependant, il est important de conserver une cohérence éditoriale. Un contenu bénéficiant d'une forte audience, mais éloigné de l'ADN de METRO, pourrait affaiblir son positionnement." },
        { t: "note", x: "Les formats présentés ici constituent des applications possibles de la méthode ; ils ne supposent pas que tous les contenus concernés ont effectivement été commandés à des prestataires externes." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "3.7", rayon: 3, titre: "Canaux de marque", titreRapport: "Les canaux de marque",
      description: "Catalogues, site Internet, réseaux sociaux, salons, halles et collaborateurs : les points de contact de METRO.",
      cardImage: {"src": "images/cartes/3-7_fruits-de-mer.jpg", "url": "https://images.unsplash.com/photo-1775476794742-00e59e943219?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Produits de la mer sur glace", "credit": "Photo : Jacques Dillies / Unsplash", "page": "https://unsplash.com/photos/fresh-seafood-displayed-on-ice-at-a-market-stall-iBRBBco41QE", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-7_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "METRO utilise plusieurs types de canaux pour communiquer avec sa clientèle et diffuser ses contenus.",
        { t: "mod", m: "canaux", centre: "Les professionnels", items: [
          { label: "Les catalogues commerciaux", icone: "book", x: ["Présentation de l'offre, des nouveautés, des promotions et des produits saisonniers. Ils facilitent la préparation des achats."] },
          { label: "Le site Internet", icone: "globe", x: ["Il associe une fonction commerciale à une fonction informative. Les professionnels peuvent rechercher des produits et accéder à des contenus utiles."] },
          { label: "Les réseaux sociaux", icone: "share", x: ["Ils permettent de valoriser les produits, de partager des recettes, de raconter des histoires et de développer une communauté professionnelle."] },
          { label: "Les salons et événements", icone: "star", x: ["Ils favorisent les rencontres professionnelles, les démonstrations et le développement du réseau."] },
          { label: "Les halles et les collaborateurs", icone: "store", x: ["Les points de vente constituent également des canaux de communication. Les collaborateurs incarnent les valeurs de la marque."] }
        ] },
        "Ces différents canaux sont complémentaires.",
        { t: "box", x: "L'objectif n'est pas nécessairement d'être présent partout, mais de sélectionner les supports permettant d'atteindre efficacement les professionnels en fonction de leurs habitudes." }
      ],
      sources: ["Carnet de bord METRO"]
    },
    {
      ref: "3.8", rayon: 3, titre: "Paid, Owned, Earned et Shared Media", titreRapport: "Les médias Paid, Owned, Earned et Shared",
      description: "Le modèle POES : médias payés, détenus, obtenus et partagés, entre contrôle du discours et crédibilité.",
      cardImage: {"src": "images/cartes/3-8_lait.jpg", "url": "https://images.unsplash.com/photo-1523473827533-2a64d0d36748?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Bouteilles de lait", "credit": "Photo : Mehrshad Rajabi / Unsplash", "page": "https://unsplash.com/photos/photo-of-milk-bottle-lot-P7MkoYvSnLI", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-8_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "Le modèle POES permet de mieux comprendre la répartition des canaux de communication d'une entreprise.",
        { t: "mod", m: "poes", items: [
          { lettre: "P", label: "Paid Media", x: "Publicités payantes, sponsoring, campagnes promotionnelles." },
          { lettre: "O", label: "Owned Media", x: "Site Internet, catalogues, newsletters et halles." },
          { lettre: "E", label: "Earned Media", x: "Articles de presse, recommandations et couverture médiatique obtenue." },
          { lettre: "S", label: "Shared Media", x: "Partages, commentaires, interactions et contenus communautaires." }
        ] },
        "METRO peut utiliser ces différentes catégories pour développer sa visibilité.",
        "Les médias détenus directement par l'entreprise présentent l'avantage de permettre un contrôle important du discours.",
        "Les médias obtenus grâce aux recommandations ou à la presse peuvent apporter une crédibilité supplémentaire, mais sont moins contrôlables.",
        { t: "box", x: "Une stratégie équilibrée consiste donc à ne pas dépendre exclusivement d'une seule catégorie de médias." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },
    {
      ref: "3.9", rayon: 3, titre: "Les entrepreneurs de demain", titreRapport: "Proposition de stratégie de contenu : « Les entrepreneurs de demain »",
      description: "Ma proposition de série documentaire : suivre des entrepreneurs, de la création du projet à l'ouverture.",
      cardImage: {"src": "images/cartes/3-9_saumon.jpg", "url": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Pavé de saumon", "credit": "Photo : Casey Lee / Unsplash", "page": "https://unsplash.com/photos/salmon-fillet-with-salsa-and-red-wine-awj7sRviVXo", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-9_couverture.svg", credit: CREDIT_SVG, miseEnAvant: true,
      contenu: [
        "À partir des notions abordées en cours, j'ai imaginé une stratégie de contenu que METRO pourrait développer pour renforcer sa proximité avec les entrepreneurs indépendants.",
        "Le concept serait de réaliser une série documentaire consacrée à des professionnels qui souhaitent créer ou développer leur établissement.",
        { t: "mod", m: "serie", titre: "Les entrepreneurs de demain", format: "Série documentaire",
          mention: "Proposition stratégique de l'auteur du rapport. Il ne s'agit pas d'une campagne réellement lancée par METRO.",
          etapes: ["La création de son projet", "La recherche de financements", "Le choix des fournisseurs", "La gestion des coûts", "L'ouverture de son établissement"],
          fiche: [
            ["Nom", "Les entrepreneurs de demain"], ["Format", "Série documentaire"], ["Durée", "5 à 10 minutes par épisode"],
            ["Canaux", "YouTube, Instagram, LinkedIn et site METRO"], ["Cible", "Restaurateurs et futurs entrepreneurs"],
            ["Objectif", "Renforcer la crédibilité et la proximité"], ["Appel à l'action", "Découvrir les solutions METRO pour créer son établissement"]
          ] },
        "Chaque entrepreneur serait suivi à travers plusieurs étapes : la création de son projet, la recherche de financements, le choix des fournisseurs, la gestion des coûts et l'ouverture de son établissement.",
        "METRO interviendrait comme un partenaire capable d'apporter des conseils, des produits et des solutions.",
        "L'intérêt de ce format serait également de combiner les caractéristiques de la série et du feuilleton.",
        "Chaque épisode aborderait une problématique indépendante, tandis que l'évolution de l'entrepreneur créerait une continuité narrative et donnerait envie de découvrir la suite.",
        { t: "table", caption: "Fiche de la proposition", head: ["Élément", "Proposition"], rows: [
          ["Nom", "Les entrepreneurs de demain"], ["Format", "Série documentaire"], ["Durée", "5 à 10 minutes par épisode"],
          ["Canaux", "YouTube, Instagram, LinkedIn et site METRO"], ["Cible", "Restaurateurs et futurs entrepreneurs"],
          ["Objectif", "Renforcer la crédibilité et la proximité"], ["Appel à l'action", "Découvrir les solutions METRO pour créer son établissement"]
        ] },
        "Cette stratégie permettrait de combiner le storytelling, le Brand Content et l'intégration du contenu de marque.",
        { t: "box", x: "Elle serait également cohérente avec le mythe fondateur de METRO, puisque l'entrepreneur resterait le héros de l'histoire." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC (proposition personnelle)"]
    },
    {
      ref: "3.10", rayon: 3, titre: "Mesure de la performance", titreRapport: "La mesure de la performance des contenus",
      description: "Notoriété, croissance, engagement, conversion, fidélisation, satisfaction et rentabilité : les indicateurs à suivre.",
      cardImage: {"src": "images/cartes/3-10_charcuterie.jpg", "url": "https://images.unsplash.com/photo-1688895061981-4f7b10d4e4da?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Saucissons suspendus", "credit": "Photo : Danielle Suijkerbuijk / Unsplash", "page": "https://unsplash.com/photos/a-bunch-of-sausage-hanging-from-hooks-in-a-kitchen-NWo2mDYnfjY", "licence": "Licence Unsplash"},
      detailImage: "images/partie-3/3-10_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        "Une stratégie de communication doit être mesurable afin de déterminer si elle contribue réellement aux objectifs de l'entreprise.",
        { t: "mod", m: "dashboard", head: ["Catégorie", "Indicateurs"], rows: [
          ["Notoriété", "Impressions, portée et recherches de marque.", "eye"],
          ["Croissance", "Nouveaux abonnés et nouveaux prospects.", "chart"],
          ["Engagement", "Commentaires, partages et temps de visionnage.", "share"],
          ["Conversion", "Inscriptions, demandes de contact et commandes.", "cart"],
          ["Fidélisation", "Fréquence d'achat et rétention des clients.", "heart"],
          ["Satisfaction", "Avis, enquêtes et retours des professionnels.", "star"],
          ["Rentabilité", "Coût d'acquisition et retour sur investissement.", "coin"]
        ] },
        "En tant qu'entrepreneur, je considère qu'une stratégie de contenu ne doit pas uniquement être évaluée à travers son nombre de vues ou de mentions « J'aime ».",
        "Il est nécessaire de comprendre si les investissements réalisés permettent réellement d'améliorer la notoriété, la fidélisation ou la performance commerciale.",
        { t: "quote", x: "Un contenu destiné à un nombre limité de restaurateurs qualifiés peut être économiquement plus intéressant qu'un contenu viral auprès d'un public qui ne correspond pas à la clientèle cible." }
      ],
      sources: ["Cours de Brand & Corporate Strategy, INSEEC"]
    },

    /* ======================= RAYON 4 ======================= */
    {
      ref: "4.1", rayon: 4, titre: "Analyse SWOT", titreRapport: "Analyse SWOT de la marque METRO",
      description: "Forces, faiblesses, opportunités et menaces : une analyse personnelle de la marque METRO.",
      cardImage: {"src": "images/cartes/4-1_casseroles.jpg", "url": "https://images.unsplash.com/photo-1588416820614-f8d6ac6cea56?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Casseroles en inox sur le feu", "credit": "Photo : Francisco Suarez / Unsplash", "page": "https://unsplash.com/photos/stainless-steel-cooking-pots-on-stove-0EkWTSFXwCc", "licence": "Licence Unsplash"},
      detailImage: "images/partie-4/4-1_couverture.svg", credit: CREDIT_SVG, miseEnAvant: true,
      contenu: [
        { t: "mod", m: "swot",
          forces: ["Forte reconnaissance.", "Expertise B2B.", "Réseau de distribution.", "Marques propres.", "Diversité des services.", "Légitimité gastronomique."],
          faiblesses: ["Image parfois traditionnelle.", "Coûts logistiques importants.", "Complexité de l'offre.", "Dépendance au secteur de la restauration."],
          opportunites: ["Digitalisation.", "E-commerce B2B.", "Produits responsables.", "Accompagnement entrepreneurial.", "Nouveaux services."],
          menaces: ["Concurrence tarifaire.", "Inflation.", "Difficultés des restaurateurs.", "Évolution des habitudes d'achat.", "Nouveaux acteurs numériques."] },
        "Cette analyse personnelle permet de constater que METRO dispose d'une identité historique forte, mais doit continuer à évoluer afin de conserver sa compétitivité.",
        { t: "box", x: "Son principal défi consiste à transformer sa puissance de distribution en un avantage concurrentiel durable." }
      ],
      sources: ["Analyse personnelle de l'auteur"]
    },
    {
      ref: "4.2", rayon: 4, titre: "Recommandations stratégiques", titreRapport: "Mes recommandations stratégiques",
      description: "Accompagner les créateurs, développer la communauté, renforcer le numérique et humaniser la marque.",
      cardImage: {"src": "images/cartes/4-2_couteaux.jpg", "url": "https://images.unsplash.com/photo-1780761423578-378dea8c11af?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Couteaux de cuisine sur un support", "credit": "Photo : EMANUELE Ricciardi / Unsplash", "page": "https://unsplash.com/photos/a-row-of-sharp-kitchen-knives-displayed-on-a-rack-4RUMAHI5MJI", "licence": "Licence Unsplash"},
      detailImage: "images/partie-4/4-2_couverture.svg", credit: CREDIT_SVG,
      contenu: [
        { t: "mod", m: "cards", style: "reco", items: [
          { tag: "01", titre: "Renforcer l'accompagnement des créateurs d'entreprise", x: ["METRO pourrait développer davantage son accompagnement des futurs restaurateurs en proposant des ressources consacrées à la création d'entreprise, au business plan, à la gestion des stocks et à la rentabilité.", "Cette stratégie permettrait de construire une relation commerciale avant même l'ouverture des établissements."] },
          { tag: "02", titre: "Développer la communauté professionnelle", x: ["L'entreprise pourrait renforcer les échanges entre restaurateurs à travers des événements, des rencontres professionnelles et des contenus collaboratifs.", "METRO deviendrait alors non seulement un fournisseur, mais également un facilitateur de relations professionnelles."] },
          { tag: "03", titre: "Renforcer la proposition de valeur numérique", x: ["Le développement de services numériques représente une opportunité de différenciation importante.", "L'objectif serait de proposer un environnement dans lequel le professionnel peut centraliser ses achats, suivre ses dépenses et accéder à des informations lui permettant d'optimiser son activité."] },
          { tag: "04", titre: "Humaniser davantage la marque", x: ["La valorisation des parcours entrepreneuriaux permettrait de renforcer la dimension émotionnelle de METRO.", "L'entreprise pourrait davantage raconter les réussites, les difficultés et les expériences des professionnels indépendants.", "Ces histoires contribueraient à développer une relation fondée sur des valeurs partagées plutôt que sur le prix uniquement."] }
        ] }
      ],
      sources: ["Analyse personnelle de l'auteur"]
    },
    {
      ref: "4.3", rayon: 4, titre: "Enseignements entrepreneuriaux et application à Alderia Distribution", titreRapport: "Ce que je retiens en tant que futur entrepreneur",
      description: "Sept enseignements de METRO appliqués à mon projet : importer et distribuer les boissons Cedevita en France.",
      cardImage: {"src": "images/cartes/4-3_ustensiles.jpg", "url": "https://images.unsplash.com/photo-1749478072094-d21cb929490c?w=800&h=600&fit=crop&q=75&fm=jpg", "alt": "Ustensiles suspendus en cuisine professionnelle", "credit": "Photo : Jaz. Mine / Unsplash", "page": "https://unsplash.com/photos/kitchen-utensils-hang-in-a-professional-kitchen-moN8l2jGBhc", "licence": "Licence Unsplash"},
      detailImage: "images/partie-4/4-3_parcours-client-cedevita.jpg", credit: CREDIT_AUTEUR, miseEnAvant: true,
      contenu: [
        "L'étude de METRO m'a permis de comprendre que la stratégie de marque ne concerne pas uniquement le marketing ou la communication.",
        "Elle influence directement la manière dont une entreprise construit son modèle économique, développe son offre et crée une relation avec son marché.",
        { t: "mod", m: "alderia", projet: "Alderia Distribution", objet: "Importer et distribuer les boissons Cedevita sur le marché français" },
        "Dans le cadre de mon propre projet entrepreneurial, Alderia Distribution, dont l'objectif est d'importer et de distribuer les boissons Cedevita sur le marché français, plusieurs enseignements de METRO peuvent être particulièrement utiles.",
        { t: "mod", m: "transfert", head: ["Enseignement de METRO", "Application à mon projet"], rows: [
          ["Comprendre les professionnels", "Identifier les besoins des revendeurs et des restaurateurs."],
          ["Construire une relation durable", "Accompagner les distributeurs au-delà de la première vente."],
          ["Développer une identité forte", "Créer un univers reconnaissable autour de Cedevita."],
          ["Maîtriser les canaux", "Adapter la distribution aux différents profils de clients."],
          ["Raconter une histoire", "Valoriser les origines balkaniques et l'histoire du produit."],
          ["Créer de la valeur", "Proposer autre chose qu'une simple marchandise."],
          ["Anticiper les évolutions", "Adapter progressivement l'offre au marché français."]
        ] },
        { t: "img", src: "images/partie-4/4-3_parcours-client-cedevita.jpg", cap: "Customer Journey Mapping – Cedevita (document de travail du projet de l'auteur)", credit: CREDIT_AUTEUR },
        "L'un des principaux enseignements que je retiens est qu'une entreprise de distribution ne doit pas uniquement chercher à acheter des produits pour les revendre avec une marge.",
        "Elle doit également comprendre le fonctionnement de ses clients, leurs problématiques et les raisons pour lesquelles ils choisiraient de travailler avec elle plutôt qu'avec un concurrent.",
        { t: "box", x: "Cette réflexion me paraît essentielle pour construire une entreprise capable de se développer sur le long terme." }
      ],
      sources: ["Réflexion personnelle de l'auteur – projet Alderia Distribution"]
    }
  ]
};
