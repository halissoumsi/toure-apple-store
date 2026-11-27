export type ProductCategory =
  | "Smartphone"
  | "Ordinateur"
  | "Console"
  | "Accessoire";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  image: string;
  imageWidth: number;
  imageHeight: number;
  isLowResSource?: boolean;
  description: string;
  longDescription: string;
  specs: string[];
  featured: boolean;
  /**
   * Prix en FCFA uniquement lorsque confirmé par le propriétaire / l'API.
   * null => affiché "Sur demande" (aucun prix inventé).
   */
  priceFcfa: number | null;
}

export interface CategoryMeta {
  id: ProductCategory;
  label: string;
  shortTitle: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  isEditorial?: boolean;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "Smartphone",
    label: "Smartphones",
    shortTitle: "iPhone, Samsung, Pixel & Tecno",
    subtitle: "Sélection neuve et occasion vérifiée, prête pour le quotidien.",
    image: "/images/products/iphone-15-pro-max.webp",
    imageAlt: "iPhone 15 Pro Max en finition titane sur fond studio clair",
  },
  {
    id: "Ordinateur",
    label: "Ordinateurs & iPad",
    shortTitle: "MacBook Air, Pro & iPad",
    subtitle: "Postes mobiles pour créateurs, développeurs et étudiants.",
    image: "/images/products/macbook-pro-14.webp",
    imageAlt: "MacBook Pro 14 pouces gris sidéral en vue studio",
  },
  {
    id: "Console",
    label: "Consoles",
    shortTitle: "PlayStation & Nintendo Switch",
    subtitle: "Consoles de salon et portables pour jouer à la maison ou en déplacement.",
    image: "/images/products/playstation-5.webp",
    imageAlt: "Console PlayStation 5 et manette DualSense sur fond clair",
  },
  {
    id: "Accessoire",
    label: "Audio & Accessoires",
    shortTitle: "AirPods, Apple Watch & Portal",
    subtitle: "Écouteurs, casques, montres connectées et compagnons officiels.",
    image: "/images/editorial/accessories-editorial.webp",
    imageAlt: "Composition éditoriale d'accessoires audio et montre sur pierre travertin",
    isEditorial: true,
  },
];

/**
 * Catalogue centralisé — Source de vérité unique migrée depuis assets/js/products.js.
 * Les identifiants, noms, marques, catégories, descriptions et caractéristiques sont
 * conservés fidèlement. Les anciens compteurs de stock statiques non vérifiés ont été
 * retirés pour ne pas afficher de disponibilité inventée.
 */
export const CATALOG_PRODUCTS: Product[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max 256Go",
    brand: "Apple",
    category: "Smartphone",
    image: "/images/products/iphone-15-pro-max.webp",
    imageWidth: 784,
    imageHeight: 1168,
    description:
      "Le flagship ultime d'Apple. Puissance exceptionnelle, appareil photo professionnel et design en titane.",
    longDescription:
      "L'iPhone 15 Pro Max redéfinit ce qu'un smartphone peut faire. Avec sa puce A17 Pro, son système de caméra avancé et son écran Super Retina XDR de 6,7 pouces, c'est l'outil parfait pour les créateurs et les utilisateurs exigeants au Bénin.",
    specs: [
      "Écran Super Retina XDR 6,7 pouces",
      "Puce A17 Pro avec GPU 6 cœurs",
      "256 Go de stockage",
      "Système photo pro 48 MP",
      "Châssis en titane grade 5",
      "USB-C avec Thunderbolt",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "iphone-17-pro",
    name: "iPhone 17 Pro 256Go",
    brand: "Apple",
    category: "Smartphone",
    image: "/images/products/iphone-17-pro.webp",
    imageWidth: 1188,
    imageHeight: 1200,
    description:
      "La nouvelle génération iPhone 17 Pro avec innovations majeures en IA et performance.",
    longDescription:
      "Découvrez l'iPhone 17 Pro, le plus récent flagship Apple. Performances de nouvelle génération, capacités photo avancées et intégration Apple Intelligence.",
    specs: [
      "Écran Super Retina XDR 6,3 pouces",
      "Puce A19 Pro nouvelle génération",
      "256 Go de stockage",
      "Caméra principale 48 MP avancée",
      "Design titane premium",
      "Fonctionnalités Apple Intelligence",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "galaxy-s24-ultra",
    name: "Galaxy S24 Ultra 256Go",
    brand: "Samsung",
    category: "Smartphone",
    image: "/images/products/galaxy-s24-ultra.webp",
    imageWidth: 784,
    imageHeight: 1168,
    description:
      "Le smartphone Android le plus complet avec S Pen intégré et zoom exceptionnel.",
    longDescription:
      "Le Galaxy S24 Ultra combine puissance, intelligence artificielle Galaxy AI et un écran lumineux exceptionnel. Idéal pour la productivité et la photographie mobile.",
    specs: [
      "Écran Dynamic AMOLED 2X 6,8\"",
      "Snapdragon 8 Gen 3 for Galaxy",
      "256 Go + 12 Go RAM",
      "Zoom optique avancé",
      "S Pen intégré",
      "Batterie 5000 mAh",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "galaxy-z-fold6",
    name: "Galaxy Z Fold6 512Go",
    brand: "Samsung",
    category: "Smartphone",
    image: "/images/products/galaxy-z-fold6.webp",
    imageWidth: 784,
    imageHeight: 1168,
    description:
      "Le smartphone pliable premium qui se transforme en tablette.",
    longDescription:
      "Le Galaxy Z Fold6 offre une expérience unique : un smartphone compact qui s'ouvre en une véritable tablette. Parfait pour le multitâche et la productivité nomade.",
    specs: [
      "Écran principal 7,6\" Dynamic AMOLED",
      "Écran externe 6,2\"",
      "Snapdragon 8 Gen 3",
      "512 Go de stockage",
      "S Pen compatible",
      "Batterie 4400 mAh",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "macbook-pro-14",
    name: "MacBook Pro 14\" M4 Pro 512Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "/images/products/macbook-pro-14.webp",
    imageWidth: 1168,
    imageHeight: 784,
    description:
      "Puissance professionnelle dans un châssis portable ultra-premium.",
    longDescription:
      "Le MacBook Pro 14 pouces avec puce M4 Pro offre des performances de niveau station de travail pour les développeurs, créateurs et professionnels exigeants au Bénin.",
    specs: [
      "Écran Liquid Retina XDR 14,2\"",
      "Puce Apple M4 Pro",
      "512 Go SSD",
      "16 Go RAM unifiée",
      "Jusqu'à 22 heures d'autonomie",
      "Ports Thunderbolt 5 + HDMI",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "macbook-air-m3",
    name: "MacBook Air 13\" M3 256Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "/images/products/macbook-air-m3.webp",
    imageWidth: 1168,
    imageHeight: 784,
    description:
      "L'ordinateur portable le plus fin et léger d'Apple, parfait pour tous les jours.",
    longDescription:
      "Le MacBook Air M3 combine légèreté, silence et performance impressionnante. Idéal pour les étudiants, entrepreneurs et usage quotidien au Bénin.",
    specs: [
      "Écran Liquid Retina 13,6\"",
      "Puce Apple M3",
      "256 Go SSD",
      "8 Go RAM unifiée",
      "Jusqu'à 18 heures d'autonomie",
      "Design ultra-fin en aluminium",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "playstation-5",
    name: "PlayStation 5 Slim 1To",
    brand: "Sony",
    category: "Console",
    image: "/images/products/playstation-5.webp",
    imageWidth: 784,
    imageHeight: 1168,
    description:
      "La console de nouvelle génération avec SSD ultra-rapide et graphismes 4K.",
    longDescription:
      "La PlayStation 5 Slim offre une expérience de jeu nouvelle génération avec des temps de chargement quasi instantanés, ray tracing et une bibliothèque de jeux complète.",
    specs: [
      "SSD 1 To ultra-rapide",
      "Graphismes 4K jusqu'à 120 ips",
      "Ray Tracing avancé",
      "Manette DualSense incluse",
      "Compatible PS VR2",
      "Design compact Slim",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "airpods-pro-2",
    name: "AirPods Pro 2",
    brand: "Apple",
    category: "Accessoire",
    image: "/images/products/airpods-pro-2.webp",
    imageWidth: 784,
    imageHeight: 1168,
    description:
      "Écouteurs sans fil premium avec réduction de bruit active et son spatial.",
    longDescription:
      "Les AirPods Pro 2 offrent une expérience audio immersive avec réduction active du bruit, transparence adaptative et intégration fluide avec l'écosystème Apple.",
    specs: [
      "Réduction de bruit active",
      "Transparence adaptative",
      "Audio spatial personnalisé",
      "Autonomie jusqu'à 30h avec boîtier",
      "Résistance à la transpiration et à l'eau",
      "Puce H2",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "tecno-camon-40",
    name: "Tecno Camon 40 Pro 5G",
    brand: "Tecno",
    category: "Smartphone",
    image: "/images/products/tecno-camon-40.webp",
    imageWidth: 273,
    imageHeight: 184,
    isLowResSource: true,
    description:
      "Le nouveau smartphone Tecno avec appareil photo ultra-résolution et performances de pointe.",
    longDescription:
      "Le Tecno Camon 40 Pro mise sur la photographie mobile avec son capteur principal IA haute résolution, son écran AMOLED fluide et une autonomie confortable au quotidien.",
    specs: [
      "Écran AMOLED 6,78\" 120Hz",
      "MediaTek Dimensity nouvelle génération",
      "256 Go + 8 Go RAM",
      "Appareil photo principal IA 108 MP",
      "Batterie 5000 mAh avec charge rapide 70W",
      "Design ultra-fin élégant",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "google-pixel-8-pro",
    name: "Google Pixel 8 Pro 128Go",
    brand: "Google",
    category: "Smartphone",
    image: "/images/products/google-pixel-8-pro.webp",
    imageWidth: 784,
    imageHeight: 1168,
    description:
      "Le smartphone Google avec photo computationnelle avancée et Android épuré.",
    longDescription:
      "Le Pixel 8 Pro offre une expérience Android fluide avec les fonctionnalités d'intelligence artificielle de Google et un système photo reconnu pour sa fidélité.",
    specs: [
      "Écran OLED 6,7\" 120Hz",
      "Google Tensor G3",
      "128 Go + 12 Go RAM",
      "Triple caméra 50 MP avec IA",
      "Photographie computationnelle Google",
      "Mises à jour 7 ans",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "infinix-note-40-pro",
    name: "Infinix Note 40 Pro 256Go",
    brand: "Infinix",
    category: "Smartphone",
    image: "/images/products/infinix-note-40-pro.webp",
    imageWidth: 784,
    imageHeight: 1168,
    description:
      "Excellent rapport qualité-prix avec chargement rapide et écran AMOLED fluide.",
    longDescription:
      "L'Infinix Note 40 Pro associe un grand écran AMOLED 120Hz, une batterie généreuse et une recharge filaire et sans fil rapide pour un usage quotidien intensif.",
    specs: [
      "Écran AMOLED 6,78\" 120Hz",
      "MediaTek Helio G99 Ultimate",
      "256 Go + 8 Go RAM",
      "Caméra 108 MP",
      "Batterie 5000 mAh + charge 70W",
      "Finition cuir végétal",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "ipad-pro-m4",
    name: "iPad Pro 11\" M4 256Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "/images/products/ipad-pro-m4.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "L'iPad Pro ultra-fin propulsé par la puce M4 et son écran Tandem OLED.",
    longDescription:
      "L'iPad Pro M4 combine une finesse remarquable avec la puissance de la puce Apple M4 et un affichage Ultra Retina XDR conçu pour les professionnels et créateurs.",
    specs: [
      "Écran Ultra Retina XDR Tandem OLED 11\"",
      "Puce Apple M4 (CPU 9 cœurs / GPU 10 cœurs)",
      "256 Go de stockage SSD",
      "8 Go de RAM unifiée",
      "Épaisseur 5,3 mm",
      "Compatible Apple Pencil Pro & Magic Keyboard",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "macbook-pro-16-m4-max",
    name: "MacBook Pro 16\" M4 Max 1To",
    brand: "Apple",
    category: "Ordinateur",
    image: "/images/products/macbook-pro-16-m4-max.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "La station de travail portable la plus puissante d'Apple pour les professionnels exigeants.",
    longDescription:
      "Équipé de la puce M4 Max, le MacBook Pro 16 pouces répond aux charges de travail les plus exigeantes : développement intensif, 3D, montage vidéo et calcul local.",
    specs: [
      "Écran Liquid Retina XDR 16,2\"",
      "Puce Apple M4 Max avec CPU 14 cœurs",
      "1 To SSD ultra-rapide",
      "36 Go de RAM unifiée",
      "Jusqu'à 24 heures d'autonomie",
      "Ports Thunderbolt 5, HDMI, SDXC",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "apple-watch-ultra-2",
    name: "Apple Watch Ultra 2 GPS + Cellular",
    brand: "Apple",
    category: "Accessoire",
    image: "/images/products/apple-watch-ultra-2.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "La montre connectée robuste d'Apple avec boîtier en titane et autonomie étendue.",
    longDescription:
      "L'Apple Watch Ultra 2 est conçue pour le sport et les environnements exigeants avec son boîtier en titane 49 mm, son écran haute luminosité et son GPS double fréquence.",
    specs: [
      "Boîtier en titane aérospatial 49 mm",
      "Écran Retina toujours activé jusqu'à 3000 nits",
      "GPS double fréquence haute précision",
      "Autonomie jusqu'à 36h (72h en mode économie)",
      "Résistance à l'eau jusqu'à 100 mètres",
      "Bracelet Ocean Orange résistant",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "airpods-max",
    name: "AirPods Max (USB-C) Gris Sidéral",
    brand: "Apple",
    category: "Accessoire",
    image: "/images/products/airpods-max.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "Casque supra-auriculaire premium associant audio haute fidélité et réduction de bruit.",
    longDescription:
      "Les AirPods Max associent une acoustique soignée et les puces Apple H1 pour offrir une réduction active du bruit maîtrisée, le mode Transparence et l'audio spatial.",
    specs: [
      "Transducteur dynamique conçu par Apple",
      "Réduction active du bruit (ANC)",
      "Mode Transparence audio",
      "Audio spatial avec suivi dynamique de la tête",
      "Jusqu'à 20 heures d'autonomie",
      "Port de recharge USB-C",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "playstation-portal",
    name: "PlayStation Portal Remote Player",
    brand: "Sony",
    category: "Accessoire",
    image: "/images/products/playstation-portal.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "Le lecteur à distance officiel pour profiter de votre PS5 en Wi-Fi chez vous.",
    longDescription:
      "Le PlayStation Portal donne accès aux jeux de votre console PS5 via votre réseau Wi-Fi domestique grâce à son écran 8 pouces 1080p et au retour haptique DualSense.",
    specs: [
      "Écran LCD tactile 8 pouces 1080p 60fps",
      "Gâchettes adaptatives et retour haptique",
      "Connexion Wi-Fi directe à votre PS5",
      "Sortie audio mini-jack 3,5 mm",
      "Ergonomie DualSense",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "nintendo-switch-oled",
    name: "Nintendo Switch Modèle OLED Blanche",
    brand: "Nintendo",
    category: "Console",
    image: "/images/products/nintendo-switch-oled.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "La console hybride portable et de salon avec écran OLED 7 pouces lumineux.",
    longDescription:
      "La Nintendo Switch modèle OLED dispose d'un écran de 7 pouces aux contrastes profonds, d'un support ajustable large et d'une station d'accueil avec port LAN filaire.",
    specs: [
      "Écran OLED 7 pouces tactile",
      "Large support ajustable",
      "Station d'accueil avec port LAN filaire",
      "64 Go de stockage interne",
      "Haut-parleurs intégrés améliorés",
      "Manettes Joy-Con blanches incluses",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "google-pixel-9-pro-xl",
    name: "Google Pixel 9 Pro XL 256Go",
    brand: "Google",
    category: "Smartphone",
    image: "/images/products/google-pixel-9-pro-xl.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "Le flagship Google grand format avec Tensor G4, 16 Go de RAM et triple capteur photo.",
    longDescription:
      "Doté de la puce Google Tensor G4 et de 16 Go de RAM, le Pixel 9 Pro XL intègre Gemini et un triple module photo polyvalent pour capturer des images nettes de jour comme de nuit.",
    specs: [
      "Écran Super Actua OLED 6,8\" 120Hz",
      "Processeur Google Tensor G4 + coprocesseur Titan M2",
      "256 Go de stockage + 16 Go de RAM",
      "Triple caméra arrière 50 MP + 48 MP + 48 MP",
      "Intégration Google AI (Gemini)",
      "Mises à jour logicielles et sécurité pendant 7 ans",
    ],
    featured: true,
    priceFcfa: null,
  },
  {
    id: "ipad-air-m2",
    name: "iPad Air 11\" M2 128Go",
    brand: "Apple",
    category: "Ordinateur",
    image: "/images/products/ipad-air-m2.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "La polyvalence et la puissance de la puce M2 dans une tablette fine et légère.",
    longDescription:
      "L'iPad Air M2 accompagne le travail, les études et la création avec son écran Liquid Retina 11 pouces et sa compatibilité Apple Pencil Pro et Magic Keyboard.",
    specs: [
      "Écran Liquid Retina 11\"",
      "Puce Apple M2 (CPU 8 cœurs / GPU 10 cœurs)",
      "128 Go SSD de stockage",
      "8 Go de RAM unifiée",
      "Caméra frontale ultra grand-angle 12 MP en paysage",
      "Compatible Apple Pencil Pro et Magic Keyboard",
    ],
    featured: false,
    priceFcfa: null,
  },
  {
    id: "apple-watch-series-10",
    name: "Apple Watch Series 10 GPS 46mm",
    brand: "Apple",
    category: "Accessoire",
    image: "/images/products/apple-watch-series-10.webp",
    imageWidth: 1024,
    imageHeight: 1024,
    description:
      "Un boîtier affiné et un grand écran OLED grand-angle pensé pour le suivi quotidien.",
    longDescription:
      "L'Apple Watch Series 10 réunit suivi santé, sport et recharge rapide dans un boîtier aluminium 46 mm très fin et lisible sous tous les angles.",
    specs: [
      "Boîtier en aluminium Jet Black 46 mm",
      "Écran Retina OLED grand-angle toujours activé",
      "Suivi santé, sommeil et température",
      "Capteur électrique et optique de fréquence cardiaque",
      "Recharge rapide (80% en 30 minutes)",
      "Résistance à l'eau jusqu'à 50 mètres",
    ],
    featured: false,
    priceFcfa: null,
  },
];

export function getProductById(id: string): Product | undefined {
  return CATALOG_PRODUCTS.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = CATALOG_PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const sameBrand = CATALOG_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.category !== product.category &&
      p.brand === product.brand
  );
  return [...sameCategory, ...sameBrand].slice(0, limit);
}

export function getAllBrands(): string[] {
  return Array.from(new Set(CATALOG_PRODUCTS.map((p) => p.brand))).sort((a, b) =>
    a.localeCompare(b, "fr")
  );
}

export function formatPriceFcfa(priceFcfa: number | null): string {
  if (priceFcfa === null || !Number.isFinite(priceFcfa)) {
    return "Prix sur demande";
  }
  return `${new Intl.NumberFormat("fr-FR").format(priceFcfa)} FCFA`;
}
