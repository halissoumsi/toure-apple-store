/**
 * Touré Apple Store — Catalogue Produits
 * Fichier centralisé des produits (facile à mettre à jour)
 * Design sombre élégant - 2026
 */

const WHATSAPP_NUMBER = "22966982856"; // +229 66 98 28 56

const products = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max 256Go",
    brand: "Apple",
    category: "Smartphone",
    image: "assets/images/products/iphone-15-pro-max.jpg",
    description: "Le flagship ultime d'Apple. Puissance exceptionnelle, appareil photo professionnel et design en titane.",
    longDescription: "L'iPhone 15 Pro Max redéfinit ce qu'un smartphone peut faire. Avec sa puce A17 Pro, son système de caméra avancé et son écran Super Retina XDR de 6,7 pouces, c'est l'outil parfait pour les créateurs et les power users au Bénin.",
    specs: [
      "Écran Super Retina XDR 6,7 pouces",
      "Puce A17 Pro avec GPU 6 cœurs",
      "256 Go de stockage",
      "Système photo pro 48 MP",
      "Châssis en titane grade 5",
      "USB-C avec Thunderbolt"
    ],
    stock: 8,
    popular: true
  },
  {
    id: "iphone-17-pro",
    name: "iPhone 17 Pro 256Go",
    brand: "Apple",
    category: "Smartphone",
    image: "assets/images/products/iphone-17-pro.webp",
    description: "La nouvelle génération iPhone 17 Pro avec innovations majeures en IA et performance.",
    longDescription: "Découvrez l'iPhone 17 Pro, le plus récent flagship Apple. Performances de nouvelle génération, meilleures capacités photo et intégration Apple Intelligence.",
    specs: [
      "Écran Super Retina XDR 6,3 pouces",
      "Puce A19 Pro nouvelle génération",
      "256 Go de stockage",
      "Caméra principale 48 MP avancée",
      "Design titane premium",
      "Fonctionnalités Apple Intelligence"
    ],
    stock: 5,
    popular: true
  },
  {
    id: "galaxy-s24-ultra",
    name: "Galaxy S24 Ultra 256Go",
    brand: "Samsung",
    category: "Smartphone",
    image: "assets/images/products/galaxy-s24-ultra.jpg",
    description: "Le smartphone Android le plus complet avec S Pen intégré et zoom exceptionnel.",
    longDescription: "Le Galaxy S24 Ultra combine puissance, intelligence artificielle Galaxy AI et un écran lumineux exceptionnel. Idéal pour la productivité et la photographie mobile.",
    specs: [
      "Écran Dynamic AMOLED 2X 6,8\"",
      "Snapdragon 8 Gen 3 for Galaxy",
      "256 Go + 12 Go RAM",
      "Zoom optique 10x",
      "S Pen intégré",
      "Batterie 5000 mAh"
    ],
    stock: 15,
    popular: true
  },
  {
    id: "galaxy-z-fold6",
    name: "Galaxy Z Fold6 512Go",
    brand: "Samsung",
    category: "Smartphone",
    image: "assets/images/products/galaxy-z-fold6.jpg",
    description: "Le smartphone pliable premium qui se transforme en tablette.",
    longDescription: "Le Galaxy Z Fold6 offre une expérience unique : un smartphone compact qui s'ouvre en une véritable tablette. Parfait pour le multitâche et la productivité nomade.",
    specs: [
      "Écran principal 7,6\" Dynamic AMOLED",
      "Écran externe 6,2\"",
      "Snapdragon 8 Gen 3",
      "512 Go de stockage",
      "S Pen compatible",
      "Batterie 4400 mAh"
    ],
    stock: 6,
    popular: false
  },
  {
    id: "macbook-pro-14",
    name: "MacBook Pro 14\" M4 Pro 512Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "assets/images/products/macbook-pro-14.jpg",
    description: "Puissance professionnelle dans un châssis portable ultra-premium.",
    longDescription: "Le MacBook Pro 14 pouces avec puce M4 Pro offre des performances de niveau workstation pour les développeurs, créateurs et professionnels exigeants au Bénin.",
    specs: [
      "Écran Liquid Retina XDR 14,2\"",
      "Puce Apple M4 Pro",
      "512 Go SSD",
      "16 Go RAM unifiée",
      "Jusqu'à 22 heures d'autonomie",
      "Ports Thunderbolt 5 + HDMI"
    ],
    stock: 4,
    popular: true
  },
  {
    id: "macbook-air-m3",
    name: "MacBook Air 13\" M3 256Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "assets/images/products/macbook-air-m3.jpg",
    description: "L'ordinateur portable le plus fin et léger d'Apple, parfait pour tous les jours.",
    longDescription: "Le MacBook Air M3 combine légèreté, silence et performance impressionnante. Idéal pour les étudiants, entrepreneurs et usage quotidien au Bénin.",
    specs: [
      "Écran Liquid Retina 13,6\"",
      "Puce Apple M3",
      "256 Go SSD",
      "8 Go RAM unifiée",
      "Jusqu'à 18 heures d'autonomie",
      "Design ultra-fin en aluminium"
    ],
    stock: 9,
    popular: false
  },
  {
    id: "playstation-5",
    name: "PlayStation 5 Slim 1To",
    brand: "Sony",
    category: "Console",
    image: "assets/images/products/playstation-5.jpg",
    description: "La console de nouvelle génération avec SSD ultra-rapide et graphismes 4K.",
    longDescription: "La PlayStation 5 Slim offre une expérience de jeu next-gen avec temps de chargement quasi instantanés, ray tracing et une bibliothèque de jeux exceptionnelle.",
    specs: [
      "SSD 1 To ultra-rapide",
      "Graphismes 4K 120fps",
      "Ray Tracing avancé",
      "Manette DualSense incluse",
      "Compatible VR2",
      "Design compact Slim"
    ],
    stock: 7,
    popular: true
  },
  {
    id: "airpods-pro-2",
    name: "AirPods Pro 2",
    brand: "Apple",
    category: "Accessoire",
    image: "assets/images/products/airpods-pro-2.jpg",
    description: "Écouteurs sans fil premium avec réduction de bruit active et son spatial.",
    longDescription: "Les AirPods Pro 2 offrent une expérience audio immersive avec ANC de pointe, transparence adaptative et intégration parfaite avec l'écosystème Apple.",
    specs: [
      "Réduction de bruit active",
      "Transparence adaptative",
      "Audio spatial personnalisé",
      "Autonomie jusqu'à 30h avec boîtier",
      "Résistance à la transpiration et à l'eau",
      "Puce H2"
    ],
    stock: 22,
    popular: true
  },
  {
    id: "tecno-camon-40",
    name: "Tecno Camon 40 Pro 5G",
    brand: "Tecno",
    category: "Smartphone",
    image: "assets/images/products/tecno-camon-40.jpg",
    description: "Le nouveau smartphone Tecno avec appareil photo ultra-résolution et performances de pointe.",
    longDescription: "Le Tecno Camon 40 Pro repousse les limites de la photographie mobile avec son capteur photo principal IA ultra-résolution, son écran AMOLED fluide et une autonomie exceptionnelle adaptée au marché béninois.",
    specs: [
      "Écran AMOLED 6,78\" 120Hz",
      "MediaTek Dimensity nouvelle génération",
      "256 Go + 8 Go RAM",
      "Appareil photo principal IA 108 MP",
      "Batterie 5000 mAh avec charge rapide 70W",
      "Design ultra-fin élégant"
    ],
    stock: 15,
    popular: false
  },
  {
    id: "google-pixel-8-pro",
    name: "Google Pixel 8 Pro 128Go",
    brand: "Google",
    category: "Smartphone",
    image: "assets/images/products/google-pixel-8-pro.jpg",
    description: "Le smartphone Google avec la meilleure IA et photo computationnelle du marché.",
    longDescription: "Le Pixel 8 Pro offre une expérience Android pure avec les meilleures fonctionnalités d'intelligence artificielle de Google et un système photo exceptionnel grâce à la magie logicielle.",
    specs: [
      "Écran OLED 6,7\" 120Hz",
      "Google Tensor G3",
      "128 Go + 12 Go RAM",
      "Triple caméra 50 MP avec IA",
      "Meilleure photo computationnelle",
      "Mises à jour 7 ans"
    ],
    stock: 11,
    popular: true
  },
  {
    id: "infinix-note-40-pro",
    name: "Infinix Note 40 Pro 256Go",
    brand: "Infinix",
    category: "Smartphone",
    image: "assets/images/products/infinix-note-40-pro.jpg",
    description: "Excellent rapport qualité-prix avec chargement ultra-rapide et design premium.",
    longDescription: "L'Infinix Note 40 Pro est très populaire au Bénin pour son écran AMOLED fluide, sa batterie massive et son chargement filaire + sans fil ultra-rapide à petit prix.",
    specs: [
      "Écran AMOLED 6,78\" 120Hz",
      "MediaTek Helio G99 Ultimate",
      "256 Go + 8 Go RAM",
      "Caméra 108 MP",
      "Batterie 5000 mAh + charge 70W",
      "Design cuir végétal"
    ],
    stock: 23,
    popular: false
  },
  {
    id: "ipad-pro-m4",
    name: "iPad Pro 11\" M4 256Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "assets/images/products/ipad-pro-m4.jpg",
    description: "L'iPad Pro ultime. Performance de pointe M4 et écran Tandem OLED révolutionnaire.",
    longDescription: "L'iPad Pro M4 combine une finesse extrême avec la puissance incroyable de la puce Apple M4 de nouvelle génération et un affichage Ultra Retina XDR unique au monde. Idéal pour les professionnels et les créateurs au Bénin.",
    specs: [
      "Écran Ultra Retina XDR Tandem OLED 11\"",
      "Puce Apple M4 (CPU 9 cœurs / GPU 10 cœurs)",
      "256 Go de stockage SSD",
      "8 Go de RAM unifiée",
      "Design d'une finesse record : 5,3 mm",
      "Compatible Apple Pencil Pro & Magic Keyboard"
    ],
    stock: 6,
    popular: true
  },
  {
    id: "macbook-pro-16-m4-max",
    name: "MacBook Pro 16\" M4 Max 1To",
    brand: "Apple",
    category: "Ordinateur",
    image: "assets/images/products/macbook-pro-16-m4-max.jpg",
    description: "La station de travail portable la plus puissante d'Apple pour les professionnels exigeants.",
    longDescription: "Équipé de la puce M4 Max, le MacBook Pro 16 pouces repousse les limites de la puissance. Conçu pour le développement intensif, le montage 3D, le rendu vidéo et l'IA locale à Cotonou et partout au Bénin.",
    specs: [
      "Écran Liquid Retina XDR 16,2\"",
      "Puce Apple M4 Max avec CPU 14 cœurs",
      "1 To SSD ultra-rapide",
      "36 Go de RAM unifiée",
      "Jusqu'à 24 heures d'autonomie",
      "Ports Thunderbolt 5, HDMI, SDXC"
    ],
    stock: 3,
    popular: false
  },
  {
    id: "apple-watch-ultra-2",
    name: "Apple Watch Ultra 2 GPS + Cellular",
    brand: "Apple",
    category: "Accessoire",
    image: "assets/images/products/apple-watch-ultra-2.jpg",
    description: "La montre sportive de l'extrême d'Apple avec boîtier en titane et autonomie étendue.",
    longDescription: "L'Apple Watch Ultra 2 est conçue pour les athlètes et les amateurs d'aventure. Elle dispose d'un boîtier en titane robuste, d'un écran ultra-lumineux et d'une autonomie longue durée de 36 heures.",
    specs: [
      "Boîtier en titane aérospatial 49 mm",
      "Écran Retina toujours activé de 3000 nits",
      "GPS double fréquence haute précision",
      "Autonomie jusqu'à 36h (72h en économie)",
      "Résistance à l'eau jusqu'à 100 mètres",
      "Bracelet Ocean Orange résistant"
    ],
    stock: 10,
    popular: true
  },
  {
    id: "airpods-max",
    name: "AirPods Max (USB-C) Gris Sidéral",
    brand: "Apple",
    category: "Accessoire",
    image: "assets/images/products/airpods-max.jpg",
    description: "Casque supra-auriculaire premium associant un son haute fidélité à la magie des AirPods.",
    longDescription: "Les AirPods Max marient un design acoustique sur mesure avec la puissance des puces H1 d'Apple pour offrir une réduction active du bruit exceptionnelle et un son spatial immersif de qualité cinéma.",
    specs: [
      "Transducteur dynamique conçu par Apple",
      "Réduction active du bruit (ANC)",
      "Mode Transparence audio",
      "Audio spatial avec suivi de la tête",
      "Jusqu'à 20 heures d'autonomie",
      "Nouveau port de recharge USB-C"
    ],
    stock: 5,
    popular: false
  },
  {
    id: "playstation-portal",
    name: "PlayStation Portal Remote Player",
    brand: "Sony",
    category: "Accessoire",
    image: "assets/images/products/playstation-portal.jpg",
    description: "Le lecteur à distance officiel pour jouer à votre PS5 en Wi-Fi chez vous.",
    longDescription: "Le PlayStation Portal vous donne accès aux jeux de votre console PS5 via votre réseau Wi-Fi domestique. Profitez d'un écran LCD 8 pouces et du retour haptique de la DualSense intégrée.",
    specs: [
      "Écran LCD tactile 8 pouces 1080p 60fps",
      "Gâchettes adaptatives et retour haptique",
      "Connexion Wi-Fi directe à votre PS5",
      "Sortie audio mini-jack 3.5mm",
      "Design ergonomique DualSense"
    ],
    stock: 12,
    popular: true
  },
  {
    id: "nintendo-switch-oled",
    name: "Nintendo Switch Modèle OLED Blanche",
    brand: "Nintendo",
    category: "Console",
    image: "assets/images/products/nintendo-switch-oled.jpg",
    description: "La console de salon portable avec grand écran OLED aux couleurs intenses.",
    longDescription: "La Nintendo Switch (modèle OLED) dispose d'un écran de 7 pouces aux couleurs éclatantes et contrastes infinis. Parfaite pour jouer en mode portable ou sur votre téléviseur à Cotonou et partout au Bénin.",
    specs: [
      "Écran OLED 7 pouces tactile",
      "Large support ajustable",
      "Station d'accueil avec port LAN filaire",
      "64 Go de stockage interne",
      "Haut-parleurs intégrés avec audio amélioré",
      "Manettes Joy-Con blanches incluses"
    ],
    stock: 14,
    popular: false
  },
  {
    id: "google-pixel-9-pro-xl",
    name: "Google Pixel 9 Pro XL 256Go",
    brand: "Google",
    category: "Smartphone",
    image: "assets/images/products/google-pixel-9-pro-xl.jpg",
    description: "Le flagship Google ultime avec Gemini intégré et un triple capteur photo exceptionnel.",
    longDescription: "Découvrez le Google Pixel 9 Pro XL. Doté du processeur Google Tensor G4 et de 16 Go de RAM, il est conçu pour l'intelligence artificielle avancée (Gemini). Son appareil photo de pointe offre des clichés parfaits de jour comme de nuit au Bénin.",
    specs: [
      "Écran Super Actua OLED 6,8\" 120Hz",
      "Processeur Google Tensor G4 avec coprocesseur Titan M2",
      "256 Go de stockage + 16 Go de RAM",
      "Triple caméra arrière 50 MP + 48 MP + 48 MP",
      "Fonctionnalités avancées de Google AI (Gemini Live)",
      "Mises à jour logicielles et de sécurité pendant 7 ans"
    ],
    stock: 7,
    popular: true
  },
  {
    id: "ipad-air-m2",
    name: "iPad Air 11\" M2 128Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "assets/images/products/ipad-air-m2.jpg",
    description: "La polyvalence et la puissance de la puce M2 dans un design fin et léger.",
    longDescription: "L'iPad Air M2 offre des performances incroyables pour travailler, étudier et créer. Doté d'un superbe écran Liquid Retina et de la puce Apple M2, il gère facilement le multitâche exigeant.",
    specs: [
      "Écran Liquid Retina 11\" rétroéclairé par LED",
      "Puce Apple M2 avec CPU 8 cœurs et GPU 10 cœurs",
      "128 Go SSD de stockage",
      "8 Go de RAM unifiée",
      "Caméra frontale ultra grand-angle 12 MP en mode paysage",
      "Compatible avec l'Apple Pencil Pro et le Magic Keyboard"
    ],
    stock: 9,
    popular: false
  },
  {
    id: "apple-watch-series-10",
    name: "Apple Watch Series 10 GPS 46mm",
    brand: "Apple",
    category: "Accessoire",
    image: "assets/images/products/apple-watch-series-10.jpg",
    description: "Le boîtier le plus fin à ce jour avec le plus grand écran jamais vu sur Apple Watch.",
    longDescription: "L'Apple Watch Series 10 intègre des capacités avancées de suivi de santé et de fitness. Son écran OLED grand-angle est plus lumineux et plus facile à lire sous tous les angles, idéal pour le quotidien à Cotonou.",
    specs: [
      "Boîtier en aluminium Jet Black 46 mm",
      "Écran Retina OLED grand-angle toujours activé",
      "Notification d'apnée du sommeil et suivi de température",
      "Capteur électrique et optique de fréquence cardiaque",
      "Recharge ultra-rapide (80% en 30 minutes)",
      "Résistance à l'eau jusqu'à 50 mètres"
    ],
    stock: 15,
    popular: false
  }
];

// Fonction utilitaire pour obtenir un produit par ID
function getProductById(id) {
  return products.find(p => p.id === id);
}

// Fonction pour générer le lien WhatsApp (encodage corrigé — pas de double-encode)
function getWhatsAppLink(productName, extraMessage) {
  let text = "Bonjour Touré Apple Store,\n\n";
  text += "Je suis intéressé(e) par : " + productName + ".\n\n";
  text += "Pouvez-vous me communiquer le prix actuel, les disponibilités et les modalités de livraison à Cotonou ou ailleurs au Bénin ?\n\n";
  text += "Merci !";
  if (extraMessage) {
    text += "\n\n" + extraMessage;
  }
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

// Placeholder image pour fallback
const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' fill='%231e293b'%3E%3Crect width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-family='Inter,sans-serif' font-size='14'%3EImage indisponible%3C/text%3E%3C/svg%3E";

// Gestion fallback images
function handleImageError(img) {
  img.onerror = null; // Éviter boucle infinie
  img.src = PLACEHOLDER_IMAGE;
  img.alt = "Image indisponible";
}
window.handleImageError = handleImageError;

// Codes promo configurables
const PROMO_CODES = {
  "DMT66": { type: "percent", value: 10, label: "10% de réduction" },
  "MISAB": { type: "percent", value: 15, label: "15% de réduction" },
  "MOUSSA99": { type: "fixed", value: 5000, label: "-5 000 FCFA" }
};

// Avis par défaut configurables
const productReviews = {
  "iphone-15-pro-max": [
    { author: "Serge K.", rating: 5, date: "2026-05-12", comment: "Superbe appareil, l'état correspond parfaitement. Livraison en 1h !" },
    { author: "Amina L.", rating: 4, date: "2026-06-01", comment: "Très bon service client, réactif et professionnel." }
  ],
  "iphone-17-pro": [
    { author: "Femi O.", rating: 5, date: "2026-06-15", comment: "Le bijou de l'année. Service Touré Apple Store 5 étoiles !" }
  ],
  "playstation-5": [
    { author: "Charly B.", rating: 5, date: "2026-04-20", comment: "La console fonctionne parfaitement. Livraison rapide à Cotonou." }
  ]
};

window.PROMO_CODES = PROMO_CODES;
window.productReviews = productReviews;

// Exporter pour utilisation dans les autres fichiers
if (typeof module !== 'undefined') module.exports = { products, getProductById, getWhatsAppLink, WHATSAPP_NUMBER, PROMO_CODES, productReviews };