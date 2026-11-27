import { getProductById } from "@/data/catalog";
import {
  PROMO_CODES,
  type ProductCondition,
  type PromoCodeConfig,
} from "@/data/store";

export interface CartItem {
  id: string;
  qty: number;
  condition: ProductCondition;
}

export const CART_STORAGE_KEY = "toure_cart";
export const PROMO_STORAGE_KEY = "toure_promo";
const MAX_QTY_PER_LINE = 20;

function isValidCondition(value: unknown): value is ProductCondition {
  return value === "Neuf" || value === "Occasion";
}

/**
 * Valide, assainit et fusionne les doublons éventuels issus d'un stockage corrompu ou obsolète.
 */
export function sanitizeCartItems(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];

  const merged = new Map<string, CartItem>();

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const record = entry as Record<string, unknown>;
    const id = typeof record.id === "string" ? record.id.trim() : "";
    if (!id || !getProductById(id)) continue;

    const condition: ProductCondition = isValidCondition(record.condition)
      ? record.condition
      : "Neuf";

    const parsedQty =
      typeof record.qty === "number"
        ? Math.floor(record.qty)
        : Number.parseInt(String(record.qty ?? "1"), 10);

    if (!Number.isFinite(parsedQty) || parsedQty < 1) continue;

    const key = `${id}::${condition}`;
    const existing = merged.get(key);
    const nextQty = Math.min(
      MAX_QTY_PER_LINE,
      (existing?.qty ?? 0) + parsedQty
    );

    merged.set(key, { id, qty: nextQty, condition });
  }

  return Array.from(merged.values());
}

export function readCartFromStorage(storage?: Storage | null): CartItem[] {
  try {
    const target =
      storage ?? (typeof window !== "undefined" ? window.localStorage : null);
    if (!target) return [];
    const raw = target.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    return sanitizeCartItems(JSON.parse(raw));
  } catch {
    return [];
  }
}

export function writeCartToStorage(
  items: CartItem[],
  storage?: Storage | null
): boolean {
  try {
    const target =
      storage ?? (typeof window !== "undefined" ? window.localStorage : null);
    if (!target) return false;
    target.setItem(CART_STORAGE_KEY, JSON.stringify(sanitizeCartItems(items)));
    return true;
  } catch {
    return false;
  }
}

export function validatePromoCode(codeInput: string): PromoCodeConfig | null {
  const normalized = codeInput.trim().toUpperCase();
  if (!normalized) return null;
  return PROMO_CODES[normalized] ?? null;
}

export function readPromoFromStorage(
  storage?: Storage | null
): PromoCodeConfig | null {
  try {
    const target =
      storage ?? (typeof window !== "undefined" ? window.sessionStorage : null);
    if (!target) return null;
    const raw = target.getItem(PROMO_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { code?: unknown };
    if (typeof parsed?.code !== "string") return null;
    return validatePromoCode(parsed.code);
  } catch {
    return null;
  }
}

export function writePromoToStorage(
  promo: PromoCodeConfig | null,
  storage?: Storage | null
): void {
  try {
    const target =
      storage ?? (typeof window !== "undefined" ? window.sessionStorage : null);
    if (!target) return;
    if (!promo) {
      target.removeItem(PROMO_STORAGE_KEY);
      return;
    }
    target.setItem(PROMO_STORAGE_KEY, JSON.stringify({ code: promo.code }));
  } catch {
    // Stockage indisponible (navigation privée stricte) — ne jamais bloquer l'interface
  }
}
