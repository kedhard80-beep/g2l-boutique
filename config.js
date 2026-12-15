// Réglages de la boutique : Laetitia peut modifier les valeurs entre guillemets.
window.G2L_CONFIG = {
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

  // Comptes réseaux sociaux (laisser vide si pas encore créés)
  tiktok: "https://www.tiktok.com/@g2lservices",
  instagram: "",
  facebook: "",

  // Avis clients RÉELS uniquement. Exemple :
  // { nom: "Awa", note: 5, texte: "Le bracelet est magnifique !" },
  avis: []
};
