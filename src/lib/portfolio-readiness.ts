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

const recommendedDetails: Record<PropertyType, RequiredDetail[]> = {
  Konut: [
    { key: "buildingAge", label: "Bina yaşı" },
    { key: "floor", label: "Bulunduğu kat" },
    { key: "heating", label: "Isıtma" },
    { key: "bathrooms", label: "Banyo sayısı" },
    { key: "parking", label: "Otopark" },
  ],
  "Müstakil": [
    { key: "landArea", label: "Arsa alanı" },
    { key: "buildingAge", label: "Bina yaşı" },
    { key: "heating", label: "Isıtma" },
    { key: "garden", label: "Bahçe" },
    { key: "parking", label: "Otopark" },
  ],
  Arsa: [
    { key: "taks", label: "TAKS" },
    { key: "kaks", label: "KAKS / emsal" },
    { key: "parcel", label: "Ada / parsel" },
    { key: "road", label: "Yol durumu" },
    { key: "titleDeed", label: "Tapu niteliği" },
  ],
  Ticari: [
    { key: "buildingAge", label: "Bina yaşı" },
    { key: "floor", label: "Bulunduğu kat" },
    { key: "heating", label: "Isıtma / soğutma" },
    { key: "frontage", label: "Cadde cephesi" },
    { key: "parking", label: "Otopark" },
  ],
};

/**
 * Returns advisory improvements for a stronger listing presentation.
 * These suggestions never block editorial review or ready-for-preview status.
 */
export function getPortfolioQualityRecommendations(property: PropertyListing): string[] {
  const recommendations: string[] = [];
  const descriptionLength = property.description?.trim().length ?? 0;
  const photoCount = property.photos?.length ?? 0;

  if (descriptionLength > 0 && descriptionLength < 160) {
    recommendations.push("Açıklamayı en az 160 karakter olacak şekilde konum, kullanım ve öne çıkan özelliklerle zenginleştirin.");
  }
  if (photoCount > 0 && photoCount < 3) {
    recommendations.push("Fotoğraf galerisini farklı açılardan en az 3 görsele tamamlayın.");
  }
  if (!property.neighborhood?.trim()) {
    recommendations.push("Mahalle bilgisini ekleyerek konumu daha anlaşılır hâle getirin.");
  }
  if (typeof property.latitude !== "number" || typeof property.longitude !== "number") {
    recommendations.push("Harita koordinatlarını ekleyerek yakın çevre bilgisini destekleyin.");
  }

  const missingDetails = recommendedDetails[property.type]
    .filter(({ key }) => !property.details?.[key]?.trim())
    .map(({ label }) => label);

  if (missingDetails.length > 0) {
    const visibleDetails = missingDetails.slice(0, 4);
    const remainingCount = missingDetails.length - visibleDetails.length;
    recommendations.push(
      `Teknik bilgileri zenginleştirin: ${visibleDetails.join(", ")}${remainingCount > 0 ? ` ve ${remainingCount} alan daha` : ""}.`,
    );
  }

  return recommendations;
}

