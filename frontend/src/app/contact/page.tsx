import React from "react";
import type { Metadata } from "next";
import { ContactClient } from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Touré Apple Store à Cotonou par WhatsApp (+229 66 98 28 56) pour toute question sur nos smartphones, MacBook, consoles et livraisons au Bénin.",
};

export default function ContactPage() {
  return <ContactClient />;
}
