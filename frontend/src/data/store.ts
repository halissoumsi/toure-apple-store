export type ProductCondition = "Neuf" | "Occasion";

export interface PromoCodeConfig {
  code: string;
  type: "percent" | "fixed";
  value: number;
  label: string;
}

export const STORE_CONFIG = {
  brandName: "Touré Apple Store",
  tagline: "Smartphones, MacBook, consoles et accessoires à Cotonou",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    "22966982856",
  whatsappDisplay: "+229 66 98 28 56",
  location: "Cotonou, Littoral, Bénin",
  deliveryCoverage: "Cotonou et partout au Bénin",
  hoursLabel: "Lundi – Dimanche",
  hoursRange: "08:00 – 22:00",
  paymentOptions: [
    "MTN Mobile Money / Moov Money",
    "Espèces à la boutique ou à la livraison",
  ] as const,
  conditions: ["Neuf", "Occasion"] as const satisfies readonly ProductCondition[],
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, ""),
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, ""),
} as const;

/**
 * Codes promo repris du projet source initial (assets/js/products.js).
 * À confirmer ou ajuster par le propriétaire avant déploiement définitif.
 */
export const PROMO_CODES: Record<string, PromoCodeConfig> = {
  DMT66: { code: "DMT66", type: "percent", value: 10, label: "10% de réduction" },
  MISAB: { code: "MISAB", type: "percent", value: 15, label: "15% de réduction" },
  MOUSSA99: { code: "MOUSSA99", type: "fixed", value: 5000, label: "-5 000 FCFA" },
};
