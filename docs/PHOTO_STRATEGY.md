# Stratégie Photographie & Médias — Touré Apple Store

## 1. Principes directeurs

1. **Authenticité produit absolue :** les fiches produits utilisent uniquement les photos existantes du catalogue (optimisées en WebP sans déformation) en attendant les prises de vue réelles en boutique. **Aucune image générée par IA n’est présentée comme photo exacte d’un appareil en stock.**
2. **Séparation claire éditorial / produit :** les visuels de campagne et d’ambiance (`public/images/editorial/`) servent uniquement à l’atmosphère de marque (hero, encarts éditoriaux).
3. **Cadrage studio uniforme :** face aux ratios hétérogènes du catalogue (portrait `784×1168`, paysage `1168×784`, carré `1024×1024`), chaque carte utilise un cadre studio constant (`aspect-[4/5]` ou `aspect-square`) sur fond neutre `#F1EFE9` avec `object-contain` ou cadrage maîtrisé afin de ne jamais couper un appareil.

---

## 2. Audit détaillé des 21 médias existants

| Fichier source | Dimensions originales | Poids source | Qualité / Action réalisée | Action propriétaire recommandée |
| :--- | :--- | :--- | :--- | :--- |
| `logo.png` | `1024×1024` (RGBA) | 242 Ko | Propre, fond transparent. Converti en WebP optimisé + conservé en PNG pour favicon/OG. | Aucune — utilisable tel quel sur fond clair. |
| `iphone-15-pro-max.jpg` | `784×1168` | 35 Ko | Bonne photo studio fond clair. Converti en WebP. | Ajouter vues face avant + boîte scellée si disponible. |
| `iphone-17-pro.webp` | `1782×1800` | 57 Ko | Haute résolution lifestyle. Redimensionné max 1200 px WebP. | Vérifier les coloris réellement disponibles en boutique. |
| `galaxy-s24-ultra.jpg` | `784×1168` | 33 Ko | Propre fond clair. Converti en WebP. | Ajouter vue avec S Pen sorti. |
| `galaxy-z-fold6.jpg` | `784×1168` | 41 Ko | Propre. Converti en WebP. | Ajouter vue dépliée écran interne. |
| `macbook-pro-14.jpg` | `1168×784` | 38 Ko | Bonne photo studio fond clair. Converti en WebP. | Ajouter vue clavier & ports latéraux. |
| `macbook-air-m3.jpg` | `1168×784` | 32 Ko | Propre. Converti en WebP. | Ajouter photo du coloris exact en stock. |
| `macbook-pro-16-m4-max.jpg` | `1024×1024` | 95 Ko | Bonne résolution. Converti en WebP. | Remplacer si possible par photo réelle boutique. |
| `playstation-5.jpg` | `784×1168` | 41 Ko | Très propre fond clair. Converti en WebP. | **Vérification :** photo montre PS5 standard ; si le modèle vendu est *PS5 Slim*, remplacer par photo exacte PS5 Slim. |
| `airpods-pro-2.jpg` | `784×1168` | 35 Ko | Très propre fond clair. Converti en WebP. | Conserver. |
| `airpods-max.jpg` | `1024×1024` | 81 Ko | Bonne résolution. Converti en WebP. | Vérifier concordance couleur (Gris Sidéral / Minuit USB-C). |
| `google-pixel-8-pro.jpg` | `784×1168` | 32 Ko | Propre. Converti en WebP. | Conserver. |
| `google-pixel-9-pro-xl.jpg` | `1024×1024` | 110 Ko | Bonne résolution. Converti en WebP. | Conserver ou remplacer par photo boutique. |
| `infinix-note-40-pro.jpg` | `784×1168` | 46 Ko | Propre. Converti en WebP. | Conserver. |
| `ipad-pro-m4.jpg` | `1024×1024` | 74 Ko | Fond sombre studio. Converti en WebP. | Harmoniser sur fond neutre clair à terme. |
| `ipad-air-m2.jpg` | `1024×1024` | 76 Ko | Bonne résolution. Converti en WebP. | Conserver. |
| `apple-watch-ultra-2.jpg` | `1024×1024` | 132 Ko | **Alerte audit :** image IA avec texte illisible sur le cadran (`ALTYTUBE`, `BLROMMER`). | **Priorité haute :** remplacer par une vraie photo du produit en boutique. |
| `apple-watch-series-10.jpg` | `1024×1024` | 130 Ko | Bonne résolution. Converti en WebP. | Vérifier qu’il s’agit bien de la finition Jet Black 46 mm vendue. |
| `playstation-portal.jpg` | `1024×1024` | 104 Ko | Bonne résolution. Converti en WebP. | Conserver. |
| `nintendo-switch-oled.jpg` | `1024×1024` | 154 Ko | Bonne résolution. Converti en WebP. | Conserver. |
| `tecno-camon-40.jpg` | **`273×184`** | **3 Ko** | **Alerte critique :** miniature trop petite. Encadrée proprement sans agrandissement flou (`object-contain`). | **Priorité urgente :** fournir une photo haute résolution (min. `1000×1000 px`). |

---

## 3. Liste de prises de vue recommandée (Shot list boutique)

1. **Priorité 1 (Immédiat) :**
   - `tecno-camon-40` (remplacement urgent de la miniature `273×184 px`)
   - `apple-watch-ultra-2` (remplacement de l’image IA à cadran déformé)
   - `playstation-5` (confirmer visuel exact *PS5 Slim*)
2. **Priorité 2 (Enrichissement fiches produits) :**
   - 3 vues par produit phare : face/dos principal, vue tranche/ports, boîte & accessoires inclus.
   - Photos des appareils *Occasion* réels si un stock d’occasion précis est publié.
3. **Priorité 3 (Identité de marque) :**
   - 1 à 2 photos réelles de l’espace d’accueil à Cotonou (comptoir propre, lumière naturelle) pour la page À propos / Contact.

---

## 4. Mini-guide de prise de vue au smartphone (en boutique)

- **Lumière :** placez-vous près d’une fenêtre en lumière naturelle indirecte (matin ou fin d’après-midi). Évitez le flash direct et les néons au plafond qui créent des reflets sur les écrans.
- **Fond :** utilisez une grande feuille cartonnée mate blanc cassé/beige clair (`#F2EFE9`) ou une surface pierre/bois clair sans objets parasites autour.
- **Stabilité & cadrage :** essuyez soigneusement les traces de doigts (chiffon microfibre), activez la grille 3×3 du smartphone, utilisez l’objectif principal `1x` ou `2x` (jamais ultra grand-angle qui déforme les téléphones) et laissez **15 à 20 % de marge** autour de l’appareil.
- **Angles standards :** (1) dos & module photo à plat ou légèrement incliné, (2) face avant écran éteint ou fond sobre, (3) détail ports/boîte.
- **Export :** envoyez les originaux (sans compression WhatsApp « standard » ; utilisez l’option *HD* ou transfert fichier/Drive) en format `1200 px` minimum.
