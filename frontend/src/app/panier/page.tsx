import React from "react";
import type { Metadata } from "next";
import { CartClient } from "@/components/CartClient";

export const metadata: Metadata = {
  title: "Ma sélection",
  description:
    "Consultez votre sélection de produits Touré Apple Store, ajustez les quantités ou l'état (Neuf / Occasion) et finalisez votre demande.",
};

export default function PanierPage() {
  return <CartClient />;
}
