import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Clock, Wallet } from "lucide-react";
import { CATALOG_PRODUCTS, CATEGORIES } from "@/data/catalog";
import { STORE_CONFIG } from "@/data/store";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez Touré Apple Store à Cotonou : smartphones, ordinateurs Apple, consoles et accessoires avec accompagnement direct et livraison au Bénin.",
};

export default function AProposPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      {/* Introduction éditoriale */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
            {STORE_CONFIG.location}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-ink">
            Une boutique tech claire, locale et{" "}
            <span className="font-serif italic font-normal text-cedar">
              directement joignable
            </span>{" "}
            à Cotonou.
          </h1>
          <div className="space-y-4 text-base text-ink-secondary leading-relaxed max-w-2xl">
            <p>
              {STORE_CONFIG.brandName} accompagne les particuliers, étudiants et
              professionnels au Bénin dans le choix de leurs smartphones,
              MacBook, iPad, consoles et accessoires audio.
            </p>
            <p>
              Plutôt que d’afficher des disponibilités approximatives, nous
              privilégions l’échange direct : vous composez votre sélection en
              précisant l’état souhaité (Neuf ou Occasion) et nous vous
              confirmons le tarif du jour ainsi que les modalités de remise ou
              de livraison.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/boutique"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-cedar hover:bg-cedar-hover text-white text-sm font-semibold transition-colors"
            >
              <span>Parcourir le catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-hairline bg-surface hover:border-whatsapp hover:text-whatsapp text-ink text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-whatsapp" aria-hidden="true" />
              <span>Nous écrire sur WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] rounded-panel overflow-hidden border border-hairline bg-studio shadow-card">
            <Image
              src="/images/editorial/accessories-editorial.webp"
              alt="Composition d'accessoires audio et montre sur pierre travertin"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Repères factuels vérifiables (aucun chiffre inventé) */}
      <section aria-labelledby="facts-heading" className="pt-10 border-t border-hairline">
        <h2
          id="facts-heading"
          className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink mb-6"
        >
          Nos engagements concrets
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-card bg-surface border border-hairline shadow-card space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
              Catalogue structuré
            </div>
            <h3 className="text-lg font-semibold text-ink">
              {CATALOG_PRODUCTS.length} modèles répartis en {CATEGORIES.length} univers
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Smartphones (Apple, Samsung, Google, Tecno, Infinix), ordinateurs
              &amp; iPad, consoles PlayStation &amp; Nintendo, ainsi que les
              accessoires essentiels.
            </p>
          </div>

          <div className="p-6 rounded-card bg-surface border border-hairline shadow-card space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
              Transparence avant achat
            </div>
            <h3 className="text-lg font-semibold text-ink">
              Neuf ou Occasion clairement distingués
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Vous indiquez votre préférence dès la fiche produit. Nous
              confirmerons avec vous les caractéristiques exactes et les
              conditions applicables avant toute validation.
            </p>
          </div>

          <div className="p-6 rounded-card bg-surface border border-hairline shadow-card space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-[0.14em] text-bronze">
              Proximité Bénin
            </div>
            <h3 className="text-lg font-semibold text-ink">
              Basé à Cotonou, livraison nationale
            </h3>
            <p className="text-sm text-ink-secondary leading-relaxed">
              Remise à Cotonou ou organisation d’une expédition partout au Bénin
              avec règlement par MTN Mobile Money, Moov Money ou espèces.
            </p>
          </div>
        </div>
      </section>

      {/* Encart infos pratiques */}
      <section className="rounded-panel bg-obsidian text-ink-ondark p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-neutral-400">
              Adresse
            </div>
            <div className="mt-1 text-sm font-medium text-white">
              {STORE_CONFIG.location}
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-neutral-400">
              Horaires
            </div>
            <div className="mt-1 text-sm font-medium text-white">
              {STORE_CONFIG.hoursLabel} • {STORE_CONFIG.hoursRange}
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Wallet className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-xs uppercase tracking-[0.14em] text-neutral-400">
              Règlement accepté
            </div>
            <div className="mt-1 text-sm font-medium text-white">
              MTN Mobile Money, Moov Money, espèces
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
