import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Lora } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ToastRegion } from "@/components/ToastRegion";
import { STORE_CONFIG } from "@/data/store";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const metadataBase = STORE_CONFIG.siteUrl
  ? new URL(STORE_CONFIG.siteUrl)
  : undefined;

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${STORE_CONFIG.brandName} — Smartphones, MacBook & Consoles à Cotonou`,
    template: `%s • ${STORE_CONFIG.brandName}`,
  },
  description:
    "Boutique spécialisée en smartphones (iPhone, Samsung, Pixel, Tecno), MacBook, iPad, consoles PlayStation et accessoires à Cotonou. Livraison partout au Bénin.",
  openGraph: {
    type: "website",
    locale: "fr_BJ",
    siteName: STORE_CONFIG.brandName,
    title: `${STORE_CONFIG.brandName} — Smartphones, MacBook & Consoles au Bénin`,
    description:
      "Sélection de smartphones, MacBook, iPad, consoles et accessoires à Cotonou. Tarifs, disponibilités et livraison confirmés sur WhatsApp.",
    images: [
      {
        url: "/images/editorial/hero-editorial.webp",
        width: 1376,
        height: 768,
        alt: "Touré Apple Store — Boutique tech à Cotonou",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${STORE_CONFIG.brandName} — Cotonou, Bénin`,
    description:
      "Smartphones, MacBook, iPad, consoles et accessoires à Cotonou. Livraison partout au Bénin.",
    images: ["/images/editorial/hero-editorial.webp"],
  },
  ...(STORE_CONFIG.siteUrl
    ? { alternates: { canonical: "/" } }
    : {}),
};

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${lora.variable}`}
    >
      <body className="font-sans antialiased min-h-screen flex flex-col bg-canvas text-ink">
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <CartProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <ToastRegion />
        </CartProvider>
      </body>
    </html>
  );
}
