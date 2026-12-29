export type PortfolioIdentity = {
  slug: string;
  listingCode: string;
};

const TURKISH_ASCII_MAP: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  ö: "o",
  ş: "s",
  ü: "u",
};

function normalizePortfolioTitle(title: string): string {
  return title
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşü]/g, (character) => TURKISH_ASCII_MAP[character] ?? character)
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
export function ensurePortfolioIdentity<
  T extends { id: number; title: string; slug?: string; listingCode?: string },
>(property: T): T & { slug: string; listingCode: string } {
  const identity = createPortfolioIdentity(property.title, property.id);

  return {
    ...property,
    slug: property.slug ?? identity.slug,
    listingCode: property.listingCode ?? identity.listingCode,
  };
}
