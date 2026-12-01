/* =====================================================================
   data.js — TOUT le contenu du site « METRO – Les ingrédients d'une marque forte »
   ---------------------------------------------------------------------
   C'est le seul fichier à modifier pour intégrer le texte du rapport.

   ► Les textes entre [crochets] sont des emplacements à remplacer.
   ► "contenu" d'une fiche = liste de blocs, dans l'ordre du rapport :
       "Un paragraphe (le HTML simple est accepté : <strong>, <em>, <br>)"
       { type: "titre",    texte: "1.1.1. Intertitre" }
       { type: "liste",    items: ["Point 1", "Point 2"] }
       { type: "tableau",  titre: "Tableau 1 – …", entetes: ["Col 1", "Col 2"], lignes: [["a", "b"], ["c", "d"]], source: "Source" }
       { type: "image",    src: "images/partie-1/schema.jpg", legende: "Figure 1 – …" }
       { type: "citation", texte: "…", auteur: "…" }
   ► Images : chemins RELATIFS (images/partie-X/…). Une image absente
     est remplacée par un cadre « Image à ajouter » indiquant le chemin.
   ► Temps de lecture : calculé automatiquement (200 mots/min) si
     "lecture" vaut null ; sinon indiquez un nombre de minutes.
   ===================================================================== */

const SITE_DATA = {
  meta: {
    nom: "METRO – Les ingrédients d'une marque forte",
    slogan: "Tous les ingrédients pour construire une marque forte.",
    edition: "Édition spéciale 2026",
    auteur: "Gaspard SEROUL",
    formation: "INSEEC BBA4 – Entrepreneuriat",
    cours: "Brand & Corporate Strategy",
    pdf: "documents/rapport-metro.pdf",
    heroImage: "images/accueil/hero.jpg",
    mention: "Projet pédagogique réalisé dans le cadre du cours Brand & Corporate Strategy (INSEEC). Ce site n'est ni affilié à METRO, ni approuvé par METRO. Les marques citées appartiennent à leurs propriétaires respectifs."
  },

  /* Bandeaux promotionnels (défilent en haut de page) */
  bandeaux: [
    "Édition spéciale 2026 : 33 références de stratégie de marque en rayon",
    "Tout le savoir à 0,00 € : seul le temps de lecture compte",
    "Nouveau : votre progression est sauvegardée automatiquement"
  ],

  introduction: {
    titre: "Introduction",
    contenu: [
      "[Coller ici le texte intégral de l'introduction du rapport. Un paragraphe par chaîne de caractères.]"
    ]
  },

  conclusion: {
    titre: "Conclusion générale",
    contenu: [
      "[Coller ici le texte intégral de la conclusion générale du rapport.]"
    ]
  },

  remerciement: "Merci pour votre visite chez METRO – Les ingrédients d'une marque forte. À bientôt dans nos rayons !",

  /* Les 4 rayons = les 4 parties du rapport */
  rayons: [
    { id: 1, nom: "Fruits et légumes", theme: "Les racines de la marque", partie: "Identité et ADN de METRO", description: "[Courte présentation du rayon 1]", image: "images/partie-1/rayon.jpg", icone: "leaf" },
    { id: 2, nom: "Épicerie", theme: "Les ingrédients de la communication", partie: "Analyse sémio-discursive", description: "[Courte présentation du rayon 2]", image: "images/partie-2/rayon.jpg", icone: "jar" },
    { id: 3, nom: "Produits frais et gastronomie", theme: "La culture de marque", partie: "Analyse médiatico-culturelle", description: "[Courte présentation du rayon 3]", image: "images/partie-3/rayon.jpg", icone: "chef" },
    { id: 4, nom: "Matériel professionnel", theme: "Les outils de l'entrepreneur", partie: "Recommandations et enseignements", description: "[Courte présentation du rayon 4]", image: "images/partie-4/rayon.jpg", icone: "tool" }
  ],

  /* Les 33 fiches produits (ordre du rapport) */
  fiches: [
    {
      ref: "1.1",
      rayon: 1,
      titre: "Carte d'identité de la marque",
      description: "[Courte description de la fiche 1.1 pour la carte produit]",
      image: "images/partie-1/1-1.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.1 – Carte d'identité de la marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.1]"
      ]
    },
    {
      ref: "1.2",
      rayon: 1,
      titre: "Histoire et frise chronologique",
      description: "[Courte description de la fiche 1.2 pour la carte produit]",
      image: "images/partie-1/1-2.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      module: { type: "frise" },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.2 – Histoire et frise chronologique. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.2]"
      ]
    },
    {
      ref: "1.3",
      rayon: 1,
      titre: "Histoire phare et mythe fondateur",
      description: "[Courte description de la fiche 1.3 pour la carte produit]",
      image: "images/partie-1/1-3.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.3 – Histoire phare et mythe fondateur. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.3]"
      ]
    },
    {
      ref: "1.4",
      rayon: 1,
      titre: "ADN de la marque",
      description: "[Courte description de la fiche 1.4 pour la carte produit]",
      image: "images/partie-1/1-4.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: true,
      module: { type: "adn" },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.4 – ADN de la marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.4]"
      ]
    },
    {
      ref: "1.5",
      rayon: 1,
      titre: "Plateforme de marque",
      description: "[Courte description de la fiche 1.5 pour la carte produit]",
      image: "images/partie-1/1-5.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.5 – Plateforme de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.5]"
      ]
    },
    {
      ref: "1.6",
      rayon: 1,
      titre: "Prisme d'identité de Kapferer",
      description: "[Courte description de la fiche 1.6 pour la carte produit]",
      image: "images/partie-1/1-6.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: true,
      module: { type: "kapferer" },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.6 – Prisme d'identité de Kapferer. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.6]"
      ]
    },
    {
      ref: "1.7",
      rayon: 1,
      titre: "Persona",
      description: "[Courte description de la fiche 1.7 pour la carte produit]",
      image: "images/partie-1/1-7.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.7 – Persona. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.7]"
      ]
    },
    {
      ref: "1.8",
      rayon: 1,
      titre: "Positionnement stratégique",
      description: "[Courte description de la fiche 1.8 pour la carte produit]",
      image: "images/partie-1/1-8.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      module: { type: "positionnement" },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.8 – Positionnement stratégique. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.8]"
      ]
    },
    {
      ref: "1.9",
      rayon: 1,
      titre: "Identité et image de marque",
      description: "[Courte description de la fiche 1.9 pour la carte produit]",
      image: "images/partie-1/1-9.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 1.9 – Identité et image de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 1.9]"
      ]
    },
    {
      ref: "2.1",
      rayon: 2,
      titre: "Les cinq leviers et dimensions des codes de marque",
      description: "[Courte description de la fiche 2.1 pour la carte produit]",
      image: "images/partie-2/2-1.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.1 – Les cinq leviers et dimensions des codes de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.1]"
      ]
    },
    {
      ref: "2.2",
      rayon: 2,
      titre: "Les trois âges des codes",
      description: "[Courte description de la fiche 2.2 pour la carte produit]",
      image: "images/partie-2/2-2.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.2 – Les trois âges des codes. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.2]"
      ]
    },
    {
      ref: "2.3",
      rayon: 2,
      titre: "Codes suivis, détournés et en rupture",
      description: "[Courte description de la fiche 2.3 pour la carte produit]",
      image: "images/partie-2/2-3.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.3 – Codes suivis, détournés et en rupture. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.3]"
      ]
    },
    {
      ref: "2.4",
      rayon: 2,
      titre: "Analyse sémiologique du logo",
      description: "[Courte description de la fiche 2.4 pour la carte produit]",
      image: "images/partie-2/2-4.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: true,
      module: { type: "logo" },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.4 – Analyse sémiologique du logo. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.4]"
      ]
    },
    {
      ref: "2.5",
      rayon: 2,
      titre: "Architecture de marque",
      description: "[Courte description de la fiche 2.5 pour la carte produit]",
      image: "images/partie-2/2-5.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.5 – Architecture de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.5]"
      ]
    },
    {
      ref: "2.6",
      rayon: 2,
      titre: "Énonciateur",
      description: "[Courte description de la fiche 2.6 pour la carte produit]",
      image: "images/partie-2/2-6.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.6 – Énonciateur. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.6]"
      ]
    },
    {
      ref: "2.7",
      rayon: 2,
      titre: "Ethos",
      description: "[Courte description de la fiche 2.7 pour la carte produit]",
      image: "images/partie-2/2-7.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.7 – Ethos. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.7]"
      ]
    },
    {
      ref: "2.8",
      rayon: 2,
      titre: "Ethos, logos et pathos",
      description: "[Courte description de la fiche 2.8 pour la carte produit]",
      image: "images/partie-2/2-8.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      module: { type: "comparateur", concepts: ["ethos", "logos", "pathos"] },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.8 – Ethos, logos et pathos. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.8]"
      ]
    },
    {
      ref: "2.9",
      rayon: 2,
      titre: "Slogan et signatures de marque",
      description: "[Courte description de la fiche 2.9 pour la carte produit]",
      image: "images/partie-2/2-9.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.9 – Slogan et signatures de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.9]"
      ]
    },
    {
      ref: "2.10",
      rayon: 2,
      titre: "Univers visuel et lieux d'expression",
      description: "[Courte description de la fiche 2.10 pour la carte produit]",
      image: "images/partie-2/2-10.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.10 – Univers visuel et lieux d'expression. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.10]"
      ]
    },
    {
      ref: "2.11",
      rayon: 2,
      titre: "Résultats et choix stratégiques",
      description: "[Courte description de la fiche 2.11 pour la carte produit]",
      image: "images/partie-2/2-11.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 2.11 – Résultats et choix stratégiques. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 2.11]"
      ]
    },
    {
      ref: "3.1",
      rayon: 3,
      titre: "Univers culturel de METRO",
      description: "[Courte description de la fiche 3.1 pour la carte produit]",
      image: "images/partie-3/3-1.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.1 – Univers culturel de METRO. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.1]"
      ]
    },
    {
      ref: "3.2",
      rayon: 3,
      titre: "Brand Content et Branded Content",
      description: "[Courte description de la fiche 3.2 pour la carte produit]",
      image: "images/partie-3/3-2.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: true,
      module: { type: "comparateur", concepts: ["brand-content", "branded-content"] },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.2 – Brand Content et Branded Content. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.2]"
      ]
    },
    {
      ref: "3.3",
      rayon: 3,
      titre: "Association du contenu de marque",
      description: "[Courte description de la fiche 3.3 pour la carte produit]",
      image: "images/partie-3/3-3.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.3 – Association du contenu de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.3]"
      ]
    },
    {
      ref: "3.4",
      rayon: 3,
      titre: "Intégration du contenu de marque",
      description: "[Courte description de la fiche 3.4 pour la carte produit]",
      image: "images/partie-3/3-4.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.4 – Intégration du contenu de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.4]"
      ]
    },
    {
      ref: "3.5",
      rayon: 3,
      titre: "Édition du contenu de marque",
      description: "[Courte description de la fiche 3.5 pour la carte produit]",
      image: "images/partie-3/3-5.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.5 – Édition du contenu de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.5]"
      ]
    },
    {
      ref: "3.6",
      rayon: 3,
      titre: "Commande de contenu de marque",
      description: "[Courte description de la fiche 3.6 pour la carte produit]",
      image: "images/partie-3/3-6.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.6 – Commande de contenu de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.6]"
      ]
    },
    {
      ref: "3.7",
      rayon: 3,
      titre: "Canaux de marque",
      description: "[Courte description de la fiche 3.7 pour la carte produit]",
      image: "images/partie-3/3-7.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.7 – Canaux de marque. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.7]"
      ]
    },
    {
      ref: "3.8",
      rayon: 3,
      titre: "Paid, Owned, Earned et Shared Media",
      description: "[Courte description de la fiche 3.8 pour la carte produit]",
      image: "images/partie-3/3-8.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      module: { type: "comparateur", concepts: ["paid", "owned", "earned", "shared"] },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.8 – Paid, Owned, Earned et Shared Media. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.8]"
      ]
    },
    {
      ref: "3.9",
      rayon: 3,
      titre: "Les entrepreneurs de demain",
      description: "[Courte description de la fiche 3.9 pour la carte produit]",
      image: "images/partie-3/3-9.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.9 – Les entrepreneurs de demain. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.9]"
      ]
    },
    {
      ref: "3.10",
      rayon: 3,
      titre: "Mesure de la performance",
      description: "[Courte description de la fiche 3.10 pour la carte produit]",
      image: "images/partie-3/3-10.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 3.10 – Mesure de la performance. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 3.10]"
      ]
    },
    {
      ref: "4.1",
      rayon: 4,
      titre: "Analyse SWOT",
      description: "[Courte description de la fiche 4.1 pour la carte produit]",
      image: "images/partie-4/4-1.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: true,
      module: { type: "swot" },
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 4.1 – Analyse SWOT. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 4.1]"
      ]
    },
    {
      ref: "4.2",
      rayon: 4,
      titre: "Recommandations stratégiques",
      description: "[Courte description de la fiche 4.2 pour la carte produit]",
      image: "images/partie-4/4-2.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: false,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 4.2 – Recommandations stratégiques. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 4.2]"
      ]
    },
    {
      ref: "4.3",
      rayon: 4,
      titre: "Enseignements entrepreneuriaux et application à Alderia Distribution",
      description: "[Courte description de la fiche 4.3 pour la carte produit]",
      image: "images/partie-4/4-3.jpg",
      lecture: null, // minutes ; null = calcul automatique à partir du texte
      miseEnAvant: true,
      contenu: [
        "[Coller ici le texte intégral de la sous-partie 4.3 – Enseignements entrepreneuriaux et application à Alderia Distribution. Un paragraphe par chaîne de caractères.]"
      ],
      sources: [
        "[Source citée dans la sous-partie 4.3]"
      ]
    }
  ],

  /* =================== MODULES INTERACTIFS =================== */

  /* 1.2 – Frise chronologique : cliquez sur une date pour changer le texte et l'image */
  frise: [
    { date: "[Date 1]", titre: "[Événement 1]", texte: "[Texte de l'événement 1, repris du rapport]", image: "images/partie-1/frise-1.jpg" },
    { date: "[Date 2]", titre: "[Événement 2]", texte: "[Texte de l'événement 2]", image: "images/partie-1/frise-2.jpg" },
    { date: "[Date 3]", titre: "[Événement 3]", texte: "[Texte de l'événement 3]", image: "images/partie-1/frise-3.jpg" },
    { date: "[Date 4]", titre: "[Événement 4]", texte: "[Texte de l'événement 4]", image: "images/partie-1/frise-4.jpg" },
    { date: "[Date 5]", titre: "[Événement 5]", texte: "[Texte de l'événement 5]", image: "images/partie-1/frise-5.jpg" }
  ],

  /* 1.4 – ADN de marque : six piliers */
  adn: [
    { nom: "[Pilier 1]", texte: "[Texte du pilier 1]" },
    { nom: "[Pilier 2]", texte: "[Texte du pilier 2]" },
    { nom: "[Pilier 3]", texte: "[Texte du pilier 3]" },
    { nom: "[Pilier 4]", texte: "[Texte du pilier 4]" },
    { nom: "[Pilier 5]", texte: "[Texte du pilier 5]" },
    { nom: "[Pilier 6]", texte: "[Texte du pilier 6]" }
  ],

  /* 1.6 – Prisme d'identité de Kapferer (6 facettes) */
  kapferer: [
    { id: "physique", nom: "Physique", cote: "emetteur", texte: "[Analyse de la facette Physique]" },
    { id: "personnalite", nom: "Personnalité", cote: "emetteur", texte: "[Analyse de la facette Personnalité]" },
    { id: "relation", nom: "Relation", cote: "externe", texte: "[Analyse de la facette Relation]" },
    { id: "culture", nom: "Culture", cote: "interne", texte: "[Analyse de la facette Culture]" },
    { id: "reflet", nom: "Reflet", cote: "recepteur", texte: "[Analyse de la facette Reflet]" },
    { id: "mentalisation", nom: "Mentalisation", cote: "recepteur", texte: "[Analyse de la facette Mentalisation]" }
  ],

  /* 1.8 – Carte de positionnement.
     x et y vont de -100 à 100. Les positions ci-dessous sont des EXEMPLES
     de mise en page : remplacez-les par celles de votre rapport. */
  positionnement: {
    axeX: { gauche: "[Axe horizontal : pôle gauche]", droite: "[Axe horizontal : pôle droit]" },
    axeY: { bas: "[Axe vertical : pôle bas]", haut: "[Axe vertical : pôle haut]" },
    points: [
      { nom: "METRO", x: 50, y: 50, principal: true, texte: "[Justification de la position de METRO]" },
      { nom: "[Concurrent 1]", x: -40, y: 30, texte: "[Justification]" },
      { nom: "[Concurrent 2]", x: 20, y: -45, texte: "[Justification]" },
      { nom: "[Concurrent 3]", x: -55, y: -35, texte: "[Justification]" }
    ]
  },

  /* 2.4 – Analyse du logo : zones cliquables (x, y, largeur, hauteur en % de l'image) */
  logo: {
    image: "images/partie-2/logo-metro.png",
    zones: [
      { nom: "[Zone 1, ex. couleur]", x: 0, y: 0, l: 100, h: 30, texte: "[Analyse de la zone 1]" },
      { nom: "[Zone 2, ex. typographie]", x: 10, y: 30, l: 80, h: 40, texte: "[Analyse de la zone 2]" },
      { nom: "[Zone 3, ex. forme]", x: 0, y: 70, l: 100, h: 30, texte: "[Analyse de la zone 3]" }
    ]
  },

  /* Comparateur de concepts stratégiques (2.8, 3.2, 3.8) */
  comparateur: {
    criteres: ["Définition", "Objectif", "Exemple chez METRO", "Source"],
    concepts: [
      { id: "ethos", nom: "Ethos", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "logos", nom: "Logos", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "pathos", nom: "Pathos", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "brand-content", nom: "Brand Content", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "branded-content", nom: "Branded Content", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "paid", nom: "Paid Media", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "owned", nom: "Owned Media", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "earned", nom: "Earned Media", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] },
      { id: "shared", nom: "Shared Media", valeurs: ["[Définition]", "[Objectif]", "[Exemple]", "[Source]"] }
    ]
  },

  /* 4.1 – SWOT interactive */
  swot: {
    forces: [{ titre: "[Force 1]", texte: "[Détail]" }, { titre: "[Force 2]", texte: "[Détail]" }],
    faiblesses: [{ titre: "[Faiblesse 1]", texte: "[Détail]" }, { titre: "[Faiblesse 2]", texte: "[Détail]" }],
    opportunites: [{ titre: "[Opportunité 1]", texte: "[Détail]" }, { titre: "[Opportunité 2]", texte: "[Détail]" }],
    menaces: [{ titre: "[Menace 1]", texte: "[Détail]" }, { titre: "[Menace 2]", texte: "[Détail]" }]
  },

  /* Bibliographie générale (page « Sources »). Les sources de chaque fiche
     sont aussi listées automatiquement sur cette page. */
  bibliographie: [
    "[Référence bibliographique 1, au format de votre rapport]",
    "[Référence bibliographique 2]"
  ]
};
