import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  MapPin,
  PackageCheck,
  Truck,
  Wallet,
} from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { STORE_CONFIG } from "@/data/store";
import { fetchCatalogProducts } from "@/lib/api/repository";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { ProductCard } from "@/components/ProductCard";

export default async function HomePage() {
  const allProducts = await fetchCatalogProducts();
  const featuredProducts = allProducts.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* ─── HERO ÉDITORIAL ────────────────────────────────────── */}
      <section className="relative border-b border-hairline overflow-hidden bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Colonne éditoriale */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
                <span
                  aria-hidden="true"
                  className="w-6 h-[1px] bg-bronze inline-block"
                />
                <span>{STORE_CONFIG.location}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.03em] leading-[1.06] text-ink">
                Apple, smartphones et{" "}
                <span className="font-serif italic font-normal text-cedar">
                  équipement choisi
                </span>{" "}
                au Bénin.
              </h1>

              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl">
                iPhone, MacBook, iPad, Samsung Galaxy, Pixel, consoles
                PlayStation et accessoires — disponibles en état neuf ou
                d’occasion, avec conseil direct et livraison depuis Cotonou.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/boutique"
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-cedar hover:bg-cedar-hover text-white font-semibold text-sm transition-colors"
                >
                  <span>Explorer le catalogue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl border border-hairline bg-surface hover:border-whatsapp hover:text-whatsapp text-ink font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-whatsapp" aria-hidden="true" />
                  <span>Écrire sur WhatsApp</span>
                </a>
              </div>

              <p className="text-xs text-ink-muted pt-1">
                {STORE_CONFIG.hoursLabel} ({STORE_CONFIG.hoursRange}) •{" "}
                {STORE_CONFIG.whatsappDisplay}
              </p>
            </div>

            {/* Photographie de campagne éditoriale */}
            <div className="lg:col-span-6">
              <div className="relative rounded-panel overflow-hidden border border-hairline bg-studio shadow-card aspect-[16/10] sm:aspect-[16/10]">
                <Image
                  src="/images/editorial/hero-editorial.webp"
                  alt="Composition éditoriale minimaliste sur pierre travertin — univers Touré Apple Store"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-right"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-canvas/92 backdrop-blur-sm border border-hairline rounded-xl px-4 py-3 max-w-xs">
                  <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-bronze">
                    Catalogue • {allProducts.length} références
                  </div>
                  <p className="text-xs text-ink-secondary mt-0.5 leading-snug">
                    Tarifs actualisés et disponibilité confirmés directement par
                    notre équipe à Cotonou.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── REPÈRES PRATIQUES (UNIQUEMENT VÉRIFIABLES) ────────── */}
      <section
        aria-label="Informations pratiques"
        className="border-b border-hairline bg-surface"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <li className="flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-cedar shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-sm font-semibold text-ink">
                  Présence locale à Cotonou
                </div>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Échange direct avec la boutique avant tout règlement.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <PackageCheck
                className="w-5 h-5 text-cedar shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-sm font-semibold text-ink">
                  Neuf ou Occasion au choix
                </div>
                <p className="text-xs text-ink-secondary mt-0.5">
                  Précisez l’état souhaité directement sur chaque fiche.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Truck
                className="w-5 h-5 text-cedar shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-sm font-semibold text-ink">
                  Livraison au Bénin
                </div>
                <p className="text-xs text-ink-secondary mt-0.5">
                  À Cotonou et vers les autres villes selon modalités convenues.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Wallet
                className="w-5 h-5 text-cedar shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <div className="text-sm font-semibold text-ink">
                  Paiement flexible
                </div>
                <p className="text-xs text-ink-secondary mt-0.5">
                  MTN Mobile Money, Moov Money ou espèces.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* ─── CATÉGORIES ────────────────────────────────────────── */}
      <section
        aria-labelledby="categories-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze mb-2">
              Rayons
            </p>
            <h2
              id="categories-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink"
            >
              Parcourir par univers
            </h2>
          </div>
          <Link
            href="/boutique"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-cedar hover:text-cedar-hover transition-colors"
          >
            <span>Voir les {allProducts.length} produits</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CATEGORIES.map((category) => {
            const count = allProducts.filter(
              (p) => p.category === category.id
            ).length;
            return (
              <Link
                key={category.id}
                href={`/boutique?category=${encodeURIComponent(category.id)}`}
                className="group flex flex-col bg-surface border border-hairline rounded-card overflow-hidden shadow-card hover:shadow-cardHover hover:border-ink/20 transition-all"
              >
                <div className="relative aspect-[4/3] bg-studio overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className={
                      category.isEditorial
                        ? "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        : "object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
                    }
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between text-xs text-ink-muted">
                    <span className="font-semibold uppercase tracking-[0.12em] text-bronze">
                      {category.label}
                    </span>
                    <span>{count} réf.</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-ink group-hover:text-cedar transition-colors">
                    {category.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {category.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ─── SÉLECTION DU CATALOGUE ────────────────────────────── */}
      <section
        aria-labelledby="featured-heading"
        className="border-t border-hairline bg-subtle/50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze mb-2">
                Catalogue
              </p>
              <h2
                id="featured-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink"
              >
                Sélection mise en avant
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary mt-1.5 max-w-xl">
                Chaque fiche rassemble les caractéristiques techniques complètes
                et vous permet de demander le tarif du jour ou d’ajouter
                l’appareil à votre sélection.
              </p>
            </div>
            <Link
              href="/boutique"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-cedar hover:text-cedar-hover transition-colors shrink-0"
            >
              <span>Toute la boutique</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="featured"
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMMENT COMMANDER (CONTRASTE OBSIDIENNE INTENTIONNEL) */}
      <section
        aria-labelledby="process-heading"
        className="bg-obsidian text-ink-ondark"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-300">
                Parcours clair
              </p>
              <h2
                id="process-heading"
                className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white leading-tight"
              >
                De la sélection à la remise en main propre.
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Parce que les tarifs et disponibilités varient selon les
                capacités et l’état (neuf ou occasion), nous confirmons chaque
                demande avec vous avant l’expédition.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: "Composez votre sélection",
                  text: "Consultez les caractéristiques, choisissez Neuf ou Occasion et ajoutez un ou plusieurs appareils à votre panier.",
                },
                {
                  step: "02",
                  title: "Confirmation WhatsApp",
                  text: "Transmettez votre récapitulatif en un clic. Nous vous communiquons le prix exact du jour et la disponibilité.",
                },
                {
                  step: "03",
                  title: "Retrait ou livraison",
                  text: "Récupérez votre commande à Cotonou ou organisez une livraison au Bénin avec règlement Mobile Money ou espèces.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-6 rounded-card border border-white/10 bg-white/[0.03]"
                >
                  <div className="font-serif italic text-2xl text-emerald-300">
                    {item.step}
                  </div>
                  <h3 className="mt-3 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA CONTACT DIRECT ────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="rounded-panel border border-hairline bg-surface p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-card">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze mb-2">
              Conseil personnalisé
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-ink">
              Vous hésitez entre deux modèles ou deux configurations ?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Indiquez-nous votre usage et votre budget : notre équipe à Cotonou
              vous oriente vers les modèles disponibles.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Discuter sur WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-hairline bg-canvas hover:border-ink/30 text-ink font-semibold text-sm transition-colors"
            >
              Page Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
