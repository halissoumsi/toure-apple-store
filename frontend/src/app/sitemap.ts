import type { MetadataRoute } from "next";
import { CATALOG_PRODUCTS } from "@/data/catalog";
import { STORE_CONFIG } from "@/data/store";

export default function sitemap(): MetadataRoute.Sitemap {
  // Si le domaine final n'est pas encore renseigné dans NEXT_PUBLIC_SITE_URL,
  // ne pas inventer un faux domaine dans le sitemap.
  if (!STORE_CONFIG.siteUrl) {
    return [];
  }

  const base = STORE_CONFIG.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/boutique`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/a-propos`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const productRoutes: MetadataRoute.Sitemap = CATALOG_PRODUCTS.map((p) => ({
    url: `${base}/produit/${p.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...productRoutes];
}
