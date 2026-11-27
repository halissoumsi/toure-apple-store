import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CATALOG_PRODUCTS,
  getRelatedProducts,
} from "@/data/catalog";
import { STORE_CONFIG } from "@/data/store";
import { fetchProductBySlug } from "@/lib/api/repository";
import { ProductDetailClient } from "@/components/ProductDetailClient";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await fetchProductBySlug(id);
  if (!product) {
    return {
      title: "Produit introuvable",
      description: "Le produit demandé n'est pas disponible dans notre catalogue.",
    };
  }

  return {
    title: product.name,
    description: `${product.name} (${product.brand}) chez ${STORE_CONFIG.brandName} à Cotonou. ${product.description}`,
    openGraph: {
      type: "website",
      title: `${product.name} — ${STORE_CONFIG.brandName}`,
      description: product.description,
      images: [
        {
          url: product.image,
          width: product.imageWidth,
          height: product.imageHeight,
          alt: product.name,
        },
      ],
    },
    ...(STORE_CONFIG.siteUrl
      ? { alternates: { canonical: `/produit/${product.id}` } }
      : {}),
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await fetchProductBySlug(id);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);

  // Données structurées Product (uniquement champs exacts ; pas de faux prix ni faux avis)
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.longDescription || product.description,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.category,
    ...(STORE_CONFIG.siteUrl
      ? {
          image: `${STORE_CONFIG.siteUrl}${product.image}`,
          url: `${STORE_CONFIG.siteUrl}/produit/${product.id}`,
        }
      : {}),
    ...(product.priceFcfa !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "XOF",
            price: product.priceFcfa,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
