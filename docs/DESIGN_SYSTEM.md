# Design System — Touré Apple Store (« Galerie Cotonou »)

## 1. Intention artistique

Quitter l’esthétique générique sombre « template tech néon » au profit d’une **boutique galerie contemporaine, lumineuse, calme et tactile** :
- Fond clair chaud (**Albâtre**) qui met naturellement en valeur le logo noir officiel (`logo.png`) et les photographies studio sur fond neutre.
- Utilisation **intentionnelle** du sombre (**Obsidienne `#111315`**) pour structurer le rythme éditorial (bandeau signature, pied de page, mise en valeur ponctuelle) — jamais de manière uniforme ou pesante.
- Accents mesurés : **Vert Cèdre profond** (`#135D43`) hérité de l’identité verte existante mais élevé à un niveau retail premium, accompagné d’une touche **Bronze / Ocre brossé** (`#9A6B32`) pour une chaleur discrète et contemporaine.
- Zéro gadget visuel : pas de gradients violets/bleus, pas de glassmorphism excessif, pas de faux compteurs d’urgence ni de badges décoratifs partout.

---

## 2. Tokens de couleurs & contrastes WCAG AA

| Token CSS | Valeur Hex | Rôle | Contraste vérifié |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#F7F5F0` | Fond principal (Albâtre chaud) | Base |
| `--bg-surface` | `#FFFFFF` | Cartes, champs, modales | Base claire |
| `--bg-studio` | `#F1EFE9` | Cadre photo studio uniforme | Harmonise les fonds produits |
| `--bg-subtle` | `#ECE8DF` | Sections secondaires / pills | Subtil |
| `--bg-obsidian` | `#111315` | Blocs éditoriaux sombres & footer | Fond sombre intentionnel |
| `--ink-primary` | `#141517` | Titres & texte principal | **16.8:1** sur `#F7F5F0` (AAA) |
| `--ink-secondary` | `#55534C` | Textes secondaires & labels | **7.1:1** sur `#F7F5F0` (AAA) |
| `--ink-muted` | `#6E6B63` | Métadonnées & notes | **4.9:1** sur `#F7F5F0` (AA) |
| `--ink-on-dark` | `#F5F3EE` | Texte principal sur Obsidienne | **16.4:1** sur `#111315` (AAA) |
| `--accent-cedar` | `#135D43` | CTA principal & focus | **7.9:1** avec texte `#FFFFFF` (AAA) |
| `--accent-cedar-hover` | `#0E4833` | État hover CTA principal | **10.4:1** avec texte `#FFFFFF` (AAA) |
| `--accent-whatsapp` | `#166B3E` | CTA WhatsApp accessible | **6.5:1** avec texte `#FFFFFF` (AA+) |
| `--accent-bronze` | `#8C5E26` | Sur-titres & repères éditoriaux | **5.2:1** sur `#F7F5F0` (AA) |
| `--danger` | `#B91C1C` | Erreurs formulaires & suppression | **6.2:1** sur `#FFFFFF` (AA) |
| `--border-hairline` | `#E3DFD5` | Bordures 1px subtiles | Séparation douce |

---

## 3. Typographie

Chargée via `next/font/google` (auto-hébergée par Next.js, zéro FOUT/CLS) :
- **UI & Corps (`--font-sans`) :** `Plus Jakarta Sans` (400, 500, 600, 700) — géométrique, lisible sur mobile, excellente densité pour les fiches techniques.
- **Éditorial (`--font-serif`) :** `Lora` (normal + italique) — utilisée avec retenue pour les grands titres éditoriaux et l’accentuation de marque.

### Échelle typographique
- **Display Hero :** `clamp(2.25rem, 5vw, 4rem)`, interlignage `1.06`, tracking `-0.025em`
- **Titre de section (H2) :** `clamp(1.625rem, 3vw, 2.375rem)`, interlignage `1.15`, tracking `-0.02em`
- **Titre carte produit (H3) :** `1rem` (`16px`), graisse `600`, interlignage `1.35`
- **Corps :** `0.9375rem`–`1rem` (`15–16px`), interlignage `1.65`
- **Sur-titre / Eyebrow :** `0.75rem` (`12px`), uppercase, tracking `0.14em`, graisse `600`

---

## 4. Espacements, rayons, ombres & breakpoints

- **Conteneur max :** `1280px` (`px-4` mobile, `px-6` tablette, `px-8` desktop).
- **Rayons maîtrisés :**
  - `--radius-sm`: `6px` (tags, petits champs)
  - `--radius-md`: `10px` (boutons, inputs)
  - `--radius-lg`: `16px` (cartes produits, encadrés)
  - `--radius-xl`: `20px` (panneaux éditoriaux, lightbox)
- **Ombres discrètes :**
  - `--shadow-card`: `0 1px 2px rgba(17, 19, 21, 0.04), 0 8px 24px -12px rgba(17, 19, 21, 0.08)`
  - `--shadow-hover`: `0 12px 32px -12px rgba(17, 19, 21, 0.14)`
- **Breakpoints testés :** `320px`, `360px`, `390px`, `430px`, `768px`, `1024px`, `1440px`.

---

## 5. États interactifs & accessibilité

- **Boutons :** états explicites `default`, `hover`, `active`, `focus-visible` (`ring-2 ring-[#135D43] ring-offset-2`), `disabled` (`opacity-50 cursor-not-allowed`) et `loading`.
- **Mouvement réduit :** `@media (prefers-reduced-motion: reduce)` désactive toutes les transitions et animations non essentielles.
- **Clavier :** skip-link vers `#main-content`, fermeture `Escape` et focus trap sur le menu mobile, le panneau de filtres mobile et la lightbox produit.
