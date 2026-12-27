export type PropertyType = "Konut" | "Müstakil" | "Arsa" | "Ticari";
export type Operation = "Satılık" | "Kiralık";
export type PropertyStatus = "Tasarım örneği" | "Taslak" | "Yayına hazır (önizleme)";
export type PropertyDetails = Record<string, string>;

export type PropertyListing = {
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
