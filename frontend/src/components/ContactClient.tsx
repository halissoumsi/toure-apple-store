"use client";

import React, { useState } from "react";
import { Clock, MapPin, MessageCircle, Wallet } from "lucide-react";
import { STORE_CONFIG } from "@/data/store";
import { useCart } from "@/context/CartContext";
import {
  buildContactWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  isValidBeninPhone,
} from "@/lib/whatsapp";

export function ContactClient() {
  const { notify } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+229 ");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    message?: string;
  }>({});

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; message?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = "Veuillez indiquer votre nom.";
    }
    if (!isValidBeninPhone(phone)) {
      nextErrors.phone =
        "Entrez un numéro béninois valide (8 ou 10 chiffres, avec ou sans +229).";
    }
    if (message.trim().length < 5) {
      nextErrors.message = "Veuillez préciser votre question ou le modèle recherché.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notify("Veuillez vérifier les champs du formulaire.", "error");
      return;
    }

    const url = buildContactWhatsAppUrl({ name, phone, message });
    window.open(url, "_blank", "noopener,noreferrer");
    notify("Votre message a été préparé dans WhatsApp.", "success");
    setName("");
    setPhone("+229 ");
    setMessage("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="max-w-2xl pb-8 border-b border-hairline">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze mb-2">
          Contact direct
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-ink">
          Parlons de votre besoin
        </h1>
        <p className="mt-2.5 text-base text-ink-secondary leading-relaxed">
          Une question sur un modèle, un tarif du jour, l’état d’un appareil ou
          une livraison hors Cotonou ? Écrivez-nous directement.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Coordonnées vérifiées */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-card bg-surface border border-hairline shadow-card space-y-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
                WhatsApp (canal principal)
              </div>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-2 text-2xl font-semibold text-ink hover:text-cedar transition-colors"
              >
                <span>{STORE_CONFIG.whatsappDisplay}</span>
              </a>
              <p className="mt-1 text-xs text-ink-muted">
                Cliquez sur le numéro pour démarrer une discussion.
              </p>
            </div>

            <div className="pt-4 border-t border-hairline space-y-4 text-sm text-ink-secondary">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cedar shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-ink">Localisation</div>
                  <div>{STORE_CONFIG.location}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-cedar shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-ink">Horaires d’accueil</div>
                  <div>
                    {STORE_CONFIG.hoursLabel} • {STORE_CONFIG.hoursRange}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Wallet className="w-4 h-4 text-cedar shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="font-semibold text-ink">Paiement accepté</div>
                  <div>MTN Mobile Money, Moov Money ou espèces.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 rounded-panel bg-surface border border-hairline shadow-card space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
                >
                  Votre nom *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-err-name" : undefined}
                  placeholder="Ex : Jean D."
                  className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar"
                />
                {errors.name && (
                  <p
                    id="contact-err-name"
                    role="alert"
                    className="mt-1 text-xs text-red-700"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
                >
                  Votre téléphone *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "contact-err-phone" : undefined}
                  placeholder="+229 01 XX XX XX XX"
                  className="w-full h-11 px-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar"
                />
                {errors.phone && (
                  <p
                    id="contact-err-phone"
                    role="alert"
                    className="mt-1 text-xs text-red-700"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary mb-1.5"
              >
                Votre message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message)
                    setErrors((p) => ({ ...p, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-err-msg" : undefined
                }
                placeholder="Précisez le modèle, l’état souhaité (Neuf ou Occasion) ou votre question…"
                className="w-full p-3.5 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar resize-y"
              />
              {errors.message && (
                <p
                  id="contact-err-msg"
                  role="alert"
                  className="mt-1 text-xs text-red-700"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 h-12 px-6 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Envoyer sur WhatsApp</span>
            </button>

            <p className="text-xs text-center text-ink-muted">
              Votre message s’ouvre pré-rempli dans WhatsApp afin de faciliter
              l’échange.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
