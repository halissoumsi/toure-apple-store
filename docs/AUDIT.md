# Audit complet — Touré Apple Store (Site statique existant)

Ce document recense les constats vérifiés directement sur les 32 fichiers initiaux (snapshot Git `main`, commit `8b7df26`) avant toute modification.

---

## 1. Cartographie de l’existant

| Fichier | Rôle actuel | Constats clés |
| :--- | :--- | :--- |
| `index.html` | Page d’accueil | Hero sombre générique + badge non vérifié `4.9/5 (+712 avis)` ; best-sellers ouverts uniquement en modal (`href="#"`) ; styles inline. |
| `boutique.html` | Catalogue | Recherche sensible aux accents ; aucun bouton de filtre par catégorie ou marque sur la page (uniquement via `?category=` dans l’URL) ; liens produits en modal non indexables. |
| `produit.html` | Fiche produit | **Bug critique :** `specsHTML` est calculé en JS (ligne 94) mais **jamais inséré dans le DOM** ; avis clients fictifs préremplis ; titre HTML statique avant hydratation JS. |
| `panier.html` | Panier / Sélection | Sélection Neuf/Occasion, quantités, codes promo (`DMT66`, `MISAB`, `MOUSSA99`) ; `sessionStorage`/`localStorage` sans `try/catch` ; styles inline nombreux. |
| `checkout.html` | Commande WhatsApp | **Aucun récapitulatif du panier** avant envoi ; `grid-template-columns: 1fr 1fr` en style inline cassant la mise en page sur mobile 320–360 px ; aucun enregistrement serveur. |
| `apropos.html` | À propos | Statistiques commerciales non vérifiées (`+712 Clients satisfaits`, `15 min Réponse WhatsApp`, `100% Garantie constructeur`). |
| `contact.html` | Contact | Contradiction de délai (`10 minutes` ici vs `15 minutes` sur `index.html`) ; `grid-template-columns: 1fr 1fr` en inline cassant sur mobile ; champs avec labels uniquement `sr-only`. |
| `assets/css/style.css` | Design system CSS | 2 013 lignes ; palette sombre slate/emerald générique ; variable `--slate-850` indéfinie ; pas de `prefers-reduced-motion` ; `outline: none` sur les champs sans `:focus-visible`. |
| `assets/js/main.js` | Panier & Modal | `JSON.parse(localStorage.getItem(...))` sans protection (crash si JSON corrompu) ; `updateCartQty` n’appelle pas `updateCartCount()` ; `specsHTML` calculé mais non affiché dans le modal non plus. |
| `assets/js/components.js` | Navbar & Footer | Menu mobile sans focus trap complet, sans restauration du focus au bouton déclencheur et sans mise à jour d’`aria-expanded`. |
| `assets/js/products.js` | Catalogue (20 produits) | Source de vérité utile mais mêle données réelles, stocks fictifs statiques (`stock: 8, 5, 15...`), avis fictifs (`Serge K.`, `Amina L.`, `Femi O.`, `Charly B.`), et aucun prix unitaire (tous « Sur demande »). |

---

## 2. Problèmes critiques classés par catégorie

### Crédibilité & conformité éditoriale (Priorité 1)
1. **Données inventées / non vérifiées :** note `4.9/5`, compteur `+712 avis / clients`, 4 avis produits codés en dur, stocks numériques statiques non reliés à un inventaire réel, délais de réponse contradictoires (`10 min` vs `15 min`).
2. **Spécifications invisibles :** tous les produits disposent d’un tableau `specs` détaillé dans `products.js`, mais ni `produit.html` ni `openProductModal()` ne l’affichent.

### UX, Parcours d’achat & Mobile (Priorité 1)
3. **Cartes produits non navigables :** les cartes de `index.html` et `boutique.html` utilisent `href="#" onclick="openProductModal(...)"`, empêchant le partage d’URL produit, l’ouverture dans un nouvel onglet et l’indexation Google.
4. **Filtres absents sur la page Boutique :** l’utilisateur arrivant sur `boutique.html` ne peut pas filtrer par catégorie ni par marque sans repasser par l’accueil.
5. **Recherche fragile :** sensible aux accents (`telephone` vs `téléphone`), aux espaces multiples et non synchronisée dans l’URL.
6. **Checkout sans récapitulatif & cassé sur 320–360 px :** le client valide sans voir la liste des articles sélectionnés, et les grilles inline `1fr 1fr` écrasent les règles responsive.

### Fiabilité technique & Sécurité (Priorité 1)
7. **Crash sur stockage corrompu :** un JSON invalide dans `localStorage` (`toure_cart`) ou `sessionStorage` (`toure_promo`) fait planter toute la page.
8. **Pas de backend ni de paiement sécurisé :** les commandes transitent uniquement via `wa.me` ; aucun enregistrement serveur, aucun contrôle des prix/stocks côté backend.

### SEO, Accessibilité & Performance (Priorité 2)
9. **SEO incomplet :** pages produits générées uniquement côté client (`produit.html?id=...`), pas de `sitemap.xml`, pas de `robots.txt`, pas de métadonnées uniques rendues côté serveur par produit.
10. **Accessibilité WCAG AA :** contraste insuffisant sur le bouton WhatsApp `#25D366` avec texte blanc (~2.0:1, minimum requis 4.5:1) ; `outline: none` sur les formulaires ; absence de `prefers-reduced-motion` ; focus non restauré à la fermeture des menus/modales.
11. **Qualité hétérogène des médias :**
    - `tecno-camon-40.jpg` mesure seulement `273×184 px` (3 Ko) — inutilisable en grand format plein cadre.
    - `apple-watch-ultra-2.jpg` contient des artefacts textuels d’image générée sur le cadran (`ALTYTUBE`, `BLROMMER`).
    - Ratios mixtes (`784×1168`, `1168×784`, `1024×1024`, `1782×1800`) rognés brutalement par `object-fit: cover`.
    - `logo.png` (242 Ko, noir sur transparent) forcé en blanc via `filter: brightness(0) invert(1)` sur fond sombre.

---

## 3. Coordonnées et données vérifiées à préserver

Toutes les informations commerciales présentes dans le projet initial et conservées sans invention :
- **Marque :** Touré Apple Store
- **WhatsApp officiel :** `+229 66 98 28 56` (`https://wa.me/22966982856`)
- **Localisation :** Cotonou, Littoral, Bénin
- **Zone de livraison :** Cotonou et partout au Bénin
- **Horaires :** Lundi – Dimanche, `08:00 – 22:00`
- **Moyens de paiement mentionnés :** MTN Mobile Money, Moov Money, espèces (en boutique ou à la livraison)
- **États proposés :** Neuf, Occasion
- **Modèle tarifaire actuel :** Prix sur demande (confirmé sur WhatsApp — aucun prix inventé)
- **Catalogue :** 20 produits avec leurs `id`, noms, marques (`Apple`, `Samsung`, `Sony`, `Tecno`, `Google`, `Infinix`, `Nintendo`), catégories (`Smartphone`, `Ordinateur`, `Console`, `Accessoire`), descriptions et spécifications.
- **Codes promo présents dans la source initiale :** `DMT66`, `MISAB`, `MOUSSA99` (conservés en configuration séparée, à confirmer/valider par le propriétaire avant mise en production).
