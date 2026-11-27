import { STORE_CONFIG, type ProductCondition, type PromoCodeConfig } from "@/data/store";

export interface WhatsAppCartLine {
  productName: string;
  condition: ProductCondition;
  qty: number;
}

export interface CheckoutOrderPayload {
  fullName: string;
  phone: string;
  address: string;
  payment: string;
  deliveryTime?: string;
  note?: string;
  items: WhatsAppCartLine[];
  promo?: PromoCodeConfig | null;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    "Bonjour Touré Apple Store, je souhaite échanger avec vous au sujet de vos produits disponibles à Cotonou."
  );
}

export function buildProductWhatsAppUrl(
  productName: string,
  condition: ProductCondition = "Neuf"
): string {
  const lines = [
    "Bonjour Touré Apple Store,",
    "",
    `Je suis intéressé(e) par : ${productName}`,
    `État souhaité : ${condition}`,
    "",
    "Pouvez-vous me confirmer le prix actuel, la disponibilité et les modalités de livraison ?",
    "",
    "Merci.",
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildCartWhatsAppUrl(
  items: WhatsAppCartLine[],
  promo?: PromoCodeConfig | null
): string {
  const lines = [
    "Bonjour Touré Apple Store,",
    "",
    "Voici ma sélection de produits :",
  ];

  for (const item of items) {
    lines.push(`- ${item.productName} (${item.condition}) x${item.qty}`);
  }

  if (promo) {
    lines.push("", `Code promo mentionné : ${promo.code} (${promo.label})`);
  }

  lines.push(
    "",
    "Pouvez-vous me confirmer les prix, la disponibilité et les modalités de livraison ?",
    "",
    "Merci."
  );

  return buildWhatsAppUrl(lines.join("\n"));
}

export function buildOrderWhatsAppMessage(payload: CheckoutOrderPayload): string {
  const lines = [
    "Bonjour Touré Apple Store,",
    "",
    "Je souhaite finaliser la demande suivante :",
    "",
    "*Coordonnées client*",
    `Nom : ${payload.fullName.trim()}`,
    `Téléphone : ${payload.phone.trim()}`,
    `Adresse : ${payload.address.trim()}`,
    `Mode de paiement souhaité : ${payload.payment}`,
  ];

  if (payload.deliveryTime?.trim()) {
    lines.push(`Créneau souhaité : ${payload.deliveryTime.trim()}`);
  }
  if (payload.note?.trim()) {
    lines.push(`Précision : ${payload.note.trim()}`);
  }

  lines.push("");
  if (payload.items.length > 0) {
    lines.push("*Articles sélectionnés*");
    for (const item of payload.items) {
      lines.push(`- ${item.productName} (${item.condition}) x${item.qty}`);
    }
  } else {
    lines.push("(Aucun article dans le panier — demande de conseil)");
  }

  if (payload.promo) {
    lines.push(
      "",
      `*Code promo mentionné :* ${payload.promo.code} (${payload.promo.label})`
    );
  }

  lines.push(
    "",
    "Merci de me confirmer les prix, la disponibilité et les modalités de livraison."
  );

  return lines.join("\n");
}

export function buildContactWhatsAppUrl(params: {
  name: string;
  phone: string;
  message: string;
}): string {
  const lines = [
    "Bonjour Touré Apple Store,",
    "",
    `Nom : ${params.name.trim()}`,
    `Téléphone : ${params.phone.trim()}`,
    `Message : ${params.message.trim()}`,
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}

/**
 * Valide un numéro de téléphone béninois :
 * - Format local 8 chiffres (ancien) ou 10 chiffres (plan national à 10 chiffres 01XXXXXXXX)
 * - Format international +229 / 00229 suivi de 8 ou 10 chiffres
 */
export function isValidBeninPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-().]+/g, "");
  return /^(?:(?:\+|00)?229)?\d{8}(?:\d{2})?$/.test(cleaned);
}
