"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  CATEGORIES,
  type Product,
  type ProductCategory,
} from "@/data/catalog";
import { filterAndSortProducts, type SortMode } from "@/lib/search";
import { ProductCard } from "@/components/ProductCard";

interface BoutiqueClientProps {
  products: Product[];
  brands: string[];
}

const VALID_CATEGORIES = new Set<string>(CATEGORIES.map((c) => c.id));
const VALID_SORTS = new Set<string>([
  "featured",
  "name-asc",
  "name-desc",
  "brand-asc",
]);

export function BoutiqueClient({ products, brands }: BoutiqueClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") || "";
  const initialBrand = searchParams.get("brand") || "";
  const initialSearch = searchParams.get("search") || "";
  const initialSort = searchParams.get("sort") || "featured";

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState<ProductCategory | "">(
    VALID_CATEGORIES.has(initialCategory)
      ? (initialCategory as ProductCategory)
      : ""
  );
  const [brand, setBrand] = useState(initialBrand);
  const [sort, setSort] = useState<SortMode>(
    VALID_SORTS.has(initialSort) ? (initialSort as SortMode) : "featured"
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filterTriggerRef = useRef<HTMLButtonElement>(null);
  const closeFilterBtnRef = useRef<HTMLButtonElement>(null);

  // Resynchroniser si la navigation modifie les query params (ex: clic sur un lien catégorie dans le footer/navbar)
  useEffect(() => {
    const urlCat = searchParams.get("category") || "";
    const urlBrand = searchParams.get("brand") || "";
    const urlSearch = searchParams.get("search") || "";
    const urlSort = searchParams.get("sort") || "featured";

    setCategory(
      VALID_CATEGORIES.has(urlCat) ? (urlCat as ProductCategory) : ""
    );
    setBrand(urlBrand);
    setSearch(urlSearch);
    setSort(VALID_SORTS.has(urlSort) ? (urlSort as SortMode) : "featured");
  }, [searchParams]);

  // Synchroniser l'URL proprement
  const syncUrl = (next: {
    search: string;
    category: ProductCategory | "";
    brand: string;
    sort: SortMode;
  }) => {
    const params = new URLSearchParams();
    if (next.search.trim()) params.set("search", next.search.trim());
    if (next.category) params.set("category", next.category);
    if (next.brand) params.set("brand", next.brand);
    if (next.sort && next.sort !== "featured") params.set("sort", next.sort);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleCategoryChange = (nextCategory: ProductCategory | "") => {
    setCategory(nextCategory);
    syncUrl({ search, category: nextCategory, brand, sort });
  };

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    syncUrl({ search, category, brand: nextBrand, sort });
  };

  const handleSortChange = (nextSort: SortMode) => {
    setSort(nextSort);
    syncUrl({ search, category, brand, sort: nextSort });
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    syncUrl({ search: value, category, brand, sort });
  };

  const clearAllFilters = () => {
    setSearch("");
    setCategory("");
    setBrand("");
    setSort("featured");
    router.replace(pathname, { scroll: false });
  };

  const closeMobileFilters = () => {
    setMobileFilterOpen(false);
    window.setTimeout(() => {
      filterTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!mobileFilterOpen) return;
    closeFilterBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMobileFilters();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileFilterOpen]);

  const filtered = useMemo(
    () => filterAndSortProducts(products, { search, category, brand, sort }),
    [products, search, category, brand, sort]
  );

  const activeFilterCount =
    (category ? 1 : 0) + (brand ? 1 : 0) + (search.trim() ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* En-tête de page */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze mb-2">
            Catalogue
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink">
            {category
              ? CATEGORIES.find((c) => c.id === category)?.label || category
              : "Boutique"}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-ink-secondary">
            Recherchez par modèle, marque ou capacité. Tous les prix sont
            confirmés sur demande selon l’état choisi.
          </p>
        </div>

        {/* Barre de recherche principale */}
        <div className="w-full lg:w-80">
          <label htmlFor="boutique-search" className="sr-only">
            Rechercher un produit dans la boutique
          </label>
          <div className="relative">
            <input
              id="boutique-search"
              type="search"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Rechercher iPhone, MacBook, PS5…"
              className="w-full h-11 pl-10 pr-9 rounded-xl bg-surface border border-hairline text-sm text-ink placeholder:text-ink-muted focus:border-cedar transition-colors"
            />
            <Search
              className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            {search && (
              <button
                type="button"
                onClick={() => handleSearchChange("")}
                aria-label="Effacer la recherche"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-ink"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Barre de filtres desktop + déclencheur mobile */}
      <div className="py-6 space-y-4">
        {/* Catégories pills (scroll horizontal fluide sur mobile, wrap sur desktop) */}
        <div
          role="group"
          aria-label="Filtrer par catégorie"
          className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1"
        >
          <button
            type="button"
            onClick={() => handleCategoryChange("")}
            aria-pressed={category === ""}
            className={`shrink-0 h-9 px-4 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
              category === ""
                ? "bg-obsidian text-white border-obsidian"
                : "bg-surface text-ink-secondary border-hairline hover:border-ink/30 hover:text-ink"
            }`}
          >
            Tous ({products.length})
          </button>

          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.id).length;
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryChange(cat.id)}
                aria-pressed={active}
                className={`shrink-0 h-9 px-4 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                  active
                    ? "bg-obsidian text-white border-obsidian"
                    : "bg-surface text-ink-secondary border-hairline hover:border-ink/30 hover:text-ink"
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Ligne secondaire : compteur, filtre marque, tri et bouton filtres mobile */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p
              aria-live="polite"
              className="text-sm text-ink-secondary font-medium"
            >
              {filtered.length} produit{filtered.length > 1 ? "s" : ""}
            </p>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-semibold text-cedar hover:underline"
              >
                Réinitialiser ({activeFilterCount})
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            {/* Bouton filtres mobile */}
            <button
              ref={filterTriggerRef}
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              aria-expanded={mobileFilterOpen}
              aria-controls="mobile-filters-sheet"
              className="sm:hidden inline-flex items-center gap-2 h-10 px-3.5 rounded-xl bg-surface border border-hairline text-xs font-semibold text-ink"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              <span>Marque &amp; Tri</span>
            </button>

            {/* Marque desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <label htmlFor="brand-filter" className="text-xs text-ink-muted">
                Marque
              </label>
              <select
                id="brand-filter"
                value={brand}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="h-10 px-3 rounded-xl bg-surface border border-hairline text-sm text-ink"
              >
                <option value="">Toutes les marques</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* Tri desktop */}
            <div className="hidden sm:flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-ink-muted">
                Trier
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => handleSortChange(e.target.value as SortMode)}
                className="h-10 px-3 rounded-xl bg-surface border border-hairline text-sm text-ink"
              >
                <option value="featured">Sélection mise en avant</option>
                <option value="name-asc">Nom A → Z</option>
                <option value="name-desc">Nom Z → A</option>
                <option value="brand-asc">Par marque</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Grille produits ou état vide */}
      {filtered.length === 0 ? (
        <div className="my-8 rounded-panel border border-hairline bg-surface p-10 sm:p-14 text-center">
          <h2 className="text-lg font-semibold text-ink">
            Aucun produit ne correspond à votre recherche
          </h2>
          <p className="mt-2 text-sm text-ink-secondary max-w-md mx-auto">
            Essayez un autre mot-clé ou réinitialisez les filtres actifs pour
            parcourir l’ensemble du catalogue.
          </p>
          <button
            type="button"
            onClick={clearAllFilters}
            className="mt-6 inline-flex items-center justify-center h-11 px-5 rounded-xl bg-cedar hover:bg-cedar-hover text-white text-sm font-semibold transition-colors"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
          {filtered.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={index < 4}
            />
          ))}
        </div>
      )}

      {/* Panneau filtres mobile accessible */}
      {mobileFilterOpen && (
        <div
          id="mobile-filters-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Filtres de la boutique"
          className="fixed inset-0 z-50 flex items-end bg-black/50 sm:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMobileFilters();
          }}
        >
          <div className="w-full bg-canvas rounded-t-2xl border-t border-hairline p-5 space-y-5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-hairline">
              <h2 className="text-base font-semibold text-ink">
                Filtrer et trier
              </h2>
              <button
                ref={closeFilterBtnRef}
                type="button"
                onClick={closeMobileFilters}
                aria-label="Fermer les filtres"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full border border-hairline bg-surface text-ink"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="mobile-brand-filter"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
              >
                Marque
              </label>
              <select
                id="mobile-brand-filter"
                value={brand}
                onChange={(e) => handleBrandChange(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-surface border border-hairline text-sm text-ink"
              >
                <option value="">Toutes les marques</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="mobile-sort-select"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-ink-secondary"
              >
                Trier par
              </label>
              <select
                id="mobile-sort-select"
                value={sort}
                onChange={(e) => handleSortChange(e.target.value as SortMode)}
                className="w-full h-11 px-3.5 rounded-xl bg-surface border border-hairline text-sm text-ink"
              >
                <option value="featured">Sélection mise en avant</option>
                <option value="name-asc">Nom A → Z</option>
                <option value="name-desc">Nom Z → A</option>
                <option value="brand-asc">Par marque</option>
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  clearAllFilters();
                  closeMobileFilters();
                }}
                className="flex-1 h-11 rounded-xl border border-hairline bg-surface text-sm font-semibold text-ink"
              >
                Réinitialiser
              </button>
              <button
                type="button"
                onClick={closeMobileFilters}
                className="flex-1 h-11 rounded-xl bg-cedar text-white text-sm font-semibold"
              >
                Voir ({filtered.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
