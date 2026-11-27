import { describe, expect, it } from "vitest";
import { CATALOG_PRODUCTS, getProductById } from "@/data/catalog";
import { filterAndSortProducts, normalizeText } from "@/lib/search";
import {
  readCartFromStorage,
  sanitizeCartItems,
  validatePromoCode,
} from "@/lib/cart-storage";
import {
  buildOrderWhatsAppMessage,
  buildProductWhatsAppUrl,
  isValidBeninPhone,
} from "@/lib/whatsapp";

describe("Catalogue — source de vérité", () => {
  it("préserve les 20 produits avec identifiants uniques et caractéristiques non vides", () => {
    expect(CATALOG_PRODUCTS).toHaveLength(20);
    const ids = new Set(CATALOG_PRODUCTS.map((p) => p.id));
    expect(ids.size).toBe(20);
    for (const product of CATALOG_PRODUCTS) {
      expect(product.specs.length).toBeGreaterThan(0);
      expect(product.priceFcfa).toBeNull();
    }
  });
});

describe("Recherche & filtres", () => {
  it("ignore les accents, la casse et les espaces multiples", () => {
    expect(normalizeText("  Téléphone   Écran  ")).toBe("telephone ecran");
    const res = filterAndSortProducts(CATALOG_PRODUCTS, {
      search: "  réduction   bruit  ",
    });
    expect(res.some((p) => p.id === "airpods-pro-2")).toBe(true);
  });

  it("filtre correctement par catégorie et marque", () => {
    const consoles = filterAndSortProducts(CATALOG_PRODUCTS, {
      category: "Console",
    });
    expect(consoles.every((p) => p.category === "Console")).toBe(true);
    expect(consoles.length).toBe(2);

    const samsungPhones = filterAndSortProducts(CATALOG_PRODUCTS, {
      category: "Smartphone",
      brand: "Samsung",
    });
    expect(samsungPhones.map((p) => p.id).sort()).toEqual([
      "galaxy-s24-ultra",
      "galaxy-z-fold6",
    ]);
  });

  it("ne mute pas le tableau source lors du tri", () => {
    const originalFirstId = CATALOG_PRODUCTS[0].id;
    const sorted = filterAndSortProducts(CATALOG_PRODUCTS, {
      sort: "name-asc",
    });
    expect(CATALOG_PRODUCTS[0].id).toBe(originalFirstId);
    expect(sorted[0].name.localeCompare(sorted[1].name, "fr")).toBeLessThanOrEqual(0);
  });
});

describe("Panier — validation & résilience stockage", () => {
  it("ignore les produits inexistants, quantités invalides et fusionne les doublons", () => {
    const clean = sanitizeCartItems([
      { id: "iphone-15-pro-max", qty: 2, condition: "Neuf" },
      { id: "iphone-15-pro-max", qty: 3, condition: "Neuf" },
      { id: "iphone-15-pro-max", qty: 1, condition: "Occasion" },
      { id: "produit-fantome", qty: 5, condition: "Neuf" },
      { id: "macbook-pro-14", qty: -2, condition: "Neuf" },
      { id: "macbook-pro-14", qty: 999, condition: "Invalide" },
    ]);

    expect(clean).toEqual([
      { id: "iphone-15-pro-max", qty: 5, condition: "Neuf" },
      { id: "iphone-15-pro-max", qty: 1, condition: "Occasion" },
      { id: "macbook-pro-14", qty: 20, condition: "Neuf" },
    ]);
  });

  it("retourne un tableau vide sans planter si localStorage contient du JSON corrompu", () => {
    const fakeStorage = {
      getItem: () => "{corrupted-json",
    } as unknown as Storage;

    expect(readCartFromStorage(fakeStorage)).toEqual([]);
  });

  it("valide les codes promo configurés insensiblement à la casse", () => {
    expect(validatePromoCode(" dmt66 ")?.code).toBe("DMT66");
    expect(validatePromoCode("INCONNU")).toBeNull();
  });
});

describe("WhatsApp & validation téléphone béninois", () => {
  it("accepte les formats béninois 8 et 10 chiffres avec ou sans +229", () => {
    expect(isValidBeninPhone("+229 66 98 28 56")).toBe(true);
    expect(isValidBeninPhone("+229 01 66 98 28 56")).toBe(true);
    expect(isValidBeninPhone("0166982856")).toBe(true);
    expect(isValidBeninPhone("66982856")).toBe(true);
    expect(isValidBeninPhone("1234")).toBe(false);
    expect(isValidBeninPhone("bonjour")).toBe(false);
  });

  it("encode proprement les liens WhatsApp sans double encodage", () => {
    const product = getProductById("iphone-15-pro-max")!;
    const url = buildProductWhatsAppUrl(product.name, "Occasion");
    expect(url.startsWith("https://wa.me/22966982856?text=")).toBe(true);
    const decoded = decodeURIComponent(url.split("?text=")[1]);
    expect(decoded).toContain("iPhone 15 Pro Max 256Go");
    expect(decoded).toContain("État souhaité : Occasion");
  });

  it("formate un message de commande lisible avec articles et promo", () => {
    const msg = buildOrderWhatsAppMessage({
      fullName: "Koffi A.",
      phone: "+229 01 66 00 00 00",
      address: "Cotonou, Cadjèhoun",
      payment: "MTN Mobile Money / Moov Money",
      items: [
        { productName: "MacBook Pro 14\" M4 Pro 512Go", condition: "Neuf", qty: 1 },
      ],
      promo: validatePromoCode("DMT66"),
    });
    expect(msg).toContain("Koffi A.");
    expect(msg).toContain("MacBook Pro 14\" M4 Pro 512Go (Neuf) x1");
    expect(msg).toContain("DMT66");
  });
});
