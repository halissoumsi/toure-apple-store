# Architecture Technique — Touré Apple Store V2

## 1. Décisions d’architecture issues de l’audit

| Couche | Choix retenu | Statut actuel | Justification |
| :--- | :--- | :--- | :--- |
| **Frontend** | **Next.js 15 (App Router) + TypeScript + Tailwind CSS v3 + Design Tokens CSS** (`frontend/`) | **Implémenté, testé et prêt à déployer sur Vercel** | Rendu statique/serveur des 20 fiches produits (`/produit/[slug]`), SEO natif (`metadata`, `sitemap.ts`, `robots.ts`), optimisation d’images (`next/image`), performance mobile élevée et déploiement direct sur Vercel. |
| **Backend API** | **NestJS + TypeScript + Prisma (PostgreSQL)** (`backend/`) | **Implémenté et compilé en socle prêt à connecter (Phase 2)** | Service Node indépendant pour gérer à terme le catalogue administrable, les demandes de commande en base, les clients et l’espace admin sécurisé par JWT — **non connecté en production tant qu’une base PostgreSQL et la grille tarifaire réelle ne sont pas provisionnées**. |
| **Base de données** | **PostgreSQL + Prisma** (`backend/prisma/schema.prisma`) | **Schéma versionné prêt à migrer** | Modèle relationnel minimal et cohérent (`Product`, `ProductImage`, `Order`, `OrderItem`, `AdminUser`), séparation stricte démo/production. |
| **Python (FastAPI)** | **Non retenu pour la V1** | **Écarté volontairement** | Aucune donnée historique de ventes, pas de moteur de recommandation ni de pipeline ML justifiant le surcoût d’hébergement, d’authentification inter-services et de maintenance. Un simple script Pillow ponctuel suffit en local pour convertir les médias en WebP. |

---

## 2. Schéma d’architecture

```text
Navigateur (Mobile / Desktop)
        │
        ▼
┌─────────────────────────────────────────────┐
│  Frontend Next.js (App Router) — Vercel     │
│  • / (Accueil éditorial + sélection)        │
│  • /boutique (Recherche, filtres, tri URL)  │
│  • /produit/[slug] (SSR/SSG + specs + zoom) │
│  • /panier (Persistance sécurisée + promo)  │
│  • /commande (Récapitulatif + WhatsApp/API) │
│  • /a-propos & /contact                     │
│  • Repository Layer (local ↔ NestJS API)    │
└──────────────────┬──────────────────────────┘
                   │
     ┌─────────────┴──────────────┐
     │ Mode V1 (Actif par défaut) │ Mode V2 (Quand NEXT_PUBLIC_API_URL est défini)
     ▼                            ▼
Catalogue local TS +         API NestJS (Railway / Render / Fly.io)
Commande WhatsApp            • Validation stricte DTO (class-validator)
encodée proprement           • Recalcul / vérification catalogue côté serveur
                             • Rate limiting + CORS restrictif
                             • Auth JWT Admin (jamais publique)
                             • Health check (/api/health)
                                         │
                                         ▼
                             PostgreSQL managé (Prisma)
```

---

## 3. Honnêteté fonctionnelle (Transparence V1 vs V2)

- **V1 (déployable immédiatement sur Vercel) :**
  - Vitrine e-commerce complète, rapide, indexable, avec panier persistant, choix d’état (Neuf/Occasion), récapitulatif de commande et transmission structurée sur WhatsApp.
  - **Ne prétend pas** traiter de paiement en ligne ni débiter de carte bancaire ou Mobile Money automatiquement : aucun fournisseur de paiement (FedaPay, Kkiapay, MTN MoMo API, etc.) n’a encore été choisi ni configuré par le propriétaire.
- **V2 (activable sans réécrire le frontend) :**
  - Le frontend passe par une couche d’abstraction (`frontend/src/lib/api/`). Dès que `backend/` est déployé sur Railway/Render/Fly.io avec PostgreSQL et `NEXT_PUBLIC_API_URL` renseigné sur Vercel, les produits et commandes peuvent basculer sur l’API NestJS.

---

## 4. Migration progressive & préservation de l’existant

1. L’intégralité du site statique initial est sauvegardée sur la branche Git `main` (commit `8b7df26`) et conservée intacte à la racine sur `refonte/v2-nextjs` jusqu’à validation finale en production.
2. La nouvelle application réside dans des dossiers dédiés (`frontend/` et `backend/`), évitant toute suppression prématurée.
3. Les 20 identifiants produits (`iphone-15-pro-max`, `macbook-pro-14`, etc.) sont strictement conservés dans `frontend/src/data/catalog.ts` afin de préserver la continuité métier et les futurs imports en base.
