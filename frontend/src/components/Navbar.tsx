"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, X, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { STORE_CONFIG } from "@/data/store";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/boutique", label: "Boutique" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalCount, hydrated } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/boutique") {
      return pathname.startsWith("/boutique") || pathname.startsWith("/produit");
    }
    return pathname.startsWith(href);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    window.setTimeout(() => {
      triggerBtnRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = searchValue.trim();
    setMenuOpen(false);
    if (q) {
      router.push(`/boutique?search=${encodeURIComponent(q)}`);
    } else {
      router.push("/boutique");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Identité de marque */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 group"
          aria-label={`${STORE_CONFIG.brandName} — Retour à l'accueil`}
        >
          <Image
            src="/images/brand/logo.webp"
            alt="Logo Touré Apple Store"
            width={40}
            height={40}
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
            priority
          />
          <div className="flex flex-col leading-none">
            <span className="text-base sm:text-[17px] font-semibold tracking-tight text-ink">
              Touré{" "}
              <span className="font-normal text-cedar">Apple Store</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-ink-muted mt-0.5 hidden sm:block">
              Cotonou • Bénin
            </span>
          </div>
        </Link>

        {/* Navigation Desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-cedar"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {link.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-cedar rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Recherche rapide desktop */}
          <form
            onSubmit={handleSearchSubmit}
            role="search"
            className="hidden lg:block relative w-60 xl:w-64"
          >
            <label htmlFor="desktop-nav-search" className="sr-only">
              Rechercher un produit
            </label>
            <input
              id="desktop-nav-search"
              type="search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="iPhone, MacBook, PS5…"
              className="w-full h-10 pl-9 pr-3.5 rounded-full bg-surface border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar transition-colors"
            />
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
          </form>

          {/* Panier */}
          <Link
            href="/panier"
            aria-label={`Ma sélection (${hydrated ? totalCount : 0} article${
              totalCount > 1 ? "s" : ""
            })`}
            className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
              pathname.startsWith("/panier") || pathname.startsWith("/commande")
                ? "bg-cedar text-white border-cedar"
                : "bg-surface text-ink border-hairline hover:border-ink/30"
            }`}
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            {hydrated && totalCount > 0 && (
              <span
                aria-live="polite"
                className="absolute -top-1 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-cedar text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-canvas"
              >
                {totalCount}
              </span>
            )}
          </Link>

          {/* Bouton Menu Mobile */}
          <button
            ref={triggerBtnRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Ouvrir le menu de navigation"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-hairline text-ink hover:border-ink/30 transition-colors"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran accessible */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation mobile"
          className="fixed inset-0 z-50 bg-canvas flex flex-col p-5 sm:p-6 overflow-y-auto"
        >
          <div className="flex items-center justify-between pb-5 border-b border-hairline">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2.5"
            >
              <Image
                src="/images/brand/logo.webp"
                alt=""
                width={34}
                height={34}
                className="w-8 h-8 object-contain"
              />
              <span className="font-semibold text-base text-ink">
                Touré <span className="font-normal text-cedar">Apple Store</span>
              </span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMenu}
              aria-label="Fermer le menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-hairline bg-surface text-ink"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} role="search" className="mt-5">
            <label htmlFor="mobile-nav-search" className="sr-only">
              Rechercher un produit
            </label>
            <div className="relative">
              <input
                id="mobile-nav-search"
                type="search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Rechercher un appareil…"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface border border-hairline text-sm text-ink placeholder:text-ink-muted"
              />
              <Search
                className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
            </div>
          </form>

          <nav
            aria-label="Navigation mobile"
            className="mt-6 flex flex-col divide-y divide-hairline"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`py-4 text-lg font-medium flex items-center justify-between ${
                    active ? "text-cedar" : "text-ink"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="text-xs uppercase tracking-widest text-cedar font-semibold">
                      Actif
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/panier"
              onClick={() => setMenuOpen(false)}
              className="py-4 text-lg font-medium flex items-center justify-between text-ink"
            >
              <span>Ma sélection</span>
              <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] px-2 rounded-full bg-cedar text-white text-xs font-semibold">
                {hydrated ? totalCount : 0}
              </span>
            </Link>
          </nav>

          <div className="mt-auto pt-6 border-t border-hairline space-y-3">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-12 rounded-xl bg-whatsapp hover:bg-whatsapp-hover text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Discuter sur WhatsApp
            </a>
            <p className="text-xs text-center text-ink-muted">
              {STORE_CONFIG.location} • {STORE_CONFIG.hoursLabel}{" "}
              {STORE_CONFIG.hoursRange}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
