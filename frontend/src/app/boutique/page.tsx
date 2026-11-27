import React, { Suspense } from "react";
import type { Metadata } from "next";
import { fetchCatalogProducts } from "@/lib/api/repository";
import { getAllBrands } from "@/data/catalog";
import { BoutiqueClient } from "@/components/BoutiqueClient";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Explorez le catalogue Touré Apple Store : iPhone, Samsung Galaxy, Google Pixel, Tecno, MacBook, iPad, PlayStation et accessoires à Cotonou.",
};

export default async function BoutiquePage() {
  const products = await fetchCatalogProducts();
  const brands = getAllBrands();

  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="h-8 w-48 bg-subtle rounded-lg mb-4" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 rounded-card bg-surface border border-hairline"
              />
            ))}
          </div>
        </div>
      }
    >
      <BoutiqueClient products={products} brands={brands} />
    </Suspense>
  );
}
