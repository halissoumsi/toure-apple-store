"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function ToastRegion() {
  const { toasts, dismissToast } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-4 left-4 sm:left-auto sm:right-6 z-50 flex flex-col gap-2.5 sm:max-w-sm pointer-events-none"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const toneStyles =
          toast.tone === "error"
            ? "bg-[#991B1B] text-white border-[#7F1D1D]"
            : toast.tone === "info"
            ? "bg-obsidian text-ink-ondark border-neutral-800"
            : "bg-cedar text-white border-cedar-hover";

        const Icon =
          toast.tone === "error"
            ? AlertCircle
            : toast.tone === "info"
            ? Info
            : CheckCircle2;

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border shadow-cardHover text-sm font-medium ${toneStyles}`}
          >
            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Fermer la notification"
              className="p-1 rounded-md opacity-80 hover:opacity-100 transition-opacity"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
