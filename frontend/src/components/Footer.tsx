import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, MessageCircle } from "lucide-react";
import { STORE_CONFIG } from "@/data/store";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-obsidian text-ink-ondark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Marque */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/brand/logo.webp"
                alt="Touré Apple Store"
                width={40}
                height={40}
                className="w-10 h-10 object-contain brightness-0 invert"
              />
              <div>
                <div className="text-lg font-semibold tracking-tight text-white">
                  Touré Apple Store
                </div>
                <div className="text-xs tracking-[0.14em] uppercase text-neutral-400">
                  Cotonou, Bénin
                </div>
              </div>
            </Link>
            <p className="text-sm text-neutral-300 leading-relaxed max-w-sm">
              Boutique spécialisée en smartphones, ordinateurs Apple, consoles
              et accessoires à Cotonou. Tarifs, disponibilités et livraison au
              Bénin confirmés directement avec notre équipe.
            </p>
          </div>

          {/* Catalogue */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-4">
              Catalogue
            </h2>
            <ul className="space-y-2.5 text-sm text-neutral-300">
              <li>
                <Link
                  href="/boutique"
                  className="hover:text-white transition-colors"
                >
                  Tous les produits
                </Link>
              </li>
              <li>
                <Link
                  href="/boutique?category=Smartphone"
                  className="hover:text-white transition-colors"
                >
                  Smartphones
                </Link>
              </li>
              <li>
                <Link
                  href="/boutique?category=Ordinateur"
                  className="hover:text-white transition-colors"
                >
                  MacBook &amp; iPad
                </Link>
              </li>
              <li>
                <Link
                  href="/boutique?category=Console"
                  className="hover:text-white transition-colors"
                >
                  Consoles
                </Link>
              </li>
              <li>
                <Link
                  href="/boutique?category=Accessoire"
                  className="hover:text-white transition-colors"
                >
                  Audio &amp; Accessoires
                </Link>
              </li>
            </ul>
          </div>

          {/* Boutique & Contact */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-neutral-400 mb-4">
              Informations pratiques
            </h2>
            <ul className="space-y-3 text-sm text-neutral-300">
              <li>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-emerald-300 hover:text-emerald-200 font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp : {STORE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 shrink-0 mt-0.5 text-neutral-400"
                  aria-hidden="true"
                />
                <span>{STORE_CONFIG.location}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 shrink-0 mt-0.5 text-neutral-400"
                  aria-hidden="true"
                />
                <span>
                  {STORE_CONFIG.hoursLabel} • {STORE_CONFIG.hoursRange}
                </span>
              </li>
            </ul>

            <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-400">
              <Link href="/a-propos" className="hover:text-white transition-colors">
                À propos
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
              <Link href="/panier" className="hover:text-white transition-colors">
                Ma sélection
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} {STORE_CONFIG.brandName}. Tous droits réservés.</p>
          <p>
            Paiement accepté : MTN Mobile Money, Moov Money ou espèces •{" "}
            {STORE_CONFIG.deliveryCoverage}
          </p>
        </div>
      </div>
    </footer>
  );
}
