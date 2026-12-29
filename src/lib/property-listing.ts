export type PropertyType = "Konut" | "Müstakil" | "Arsa" | "Ticari";
export type Operation = "Satılık" | "Kiralık";
export type PropertyStatus = "Tasarım örneği" | "Taslak" | "Yayına hazır (önizleme)";
export type EditorialReviewStatus = "Bekliyor" | "İçerik kontrol edildi" | "Düzeltme gerekli";
export type PropertyDetails = Record<string, string>;

export type PropertyListing = {
  /** Stable URL identifier reserved for future public portfolio routes. */
  slug?: string;
  /** Human-readable YESA reference code, retained when the title changes. */
  listingCode?: string;
  /** ISO timestamp for the first save, when known. */
  createdAt?: string;
  /** ISO timestamp for the most recent local save. */
  updatedAt?: string;
  /** Local editorial review marker; it is not legal verification or publication approval. */
  editorialReviewStatus?: EditorialReviewStatus;
  /** ISO timestamp of the latest editorial review decision. */
  editorialReviewAt?: string;
  /** Optional note recorded with the latest editorial review decision. */
  editorialReviewNote?: string;
  id: number;
  title: string;
  type: PropertyType;
  operation: Operation;
  location: string;
  district?: string;
  neighborhood?: string;
  price: string;
  area: string;
  status: PropertyStatus;
  description?: string;
  details?: PropertyDetails;
  photos?: string[];
  coverIndex?: number;
  latitude?: number;
  longitude?: number;
};
