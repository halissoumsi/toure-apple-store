import type { MetadataRoute } from "next";
import { STORE_CONFIG } from "@/data/store";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/panier", "/commande"],
      },
    ],
    ...(STORE_CONFIG.siteUrl
      ? { sitemap: `${STORE_CONFIG.siteUrl}/sitemap.xml` }
      : {}),
  };
}
