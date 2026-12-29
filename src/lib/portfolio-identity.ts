import type { PropertyListing } from "@/lib/property-listing";

export type PortfolioIdentity = {
  slug: string;
  listingCode: string;
};

function normalizePortfolioTitle(title: string): string {
  return title
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşü]/g, (character) => ({
      ç: "c",
      ğ: "g",
      ı: "i",
      ö: "o",
      ş: "s",
      ü: "u",
    })[character] ?? character)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Creates a deterministic public-facing identity from the local record ID.
 * The ID suffix keeps slugs unique even when two properties have the same title.
 */
export function createPortfolioIdentity(title: string, id: number): PortfolioIdentity {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error("A positive safe integer is required to create a portfolio identity.");
  }

  const suffix = id.toString(36);
  const titleSlug = normalizePortfolioTitle(title) || "portfoy";

  return {
    slug: `${titleSlug}-${suffix}`,
    listingCode: `YESA-${suffix.toUpperCase()}`,
  };
}

/**
 * Fills identity fields on legacy browser-local records without changing
 * existing slugs or reference codes.
 */
export function ensurePortfolioIdentity<T extends PropertyListing>(property: T): T {
  const identity = createPortfolioIdentity(property.title, property.id);

  return {
    ...property,
    slug: property.slug ?? identity.slug,
    listingCode: property.listingCode ?? identity.listingCode,
  };
}
