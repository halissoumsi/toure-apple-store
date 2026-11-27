"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getProductById, type Product } from "@/data/catalog";
import type { ProductCondition, PromoCodeConfig } from "@/data/store";
import {
  CART_STORAGE_KEY,
  readCartFromStorage,
  readPromoFromStorage,
  sanitizeCartItems,
  validatePromoCode,
  writeCartToStorage,
  writePromoToStorage,
  type CartItem,
} from "@/lib/cart-storage";

export interface EnrichedCartItem extends CartItem {
  product: Product;
}

export interface ToastMessage {
  id: string;
  message: string;
  tone: "success" | "error" | "info";
}

interface CartContextValue {
  items: EnrichedCartItem[];
  totalCount: number;
  promo: PromoCodeConfig | null;
  hydrated: boolean;
  storageWarning: boolean;
  toasts: ToastMessage[];
  addItem: (
    productId: string,
    qty?: number,
    condition?: ProductCondition
  ) => void;
  updateQty: (
    productId: string,
    condition: ProductCondition,
    newQty: number
  ) => void;
  updateCondition: (
    productId: string,
    oldCondition: ProductCondition,
    newCondition: ProductCondition
  ) => void;
  removeItem: (productId: string, condition: ProductCondition) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  notify: (message: string, tone?: ToastMessage["tone"]) => void;
  dismissToast: (id: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [rawItems, setRawItems] = useState<CartItem[]>([]);
  const [promo, setPromo] = useState<PromoCodeConfig | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (message: string, tone: ToastMessage["tone"] = "success") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  useEffect(() => {
    setRawItems(readCartFromStorage());
    setPromo(readPromoFromStorage());
    setHydrated(true);

    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) {
        setRawItems(readCartFromStorage());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persistCart = useCallback((next: CartItem[]) => {
    const clean = sanitizeCartItems(next);
    setRawItems(clean);
    const saved = writeCartToStorage(clean);
    if (!saved) {
      setStorageWarning(true);
    }
  }, []);

  const addItem = useCallback(
    (
      productId: string,
      qty = 1,
      condition: ProductCondition = "Neuf"
    ) => {
      const product = getProductById(productId);
      if (!product) return;

      const current = rawItems.slice();
      const idx = current.findIndex(
        (i) => i.id === productId && i.condition === condition
      );
      if (idx !== -1) {
        current[idx] = {
          ...current[idx],
          qty: Math.min(20, current[idx].qty + qty),
        };
      } else {
        current.push({ id: productId, qty, condition });
      }
      persistCart(current);
      notify(`${product.name} (${condition}) ajouté à votre sélection`, "success");
    },
    [rawItems, persistCart, notify]
  );

  const updateQty = useCallback(
    (productId: string, condition: ProductCondition, newQty: number) => {
      if (newQty < 1) {
        persistCart(
          rawItems.filter(
            (i) => !(i.id === productId && i.condition === condition)
          )
        );
        return;
      }
      persistCart(
        rawItems.map((i) =>
          i.id === productId && i.condition === condition
            ? { ...i, qty: Math.min(20, newQty) }
            : i
        )
      );
    },
    [rawItems, persistCart]
  );

  const updateCondition = useCallback(
    (
      productId: string,
      oldCondition: ProductCondition,
      newCondition: ProductCondition
    ) => {
      if (oldCondition === newCondition) return;
      const target = rawItems.find(
        (i) => i.id === productId && i.condition === oldCondition
      );
      if (!target) return;

      const remaining = rawItems.filter(
        (i) => !(i.id === productId && i.condition === oldCondition)
      );
      const existing = remaining.find(
        (i) => i.id === productId && i.condition === newCondition
      );
      if (existing) {
        existing.qty = Math.min(20, existing.qty + target.qty);
      } else {
        remaining.push({ id: productId, qty: target.qty, condition: newCondition });
      }
      persistCart(remaining);
      notify(`État mis à jour : ${newCondition}`, "info");
    },
    [rawItems, persistCart, notify]
  );

  const removeItem = useCallback(
    (productId: string, condition: ProductCondition) => {
      persistCart(
        rawItems.filter(
          (i) => !(i.id === productId && i.condition === condition)
        )
      );
      notify("Article retiré de la sélection", "info");
    },
    [rawItems, persistCart, notify]
  );

  const clearCart = useCallback(() => {
    persistCart([]);
    setPromo(null);
    writePromoToStorage(null);
  }, [persistCart]);

  const applyPromo = useCallback(
    (code: string) => {
      const match = validatePromoCode(code);
      if (!match) {
        return { ok: false, message: "Code promo non reconnu." };
      }
      setPromo(match);
      writePromoToStorage(match);
      notify(`Code ${match.code} appliqué (${match.label})`, "success");
      return { ok: true, message: `Code ${match.code} appliqué.` };
    },
    [notify]
  );

  const removePromo = useCallback(() => {
    setPromo(null);
    writePromoToStorage(null);
    notify("Code promo retiré", "info");
  }, [notify]);

  const items = useMemo<EnrichedCartItem[]>(() => {
    const list: EnrichedCartItem[] = [];
    for (const item of rawItems) {
      const product = getProductById(item.id);
      if (product) {
        list.push({ ...item, product });
      }
    }
    return list;
  }, [rawItems]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      promo,
      hydrated,
      storageWarning,
      toasts,
      addItem,
      updateQty,
      updateCondition,
      removeItem,
      clearCart,
      applyPromo,
      removePromo,
      notify,
      dismissToast,
    }),
    [
      items,
      totalCount,
      promo,
      hydrated,
      storageWarning,
      toasts,
      addItem,
      updateQty,
      updateCondition,
      removeItem,
      clearCart,
      applyPromo,
      removePromo,
      notify,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
