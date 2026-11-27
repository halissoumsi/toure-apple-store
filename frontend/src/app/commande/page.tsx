import React from "react";
import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Finaliser ma commande",
  description:
    "Finalisez votre demande de commande chez Touré Apple Store à Cotonou. Vérifiez le récapitulatif et transmettez-la sur WhatsApp.",
};

export default function CommandePage() {
  return <CheckoutClient />;
}
