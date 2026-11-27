"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus, MessageCircle } from "lucide-react";
import { formatPriceFcfa, type Product } from "@/data/catalog";
import { useCart } from "@/context/CartContext";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
  variant?: "default" | "featured";
}

export function ProductCard({
  product,
  priority = false,
  variant = "default",
}: ProductCardProps) {
  const { addItem } = useCart();
  const [imgError, setImgError] = useState(false);

  const isFeatured = variant === "featured";

  return (
    <article className="group flex flex-col bg-surface border border-hairline rounded-card overflow-hidden shadow-card hover:shadow-cardHover hover:border-ink/20 transition-all duration-200">
      {/* Lien principal indexable vers la fiche produit */}
      <Link
        href={`/produit/${product.id}`}
        className="block focus-visible:outline-none"
      >
        <div
          className={`relative w-full bg-studio overflow-hidden flex items-center justify-center ${
            isFeatured ? "aspect-[4/4]" : "aspect-[4/4]"
          }`}
        >
          {!imgError ? (
            <Image
              src={product.image}
              alt={`${product.name} — ${product.brand}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              priority={priority}
              onError={() => setImgError(true)}
              className={
                product.isLowResSource
                  ? "object-contain p-8 transition-transform duration-300 group-hover:scale-[1.03]"
                  : "object-contain p-4 sm:p-5 transition-transform duration-300 group-hover:scale-[1.03]"
              }
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-center px-6 py-10 text-ink-muted">
              <span className="text-xs uppercase tracking-[0.14em] font-semibold">
                {product.brand}
              </span>
              <span className="text-xs mt-1">Visuel momentanément indisponible</span>
            </div>
          )}

          {product.featured && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-surface/95 border border-hairline text-[11px] font-medium text-ink">
              Sélection
            </span>
          )}
        </div>

        <div className="px-4 sm:px-5 pt-4 pb-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
            <span>{product.brand}</span>
            <span className="text-ink-muted font-medium tracking-normal normal-case">
              {product.category}
            </span>
          </div>

          <h3 className="mt-1.5 text-[15px] sm:text-base font-semibold text-ink leading-snug line-clamp-2 group-hover:text-cedar transition-colors">
            {product.name}
          </h3>

          <p className="mt-1.5 text-sm text-ink-secondary line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>
      </Link>

      {/* Pied de carte */}
      <div className="mt-auto px-4 sm:px-5 pb-4 sm:pb-5 pt-3">
        <div className="pt-3 border-t border-hairline flex items-baseline justify-between gap-2 mb-3">
          <span className="text-sm font-semibold text-ink">
            {formatPriceFcfa(product.priceFcfa)}
          </span>
          <span className="text-[11px] text-ink-muted">Neuf / Occasion</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => addItem(product.id, 1, "Neuf")}
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-lg bg-cedar hover:bg-cedar-hover text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ajouter</span>
          </button>

          <a
            href={buildProductWhatsAppUrl(product.name, "Neuf")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Demander le prix de ${product.name} sur WhatsApp`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-hairline bg-surface hover:border-whatsapp hover:text-whatsapp text-ink-secondary transition-colors"
            title="Demander le prix sur WhatsApp"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            href={`/produit/${product.id}`}
            aria-label={`Voir la fiche de ${product.name}`}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-hairline bg-surface hover:border-ink/40 text-ink-secondary hover:text-ink transition-colors"
            title="Voir la fiche produit"
          >
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
