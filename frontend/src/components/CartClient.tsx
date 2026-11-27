"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from "lucide-react";
import { formatPriceFcfa } from "@/data/catalog";
import { STORE_CONFIG, type ProductCondition } from "@/data/store";
import { useCart } from "@/context/CartContext";
import { buildCartWhatsAppUrl } from "@/lib/whatsapp";

export function CartClient() {
  const {
    items,
    totalCount,
    promo,
    hydrated,
    storageWarning,
    updateQty,
    updateCondition,
    removeItem,
    clearCart,
    applyPromo,
    removePromo,
  } = useCart();

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState("");

  const handlePromoSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPromoError("");
    const res = applyPromo(promoInput);
    if (!res.ok) {
      setPromoError(res.message);
    } else {
      setPromoInput("");
    }
  };

  if (!hydrated) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-8 w-52 bg-subtle rounded-lg mb-6" />
        <div className="h-44 rounded-panel bg-surface border border-hairline" />
      </div>
    );
  }

  const allHavePrices =
    items.length > 0 && items.every((item) => item.product.priceFcfa !== null);
  const subtotalFcfa = allHavePrices
    ? items.reduce(
        (sum, item) => sum + (item.product.priceFcfa ?? 0) * item.qty,
        0
      )
    : null;

  const whatsappDirectUrl = buildCartWhatsAppUrl(
    items.map((i) => ({
      productName: i.product.name,
      condition: i.condition,
      qty: i.qty,
    })),
    promo
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-6 border-b border-hairline">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze mb-2">
          Panier
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink">
          Ma sélection
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-ink-secondary">
          Ajustez les quantités ou l’état souhaité (Neuf / Occasion). Les tarifs
          du jour et la disponibilité sont confirmés avec vous sur WhatsApp.
        </p>
      </div>

      {storageWarning && (
        <div
          role="alert"
          className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900"
        >
          Le stockage local de votre navigateur est restreint : votre sélection
          reste disponible pendant cette session mais pourrait ne pas être
          conservée après fermeture de l’onglet.
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-10 rounded-panel border border-hairline bg-surface p-10 sm:p-16 text-center shadow-card">
          <div className="w-14 h-14 mx-auto rounded-full bg-subtle flex items-center justify-center text-ink-muted mb-5">
            <ShoppingBag className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-semibold text-ink">
            Votre sélection est vide
          </h2>
          <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
            Parcourez notre catalogue de smartphones, MacBook, iPad, consoles et
            accessoires pour préparer votre demande.
          </p>
          <Link
            href="/boutique"
            className="mt-6 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-cedar hover:bg-cedar-hover text-white text-sm font-semibold transition-colors"
          >
            <span>Explorer la boutique</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Liste des articles */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => {
              const key = `${item.id}::${item.condition}`;
              return (
                <article
                  key={key}
                  className="p-4 sm:p-5 rounded-card bg-surface border border-hairline shadow-card flex flex-col sm:flex-row gap-4 sm:items-center"
                >
                  <Link
                    href={`/produit/${item.product.id}`}
                    className="relative w-full sm:w-24 h-40 sm:h-24 shrink-0 rounded-xl bg-studio border border-hairline overflow-hidden"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 96px"
                      className="object-contain p-2"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bronze">
                      {item.product.brand} • {item.product.category}
                    </div>
                    <Link
                      href={`/produit/${item.product.id}`}
                      className="mt-0.5 block text-base font-semibold text-ink hover:text-cedar transition-colors truncate"
                    >
                      {item.product.name}
                    </Link>

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {/* Sélecteur état */}
                      <label className="inline-flex items-center gap-1.5 text-xs text-ink-secondary">
                        <span className="sr-only">
                          État pour {item.product.name}
                        </span>
                        <select
                          value={item.condition}
                          onChange={(e) =>
                            updateCondition(
                              item.id,
                              item.condition,
                              e.target.value as ProductCondition
                            )
                          }
                          className="h-9 px-2.5 rounded-lg bg-canvas border border-hairline text-xs font-medium text-ink"
                        >
                          {STORE_CONFIG.conditions.map((cond) => (
                            <option key={cond} value={cond}>
                              {cond}
                            </option>
                          ))}
                        </select>
                      </label>

                      {/* Contrôle quantité */}
                      <div
                        className="inline-flex items-center rounded-lg border border-hairline bg-canvas"
                        role="group"
                        aria-label={`Quantité pour ${item.product.name}`}
                      >
                        <button
                          type="button"
                          disabled={item.qty <= 1}
                          onClick={() =>
                            updateQty(item.id, item.condition, item.qty - 1)
                          }
                          aria-label={`Diminuer la quantité de ${item.product.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-ink disabled:opacity-35 disabled:cursor-not-allowed hover:bg-subtle rounded-l-lg transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-9 text-center text-sm font-semibold text-ink">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          disabled={item.qty >= 20}
                          onClick={() =>
                            updateQty(item.id, item.condition, item.qty + 1)
                          }
                          aria-label={`Augmenter la quantité de ${item.product.name}`}
                          className="w-9 h-9 inline-flex items-center justify-center text-ink disabled:opacity-35 disabled:cursor-not-allowed hover:bg-subtle rounded-r-lg transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id, item.condition)}
                        aria-label={`Retirer ${item.product.name} (${item.condition})`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline ml-auto sm:ml-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Retirer</span>
                      </button>
                    </div>
                  </div>

                  <div className="sm:text-right pt-3 sm:pt-0 border-t sm:border-t-0 border-hairline shrink-0">
                    <div className="text-xs font-semibold text-ink">
                      {formatPriceFcfa(item.product.priceFcfa)}
                    </div>
                    <div className="text-[11px] text-ink-muted mt-0.5">
                      Confirmé sur WhatsApp
                    </div>
                  </div>
                </article>
              );
            })}

            <div className="flex justify-between items-center pt-2">
              <Link
                href="/boutique"
                className="text-sm font-semibold text-cedar hover:underline"
              >
                ← Continuer mes achats
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-medium text-ink-muted hover:text-red-700 transition-colors"
              >
                Vider la sélection
              </button>
            </div>
          </div>

          {/* Récapitulatif */}
          <aside className="lg:col-span-4 rounded-panel bg-surface border border-hairline p-6 shadow-card space-y-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold text-ink">Récapitulatif</h2>

            <dl className="space-y-3 text-sm border-b border-hairline pb-4">
              <div className="flex justify-between">
                <dt className="text-ink-secondary">Articles sélectionnés</dt>
                <dd className="font-semibold text-ink">{totalCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-secondary">Total estimé</dt>
                <dd className="font-semibold text-ink">
                  {subtotalFcfa !== null
                    ? formatPriceFcfa(subtotalFcfa)
                    : "Sur demande"}
                </dd>
              </div>
            </dl>

            {/* Code promo */}
            <div>
              {promo ? (
                <div className="p-3 rounded-xl bg-cedar-soft border border-cedar/20 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-cedar font-semibold">
                    <Tag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {promo.code} ({promo.label})
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={removePromo}
                    className="text-red-700 hover:underline font-medium"
                  >
                    Retirer
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePromoSubmit} className="space-y-2">
                  <label
                    htmlFor="promo-code-input"
                    className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
                  >
                    Code promo (optionnel)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="promo-code-input"
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError("");
                      }}
                      placeholder="Ex: code boutique"
                      aria-invalid={Boolean(promoError)}
                      aria-describedby={promoError ? "promo-error" : undefined}
                      className="flex-1 min-w-0 h-10 px-3 rounded-lg bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted"
                    />
                    <button
                      type="submit"
                      className="h-10 px-3.5 rounded-lg border border-hairline bg-canvas hover:border-ink/30 text-xs font-semibold text-ink transition-colors"
                    >
                      Appliquer
                    </button>
                  </div>
                  {promoError && (
                    <p
                      id="promo-error"
                      role="alert"
                      className="text-xs text-red-700"
                    >
                      {promoError}
                    </p>
                  )}
                </form>
              )}
            </div>

            <div className="space-y-2.5 pt-2">
              <Link
                href="/commande"
                className="w-full inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-cedar hover:bg-cedar-hover text-white font-semibold text-sm transition-colors"
              >
                <span>Finaliser ma demande</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-hairline bg-canvas hover:border-whatsapp hover:text-whatsapp text-ink text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle
                  className="w-4 h-4 text-whatsapp shrink-0"
                  aria-hidden="true"
                />
                <span>Envoyer directement sur WhatsApp</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
