"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronRight,
  Expand,
  MessageCircle,
  Plus,
  Check,
  X,
  Truck,
  Wallet,
} from "lucide-react";
import { formatPriceFcfa, type Product } from "@/data/catalog";
import { STORE_CONFIG, type ProductCondition } from "@/data/store";
import { useCart } from "@/context/CartContext";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [condition, setCondition] = useState<ProductCondition>("Neuf");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const zoomTriggerRef = useRef<HTMLButtonElement>(null);
  const closeZoomRef = useRef<HTMLButtonElement>(null);

  const closeLightbox = () => {
    setLightboxOpen(false);
    window.setTimeout(() => {
      zoomTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    closeZoomRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const handleAddToCart = () => {
    addItem(product.id, 1, condition);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Fil d'Ariane */}
      <nav
        aria-label="Fil d'Ariane"
        className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ink-muted mb-6 sm:mb-8"
      >
        <Link href="/" className="hover:text-ink transition-colors">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link href="/boutique" className="hover:text-ink transition-colors">
          Boutique
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <Link
          href={`/boutique?category=${encodeURIComponent(product.category)}`}
          className="hover:text-ink transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-ink font-medium truncate max-w-[220px] sm:max-w-none">
          {product.name}
        </span>
      </nav>

      {/* Grille principale produit */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Galerie */}
        <div className="lg:col-span-6">
          <div className="relative rounded-panel border border-hairline bg-studio aspect-square overflow-hidden flex items-center justify-center">
            {!imgError ? (
              <Image
                src={product.image}
                alt={`${product.name} — ${product.brand}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                onError={() => setImgError(true)}
                className={
                  product.isLowResSource
                    ? "object-contain p-12"
                    : "object-contain p-6 sm:p-10"
                }
              />
            ) : (
              <div className="text-center px-6 text-ink-muted">
                <p className="text-sm font-medium">{product.name}</p>
                <p className="text-xs mt-1">Visuel momentanément indisponible</p>
              </div>
            )}

            {!imgError && (
              <button
                ref={zoomTriggerRef}
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Agrandir la photo de ${product.name}`}
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-surface/95 border border-hairline text-xs font-medium text-ink hover:border-ink/30 transition-colors shadow-sm"
              >
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Agrandir</span>
              </button>
            )}
          </div>

          {product.isLowResSource && (
            <p className="mt-2.5 text-xs text-ink-muted">
              Visuel de référence catalogue. Photos détaillées de l’appareil en
              boutique disponibles sur demande via WhatsApp.
            </p>
          )}
        </div>

        {/* Informations & Actions */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-6">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
              <span>{product.brand}</span>
              <span aria-hidden="true">•</span>
              <span className="text-ink-muted">{product.category}</span>
            </div>

            <h1 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-ink leading-tight">
              {product.name}
            </h1>

            <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Bloc prix transparent */}
          <div className="p-5 rounded-card border border-hairline bg-surface space-y-1">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
              Tarif &amp; disponibilité
            </div>
            <div className="text-2xl font-semibold text-ink">
              {formatPriceFcfa(product.priceFcfa)}
            </div>
            <p className="text-xs sm:text-sm text-ink-secondary">
              {product.priceFcfa === null
                ? "Le tarif du jour et la disponibilité réelle à Cotonou vous sont communiqués directement sur WhatsApp."
                : "Disponibilité confirmée avant règlement."}
            </p>
          </div>

          {/* Sélecteur d'état Neuf / Occasion */}
          <fieldset className="space-y-2.5">
            <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-secondary">
              État souhaité
            </legend>
            <div className="grid grid-cols-2 gap-3">
              {STORE_CONFIG.conditions.map((option) => {
                const selected = condition === option;
                return (
                  <label
                    key={option}
                    className={`cursor-pointer flex items-center justify-center gap-2 h-11 rounded-xl border text-sm font-semibold transition-colors ${
                      selected
                        ? "border-cedar bg-cedar-soft text-cedar"
                        : "border-hairline bg-surface text-ink-secondary hover:border-ink/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="product-condition"
                      value={option}
                      checked={selected}
                      onChange={() => setCondition(option)}
                      className="sr-only"
                    />
                    {selected && (
                      <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Boutons d'action */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-cedar hover:bg-cedar-hover text-white font-semibold text-sm transition-colors"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Ajouté à ma sélection</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Ajouter à ma sélection ({condition})</span>
                </>
              )}
            </button>

            <a
              href={buildProductWhatsAppUrl(product.name, condition)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Demander le prix sur WhatsApp</span>
            </a>
          </div>

          {/* Informations pratiques vérifiées */}
          <div className="pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-ink-secondary">
            <div className="flex items-start gap-2.5">
              <Truck
                className="w-4 h-4 text-cedar shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>Livraison organisée à {STORE_CONFIG.deliveryCoverage}.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Wallet
                className="w-4 h-4 text-cedar shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>MTN Mobile Money, Moov Money ou espèces.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description complète & Caractéristiques techniques (corrigé — affichées clairement) */}
      <section
        aria-labelledby="specs-heading"
        className="mt-12 sm:mt-16 pt-10 sm:pt-12 border-t border-hairline grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
      >
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xl font-semibold text-ink">Présentation</h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            {product.longDescription}
          </p>
        </div>

        <div className="lg:col-span-7">
          <h2 id="specs-heading" className="text-xl font-semibold text-ink mb-4">
            Caractéristiques clés
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-hairline text-sm text-ink"
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full bg-cedar mt-2 shrink-0"
                />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Produits associés du catalogue réel */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="mt-14 sm:mt-20 pt-10 sm:pt-12 border-t border-hairline"
        >
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
            <h2
              id="related-heading"
              className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink"
            >
              Dans le même univers
            </h2>
            <Link
              href={`/boutique?category=${encodeURIComponent(product.category)}`}
              className="text-sm font-semibold text-cedar hover:underline"
            >
              Voir tout
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox zoom accessible */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Vue agrandie : ${product.name}`}
          className="fixed inset-0 z-50 bg-obsidian/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <div className="relative w-full max-w-3xl bg-surface rounded-panel p-4 sm:p-6">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-hairline">
              <span className="text-sm font-semibold text-ink truncate">
                {product.name}
              </span>
              <button
                ref={closeZoomRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Fermer la vue agrandie"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-hairline text-ink hover:bg-subtle transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative w-full aspect-square sm:aspect-[4/3] mt-4 bg-studio rounded-xl overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 95vw, 800px"
                className="object-contain p-4"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
