import type { Product, ProductCategory } from "@/data/catalog";

export type SortMode = "featured" | "name-asc" | "name-desc" | "brand-asc";

export interface CatalogFilterParams {
  search?: string;
  category?: ProductCategory | "";
  brand?: string;
  sort?: SortMode;
}

/**
 * Normalise une chaîne pour une recherche tolérante :
 * insensible à la casse, aux accents, aux apostrophes typographiques et aux espaces multiples.
 */
export function normalizeText(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function filterAndSortProducts(
  items: Product[],
  params: CatalogFilterParams
): Product[] {
  let result = items.slice();

  if (params.category) {
    result = result.filter((p) => p.category === params.category);
  }

  if (params.brand) {
    const normalizedBrand = normalizeText(params.brand);
    result = result.filter((p) => normalizeText(p.brand) === normalizedBrand);
  }

  if (params.search && params.search.trim().length > 0) {
    const tokens = normalizeText(params.search).split(" ").filter(Boolean);
    result = result.filter((product) => {
      const haystack = normalizeText(
        [
          product.name,
          product.brand,
          product.category,
          product.description,
          ...product.specs,
        ].join(" ")
      );
      return tokens.every((token) => haystack.includes(token));
    });
  }

  const sortMode = params.sort || "featured";
  if (sortMode === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name, "fr"));
  } else if (sortMode === "name-desc") {
    result.sort((a, b) => b.name.localeCompare(a.name, "fr"));
  } else if (sortMode === "brand-asc") {
    result.sort(
      (a, b) =>
        a.brand.localeCompare(b.brand, "fr") ||
        a.name.localeCompare(b.name, "fr")
    );
  } else {
    result.sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        a.name.localeCompare(b.name, "fr")
    );
  }

  return result;
}
