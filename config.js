// Réglages de la boutique : Dame Gahuidi peut modifier les valeurs entre guillemets.
window.G2L_CONFIG = {
  // ATELIER BRACELET ET PERLES : false = en sourdine (onglet grisé, bijoux et photos de perles masqués).
  // Mettre true pour tout réactiver d'un coup (atelier, rayon perles, bijoux sur l'accueil, coffret avec bijou).
  atelierActif: false,

  // Atelier : false = le client voit seulement le prix total (pas le prix de chaque perle, breloque, fil…).
  atelierPrixDetail: false,

  // Nom affiché sur la boutique (signature, messages WhatsApp)
  vendeuse: "Dame Gahuidi",

  // Numéro WhatsApp qui reçoit les commandes, avec l'indicatif du pays, sans + ni espaces.
  // Exemple : "2250700000000". Laisser vide tant que le numéro n'est pas choisi.
  whatsapp: "2250749793212",

  // Lien CSV d'un Google Sheet publié (voir le guide LISEZMOI.md).
  // Laisser vide pour utiliser le fichier products.json.
  googleSheetCsv: "",

  // Frais de livraison en FCFA
  livraison: 1000,

  // Réduction du coffret sur mesure et du parrainage, en pourcentage
  remiseCoffret: 10,
  remiseParrainage: 10,

  // Carte fidélité : nombre de commandes pour obtenir le cadeau
  fidelite: 5,


  // TARIFS DE L'ATELIER « Conçois ton bracelet » (en FCFA) : prix d'EXEMPLE à remplacer.
  // Le prix d'un bracelet = montage + chaque perle + options. Il s'affiche en direct.
  atelier: {
    // prix du montage selon le modèle
    base: { simple: 1500, double: 2500, triple: 3500, enfant: 1200, cheville: 1500, rasdecou: 3000, collier: 4000,
            taille: 4000, couple: 3000, boucles: 2000, bague: 1500, sac: 2000 },
    perle: { facette: 80, mat: 70, pierre: 150, nacre: 100 }, // prix d'UNE perle de 8 mm
    taille: { 6: 0.8, 8: 1, 10: 1.3 },                       // 10 mm = 1,3 fois le prix d'une perle de 8 mm
    couleur: { "Doré": 40, "Argenté": 40 },                  // supplément par perle pour certaines couleurs
    lettre: 150,                                             // une perle-lettre ronde (prénom)
    lettreCube: 200,                                         // une perle-lettre en forme de dé (cube)
    intercalaire: 100,                                       // une rondelle strass
    // Les perles en photo de la galerie et les breloques ont leur prix dans atelier-catalogue.json
    fil: { elastique: 200, cire: 300, nylon: 300, cable: 500, memoire: 700 },  // prix du fil (x2 pour un double tour)
    fermoir: { aucun: 0, coulissant: 500, mousqueton: 600, aimante: 1000 },
    motif: { uni: 0, alterne: 0, bandes: 0, degrade: 300, centre: 200, aleatoire: 0 },
    // Mode « Ma séquence (avancé) » : supplément en % du prix des perles et du montage.
    // conception = toujours appliqué dans ce mode ; paliers = [au-delà de N perles, + X %] (seul le plus haut palier atteint compte)
    sequence: { conception: 10, paliers: [[30, 5], [50, 10], [80, 15]] },
    // Délai de conception et livraison : supplément en % du prix (exemples à confirmer)
    delai: {
      standard: { jours: "7 à 10 jours", pct: 0 },
      rapide:   { jours: "3 à 5 jours",  pct: 20 },
      express:  { jours: "24 à 48 h",    pct: 50 }
    },
    // Perles achetées par lot : dans atelier-catalogue.json, mettre "lot_prix" (prix du lot) et "lot_nb" (nombre de perles du lot).
    // Prix d'une perle = lot_prix ÷ lot_nb × coefLot (arrondi aux 5 FCFA). coefLot = votre marge (2 = prix d'achat × 2). Exemple à confirmer.
    coefLot: 2,
    arrondi: 100                                             // le total est arrondi à la centaine au-dessus
  },

  // Comptes réseaux sociaux (laisser vide si pas encore créés)
  tiktok: "https://www.tiktok.com/@g2lservices",
  instagram: "",
  facebook: "",

  // Avis clients RÉELS uniquement. Exemple :
  // { nom: "Awa", note: 5, texte: "Le bracelet est magnifique !" },
  avis: []
};

// (technique, ne pas modifier) Un lien de partage Google Drive collé dans la colonne photo
// est transformé en lien d'image affichable.
window.G2L_IMG = u => { u = String(u || '').trim(); const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/); return m ? 'https://lh3.googleusercontent.com/d/' + m[1] : u; };
