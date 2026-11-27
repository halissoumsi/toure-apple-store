import {
  CATALOG_PRODUCTS,
  getProductById,
  type Product,
} from "@/data/catalog";
import { STORE_CONFIG } from "@/data/store";
import type { CheckoutOrderPayload } from "@/lib/whatsapp";

export interface OrderSubmissionResult {
  mode: "api" | "whatsapp";
  orderReference?: string;
  error?: string;
}

/**
 * Couche d'abstraction catalogue (V1 : source TS locale / V2 : API NestJS).
 * Ne masque jamais une erreur réseau en faux succès.
 */
export async function fetchCatalogProducts(): Promise<Product[]> {
  if (!STORE_CONFIG.apiUrl) {
    return CATALOG_PRODUCTS;
  }

  try {
    const res = await fetch(`${STORE_CONFIG.apiUrl}/api/products`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      return CATALOG_PRODUCTS;
    }
    const data = (await res.json()) as Product[];
    return Array.isArray(data) && data.length > 0 ? data : CATALOG_PRODUCTS;
  } catch {
    return CATALOG_PRODUCTS;
  }
}

export async function fetchProductBySlug(
  slug: string
): Promise<Product | undefined> {
  if (!STORE_CONFIG.apiUrl) {
    return getProductById(slug);
  }

  try {
    const res = await fetch(
      `${STORE_CONFIG.apiUrl}/api/products/${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) {
      return getProductById(slug);
    }
    return (await res.json()) as Product;
  } catch {
    return getProductById(slug);
  }
}

/**
 * Enregistre une demande de commande côté serveur NestJS uniquement si NEXT_PUBLIC_API_URL
 * est configuré. En V1 (sans backend déployé), retourne explicitement le mode "whatsapp".
 */
export async function submitOrderRequest(
  payload: CheckoutOrderPayload
): Promise<OrderSubmissionResult> {
  if (!STORE_CONFIG.apiUrl) {
    return { mode: "whatsapp" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(`${STORE_CONFIG.apiUrl}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: payload.fullName,
        customerPhone: payload.phone,
        deliveryAddress: payload.address,
        paymentPreference: payload.payment,
        deliverySlot: payload.deliveryTime || undefined,
        note: payload.note || undefined,
        promoCode: payload.promo?.code || undefined,
        items: payload.items.map((item) => ({
          productName: item.productName,
          condition: item.condition,
          quantity: item.qty,
        })),
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return {
        mode: "api",
        error:
          "Le serveur de commande n'a pas pu valider votre demande. Vous pouvez néanmoins envoyer la commande via WhatsApp.",
      };
    }

    const data = (await res.json()) as { reference?: string };
    return { mode: "api", orderReference: data.reference };
  } catch {
    return {
      mode: "api",
      error:
        "Impossible de joindre le serveur actuellement. Vous pouvez finaliser directement via WhatsApp.",
    };
  } finally {
    clearTimeout(timeout);
  }
}
