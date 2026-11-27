# Touré Apple Store — Refonte E-Commerce V2

Boutique web moderne de **Touré Apple Store** (Cotonou, Bénin) : smartphones, MacBook, iPad, consoles et accessoires.

---

## Architecture du dépôt

```text
toure_apple_store_pro/
├── frontend/          # Application Next.js 15 (App Router) + TypeScript + Tailwind CSS (prête pour Vercel)
├── backend/           # Socle API NestJS + Prisma (PostgreSQL) pour la Phase 2 (commandes serveur & admin)
├── docs/              # Audit, décisions d'architecture, design system, stratégie photo et déploiement
├── index.html …       # Ancien site statique conservé intact jusqu'à validation de la V2 (aussi sur branche main)
└── assets/            # Assets sources originaux conservés
```

- **Direction artistique & tokens :** voir [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md)
- **Audit de l’existant :** voir [docs/AUDIT.md](docs/AUDIT.md)
- **Décisions d’architecture :** voir [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- **Stratégie photo & guide prise de vue :** voir [docs/PHOTO_STRATEGY.md](docs/PHOTO_STRATEGY.md)
- **Déploiement GitHub, Vercel & DNS :** voir [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

---

## Prérequis

- Node.js `>= 20` (testé avec Node `24.x`)
- npm `>= 10`
- *(Optionnel Phase 2)* PostgreSQL `>= 15` pour le backend NestJS

---

## Lancer le frontend localement

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

L’application démarre sur `http://localhost:3000`.

### Commandes utiles (`frontend/`)

| Commande | Action |
| :--- | :--- |
| `npm run dev` | Serveur de développement Next.js |
| `npm run build` | Compilation production (SSG/SSR + vérification TypeScript) |
| `npm run start` | Lancer le build production localement |
| `npm run typecheck` | Vérification stricte TypeScript (`tsc --noEmit`) |
| `npm test` | Exécuter les tests unitaires Vitest (recherche, panier, WhatsApp, validation téléphone) |

---

## Lancer le socle backend NestJS (Phase 2)

```bash
cd backend
cp .env.example .env
npm install
npm run build
npm run start
```

Health check disponible sur `GET /api/health`.

---

## Variables d’environnement

Voir [frontend/.env.example](frontend/.env.example) et [backend/.env.example](backend/.env.example). Aucun secret n’est stocké dans le dépôt.
