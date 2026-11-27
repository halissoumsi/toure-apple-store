"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { STORE_CONFIG } from "@/data/store";
import { useCart } from "@/context/CartContext";
import { submitOrderRequest } from "@/lib/api/repository";
import {
  buildOrderWhatsAppMessage,
  buildWhatsAppUrl,
  isValidBeninPhone,
} from "@/lib/whatsapp";

interface FieldErrors {
  fullName?: string;
  phone?: string;
  address?: string;
}

export function CheckoutClient() {
  const { items, totalCount, promo, hydrated, clearCart, notify } = useCart();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("+229 ");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState<string>(STORE_CONFIG.paymentOptions[0]);
  const [deliveryTime, setDeliveryTime] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    whatsappUrl: string;
    orderReference?: string;
    apiWarning?: string;
  } | null>(null);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Veuillez indiquer votre nom complet.";
    }
    if (!isValidBeninPhone(phone)) {
      next.phone =
        "Entrez un numéro béninois valide (8 ou 10 chiffres, avec ou sans +229).";
    }
    if (address.trim().length < 4) {
      next.address = "Veuillez préciser le quartier et la ville de livraison.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      notify("Veuillez corriger les champs indiqués.", "error");
      return;
    }

    setSubmitting(true);

    const payload = {
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      payment,
      deliveryTime: deliveryTime.trim(),
      note: note.trim(),
      items: items.map((i) => ({
        productName: i.product.name,
        condition: i.condition,
        qty: i.qty,
      })),
      promo,
    };

    const whatsappMessage = buildOrderWhatsAppMessage(payload);
    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    // En V2 (si NEXT_PUBLIC_API_URL est configuré), enregistrement serveur avant confirmation
    const apiResult = await submitOrderRequest(payload);
    setSubmitting(false);

    if (apiResult.mode === "whatsapp" || apiResult.orderReference) {
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    }

    setConfirmation({
      whatsappUrl,
      orderReference: apiResult.orderReference,
      apiWarning: apiResult.error,
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-6 border-b border-hairline">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze mb-2">
          Finalisation
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink">
          Finaliser ma demande
        </h1>
        <p className="mt-1.5 text-sm sm:text-base text-ink-secondary max-w-2xl">
          Complétez vos coordonnées ci-dessous. Votre demande pré-remplie est
          transmise à notre équipe sur WhatsApp pour confirmer le tarif exact,
          la disponibilité et la livraison.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 rounded-panel bg-surface border border-hairline p-6 sm:p-8 shadow-card space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="checkout-name"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
              >
                Nom complet *
              </label>
              <input
                id="checkout-name"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                }}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "err-name" : undefined}
                placeholder="Ex : Moussa Touré"
                className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar"
              />
              {errors.fullName && (
                <p id="err-name" role="alert" className="mt-1 text-xs text-red-700">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
              >
                Téléphone (WhatsApp) *
              </label>
              <input
                id="checkout-phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "err-phone" : undefined}
                placeholder="+229 01 XX XX XX XX"
                className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar"
              />
              {errors.phone && (
                <p id="err-phone" role="alert" className="mt-1 text-xs text-red-700">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="checkout-address"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
            >
              Adresse de livraison *
            </label>
            <input
              id="checkout-address"
              type="text"
              required
              autoComplete="street-address"
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (errors.address) setErrors((p) => ({ ...p, address: undefined }));
              }}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "err-address" : undefined}
              placeholder="Quartier, repère, ville (ex : Haie Vive, Cotonou)"
              className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar"
            />
            {errors.address && (
              <p id="err-address" role="alert" className="mt-1 text-xs text-red-700">
                {errors.address}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="checkout-payment"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
              >
                Mode de règlement souhaité
              </label>
              <select
                id="checkout-payment"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink focus:border-cedar"
              >
                {STORE_CONFIG.paymentOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="checkout-slot"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
              >
                Créneau souhaité (optionnel)
              </label>
              <input
                id="checkout-slot"
                type="text"
                value={deliveryTime}
                onChange={(e) => setDeliveryTime(e.target.value)}
                placeholder="Ex : Demain après 16h"
                className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="checkout-note"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
            >
              Précisions (couleur, capacité, question)
            </label>
            <textarea
              id="checkout-note"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ex : Couleur Titane Naturel souhaitée si disponible…"
              className="w-full p-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar resize-y"
            />
          </div>

          <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-canvas border border-hairline text-xs text-ink-secondary">
            <ShieldCheck
              className="w-4 h-4 text-cedar shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>
              Aucun paiement ni donnée de carte bancaire n’est demandé sur ce
              formulaire. Le règlement intervient uniquement après confirmation
              directe avec Touré Apple Store.
            </span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-whatsapp hover:bg-whatsapp-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>
              {submitting
                ? "Préparation en cours…"
                : "Envoyer ma demande sur WhatsApp"}
            </span>
          </button>
        </form>

        {/* Récapitulatif de commande visible avant envoi */}
        <aside className="lg:col-span-5 rounded-panel bg-surface border border-hairline p-6 shadow-card space-y-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-hairline">
            <h2 className="text-base font-semibold text-ink">
              Récapitulatif ({hydrated ? totalCount : 0})
            </h2>
            <Link
              href="/panier"
              className="text-xs font-semibold text-cedar hover:underline"
            >
              Modifier
            </Link>
          </div>

          {!hydrated ? (
            <div className="h-24 rounded-xl bg-subtle" />
          ) : items.length === 0 ? (
            <div className="text-sm text-ink-secondary space-y-2">
              <p>
                Aucun produit dans votre sélection pour l’instant. Vous pouvez
                envoyer le formulaire pour demander un conseil, ou parcourir la
                boutique.
              </p>
              <Link
                href="/boutique"
                className="inline-block text-xs font-semibold text-cedar hover:underline"
              >
                Ajouter des produits →
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {items.map((item) => (
                <li
                  key={`${item.id}::${item.condition}`}
                  className="py-3 first:pt-0 last:pb-0 flex items-center gap-3"
                >
                  <div className="relative w-14 h-14 rounded-lg bg-studio border border-hairline overflow-hidden shrink-0">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      sizes="56px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-ink truncate">
                      {item.product.name}
                    </div>
                    <div className="text-xs text-ink-muted">
                      {item.condition} • Qté : {item.qty}
                    </div>
                  </div>
                  <div className="text-xs font-medium text-ink-secondary shrink-0">
                    Sur demande
                  </div>
                </li>
              ))}
            </ul>
          )}

          {promo && (
            <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs">
              <span className="text-ink-secondary">Code promo mentionné</span>
              <span className="font-semibold text-cedar">
                {promo.code} ({promo.label})
              </span>
            </div>
          )}
        </aside>
      </div>

      {/* Modale de confirmation explicite */}
      {confirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-confirm-title"
          className="fixed inset-0 z-50 bg-obsidian/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-panel bg-surface border border-hairline p-6 sm:p-8 shadow-cardHover space-y-5 text-center">
            <div className="w-12 h-12 mx-auto rounded-full bg-cedar-soft text-cedar flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>

            <div>
              <h2
                id="order-confirm-title"
                className="text-xl font-semibold text-ink"
              >
                Demande prête sur WhatsApp
              </h2>
              {confirmation.orderReference && (
                <p className="mt-1 text-xs font-semibold text-cedar">
                  Référence enregistrée : {confirmation.orderReference}
                </p>
              )}
              <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                {confirmation.apiWarning ||
                  "Votre message récapitulatif a été préparé. Confirmez son envoi dans WhatsApp pour que notre équipe vous réponde."}
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ouvrir WhatsApp</span>
              </a>

              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setConfirmation(null);
                    notify("Votre sélection a été vidée.", "info");
                  }}
                  className="w-full h-11 px-4 rounded-xl bg-cedar hover:bg-cedar-hover text-white font-semibold text-sm transition-colors"
                >
                  J’ai bien envoyé — vider mon panier
                </button>
              )}

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="w-full h-11 px-4 rounded-xl border border-hairline bg-canvas text-ink text-sm font-medium hover:border-ink/30 transition-colors"
              >
                Revenir au formulaire
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
