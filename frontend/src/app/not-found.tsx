import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze">
        Page introuvable
      </p>
      <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink">
        Ce produit ou cette page n’existe pas.
      </h1>
      <p className="mt-3 text-sm sm:text-base text-ink-secondary">
        Le lien a peut-être été modifié ou le modèle n’est plus référencé dans
        le catalogue actuel.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
        <Link
          href="/boutique"
          className="inline-flex items-center justify-center h-11 px-6 rounded-xl bg-cedar hover:bg-cedar-hover text-white text-sm font-semibold transition-colors"
        >
          Parcourir la boutique
        </Link>
        <Link
          href="/"
          className="inline-flex items-center justify-center h-11 px-6 rounded-xl border border-hairline bg-surface hover:border-ink/30 text-ink text-sm font-semibold transition-colors"
        >
          Retour à l’accueil
        </Link>
      </div>
    </div>
  );
}
