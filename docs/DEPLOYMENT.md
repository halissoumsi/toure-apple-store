# Guide de Déploiement — GitHub, Vercel, API NestJS & Domaine

> **Sécurité :** ne jamais commiter de secrets (`.env`, clés API, mots de passe, tokens), ne jamais exécuter `git push --force`, et ne jamais modifier des enregistrements DNS sans vérifier les valeurs existantes (notamment MX/TXT pour les emails).

---

## 1. Publication propre sur GitHub

Le projet est versionné localement :
- Branche `main` : snapshot intact du site statique initial (commit `8b7df26`).
- Branche `refonte/v2-nextjs` : refonte complète Next.js (`frontend/`), socle API NestJS (`backend/`) et documentation (`docs/`).

Pour publier sur GitHub après confirmation du nom de dépôt et de sa visibilité (public ou privé) :

```bash
# Option A : créer un nouveau dépôt (exemple privé)
gh repo create toure-apple-store --private --source=. --remote=origin

# Pousser la branche initiale puis la branche de refonte
git push -u origin main
git push -u origin refonte/v2-nextjs
```

---

## 2. Déploiement Frontend Next.js sur Vercel (V1)

1. Importer le dépôt GitHub dans Vercel.
2. Configurer les paramètres du projet :
   - **Framework Preset :** `Next.js`
   - **Root Directory :** `frontend`
   - **Build Command :** `npm run build`
   - **Output Directory :** `.next` (détecté automatiquement)
3. Ajouter les variables d’environnement dans **Vercel → Project Settings → Environment Variables** (sans les écrire en clair dans le dépôt) :
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `22966982856`
   - `NEXT_PUBLIC_SITE_URL` = *(laisser vide en preview ; renseigner `https://votre-domaine-final` uniquement une fois le domaine confirmé)*
   - `NEXT_PUBLIC_API_URL` = *(laisser vide en V1 ; renseigner l’URL HTTPS de l’API NestJS en V2)*
4. Vérifier la **Preview URL** de la branche `refonte/v2-nextjs` :
   - Accueil `/`, Boutique `/boutique` (filtres, recherche, tri)
   - Fiches produits `/produit/iphone-15-pro-max`, `/produit/macbook-pro-14`, etc. + rafraîchissement F5
   - Panier `/panier`, Commande `/commande`, À propos `/a-propos`, Contact `/contact`
   - Route inexistante `/produit/inexistant` (404 propre)
   - Mobile `360px` / `390px` et desktop `1440px`

---

## 3. Connexion du domaine existant (Procédure sûre)

Ne jamais inventer d’adresse IP ou de valeur CNAME. Procéder dans l’ordre :

1. **Confirmer le domaine exact et le registrar/fournisseur DNS** auprès du propriétaire.
2. **Exporter/noter tous les enregistrements DNS actuels** avant toute modification — préserver impérativement les enregistrements **MX**, **TXT** (SPF, DKIM, DMARC, vérifications) et sous-domaines existants.
3. Dans **Vercel → Settings → Domains**, ajouter le domaine racine et, si souhaité, `www.votre-domaine`.
4. Lire les valeurs exactes fournies par Vercel (typiquement un `A` pour l’apex et un `CNAME` pour `www`, selon ce qu’affiche l’interface Vercel).
5. Appliquer uniquement ces enregistrements sans toucher aux nameservers ni aux records email.
6. Choisir une redirection canonique unique (ex. `www` → apex ou apex → `www`), vérifier le certificat HTTPS automatique, puis renseigner `NEXT_PUBLIC_SITE_URL` dans Vercel et relancer un déploiement pour activer `canonical`, `sitemap.xml` et `robots.txt`.

---

## 4. Déploiement Backend NestJS + PostgreSQL (Phase 2 — Optionnel)

NestJS est conçu pour un hébergement Node persistant (**Railway**, **Render** ou **Fly.io**), et non comme fonction serverless Vercel classique.

1. Provisionner une base **PostgreSQL managée** avec sauvegardes automatiques quotidiennes activées.
2. Déployer le dossier `backend/` avec :
   - **Build Command :** `npm ci && npx prisma generate && npm run build`
   - **Start Command :** `npx prisma migrate deploy && npm run start`
   - **Healthcheck Path :** `/api/health`
3. Renseigner les variables d’environnement côté serveur (voir `backend/.env.example`) :
   - `PORT`
   - `DATABASE_URL`
   - `CORS_ORIGINS` (ex. `https://votre-domaine.com`)
   - `ADMIN_API_TOKEN` (secret généré par `openssl rand -hex 32`)
4. Renseigner `NEXT_PUBLIC_API_URL` dans Vercel pour activer l’enregistrement serveur des commandes.

---

## 5. Limites légales et commerciales à valider par le propriétaire

Avant mise en production définitive, le propriétaire doit confirmer :
- Les mentions légales / RCCM / IFU à publier au Bénin.
- Les conditions exactes de garantie (neuf vs occasion) et politique de retour/échange.
- Les zones et délais/frais réels de livraison (Cotonou vs intérieur du pays).
- La validité des codes promo repris de la source initiale (`DMT66`, `MISAB`, `MOUSSA99`).
- La grille tarifaire réelle si des prix publics doivent être affichés.
- Le prestataire de paiement agréé au Bénin (ex. FedaPay, Kkiapay, MTN MoMo API) avant toute activation de paiement en ligne.
