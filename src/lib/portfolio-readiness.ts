import type { PropertyListing, PropertyType } from "@/lib/property-listing";

type RequiredDetail = {
  key: string;
  label: string;
};

const requiredDetails: Record<PropertyType, RequiredDetail[]> = {
  Konut: [
    { key: "rooms", label: "Oda sayısı" },
    { key: "grossNet", label: "Brüt / net alan" },
  ],
  "Müstakil": [
    { key: "rooms", label: "Oda sayısı" },
    { key: "grossNet", label: "Brüt / net kapalı alan" },
  ],
  Arsa: [
    { key: "zoning", label: "İmar durumu" },
  ],
  Ticari: [
    { key: "commercialType", label: "Ticari kullanım türü" },
    { key: "grossNet", label: "Brüt / net alan" },
  ],
};

/**
 * Returns the information gaps that must be resolved before a local portfolio
 * can be marked as ready for preview. This is not a public-publishing action.
 */
export function getPortfolioReadinessIssues(property: PropertyListing): string[] {
  const issues: string[] = [];

  if (!property.title.trim()) issues.push("portföy başlığı");
  if (!property.location.trim()) issues.push("ilçe / konum");
  if (!property.price.trim() || property.price.trim() === "Belirtilmedi") {
    issues.push("fiyat bilgisi");
  }
  if (!property.area.trim() || property.area.trim() === "—") {
    issues.push("alan bilgisi");
  }
  if (!property.description?.trim()) issues.push("portföy açıklaması");
  if (!property.photos?.length) issues.push("en az bir fotoğraf");

  const missingDetails = requiredDetails[property.type]
    .filter(({ key }) => !property.details?.[key]?.trim())
    .map(({ label }) => label);

  if (missingDetails.length > 0) {
    issues.push(`temel özellikler (${missingDetails.join(", ")})`);
  }

  return issues;
}
