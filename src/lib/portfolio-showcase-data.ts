export type PortfolioCategory = "Konut" | "Müstakil" | "Arsa" | "Ticari";
export type PortfolioOperation = "Satılık" | "Kiralık";

export type PortfolioShowcaseImage = {
  url: string;
  alt: string;
};

export type PortfolioShowcaseSpec = {
  label: string;
  value: string;
};

export type PortfolioShowcaseProperty = {
  category: PortfolioCategory;
  operation: PortfolioOperation;
  catalogDescription: string;
  title: string;
  location: string;
  summary: string;
  slug: string;
  gallery: PortfolioShowcaseImage[];
  specs: PortfolioShowcaseSpec[];
  locationNote: string;
};

export const portfolioCategoryLabels: Record<PortfolioCategory, string> = {
  Konut: "KONUT",
  Müstakil: "MÜSTAKİL KONUT",
  Arsa: "ARSA",
  Ticari: "TİCARİ",
};

export function getPortfolioTypeLabel(property: Pick<PortfolioShowcaseProperty, "category" | "operation">): string {
  return `${property.operation.toLocaleUpperCase("tr-TR")} · ${portfolioCategoryLabels[property.category]}`;
}

export const portfolioShowcaseProperties: Record<string, PortfolioShowcaseProperty> = {
"ornek-konut": {
    category: "Konut",
    operation: "Satılık",
    catalogDescription: "Aydınlık yaşam alanları ve yalın mimari detaylarla hazırlanmış örnek konut sunumu.",
    title: "Modern yaşam için seçkin bir adres",
    location: "Trabzon",
    slug: "ornek-konut",
    summary:
      "Aydınlık yaşam alanları ve özenli mimari detaylar için hazırlanmış örnek portföy sunumu. Gerçek ilan yayına alındığında mülkün doğrulanmış özellikleri, konumu ve kapsamlı açıklaması bu alanda yer alacaktır.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
        alt: "Örnek modern konut salonu",
      },
      {
        url: "https://images.unsplash.com/photo-1600210641788-6a5b3c1a4f5b?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek konut iç mekân detayı",
      },
      {
        url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek konut yaşam alanı",
      },
    ],
    specs: [
      { label: "Oda sayısı", value: "Gerçek ilanla doldurulacak" },
      { label: "Brüt / net alan", value: "Gerçek ilanla doldurulacak" },
      { label: "Bina yaşı", value: "Gerçek ilanla doldurulacak" },
      { label: "Bulunduğu kat", value: "Gerçek ilanla doldurulacak" },
      { label: "Isıtma", value: "Gerçek ilanla doldurulacak" },
      { label: "Tapu durumu", value: "Gerçek ilanla doldurulacak" },
    ],
    locationNote:
      "İlçe, mahalle, harita konumu ve yakın çevre bilgileri doğrulanmış ilan kaydı oluşturulduğunda burada gösterilecektir.",
  },
  "ornek-villa": {
    category: "Müstakil",
    operation: "Satılık",
    catalogDescription: "Bağımsız yaşam fikrini öne çıkaran örnek müstakil konut sunumu.",
    title: "Size ait, sakin ve özel bir yaşam",
    location: "Trabzon",
    slug: "ornek-villa",
    summary:
      "Bağımsız yaşam fikrini öne çıkaran örnek villa sunumu. Gerçek portföy yayınlandığında yapının, bahçenin ve yaşam alanlarının doğrulanmış özellikleri bu bölümde ayrıntılı olarak anlatılacaktır.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90",
        alt: "Örnek müstakil konut dış görünümü",
      },
      {
        url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek villa yaşam alanı",
      },
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek villa iç mekânı",
      },
    ],
    specs: [
      { label: "Oda sayısı", value: "Gerçek ilanla doldurulacak" },
      { label: "Kapalı alan", value: "Gerçek ilanla doldurulacak" },
      { label: "Arsa / bahçe alanı", value: "Gerçek ilanla doldurulacak" },
      { label: "Kat sayısı", value: "Gerçek ilanla doldurulacak" },
      { label: "Otopark", value: "Gerçek ilanla doldurulacak" },
      { label: "Isıtma", value: "Gerçek ilanla doldurulacak" },
    ],
    locationNote:
      "İlçe, mahalle, parsel bilgisi, harita konumu ve yakın çevre ayrıntıları doğrulanmış ilan kaydıyla eklenecektir.",
  },
  "ornek-arsa": {
    category: "Arsa",
    operation: "Satılık",
    catalogDescription: "Konum ve imar bilgilerinin doğrulanarak sunulacağı örnek arsa portföyü.",
    title: "Geleceğe değer katacak bir alan",
    location: "Trabzon",
    slug: "ornek-arsa",
    summary:
      "Arsa portföyleri için konum, imar ve parsel bilgilerinin açık biçimde sunulacağı örnek detay sayfası. Gerçek ilan yayına alındığında yalnızca doğrulanmış tapu ve imar bilgileri paylaşılacaktır.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=90",
        alt: "Örnek arazi ve doğal çevre görünümü",
      },
      {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek arazi çevresi",
      },
      {
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek arazi manzarası",
      },
    ],
    specs: [
      { label: "Parsel alanı", value: "Gerçek ilanla doldurulacak" },
      { label: "İmar durumu", value: "Resmî kayıtla doğrulanacak" },
      { label: "TAKS / KAKS", value: "Resmî kayıtla doğrulanacak" },
      { label: "Yol cephesi", value: "Gerçek ilanla doldurulacak" },
      { label: "Tapu niteliği", value: "Tapu kaydıyla doğrulanacak" },
      { label: "Altyapı durumu", value: "Gerçek ilanla doldurulacak" },
    ],
    locationNote:
      "İlçe, mahalle, ada-parsel, imar planı ve harita konumu resmî kayıtlar üzerinden doğrulandıktan sonra yayınlanacaktır.",
  },
  "ornek-ticari": {
    category: "Ticari",
    operation: "Kiralık",
    catalogDescription: "Ofis, mağaza ve ticari kullanım seçenekleri için hazırlanmış örnek portföy sunumu.",
    title: "İşiniz için doğru konumda bir ticari alan",
    location: "Trabzon",
    slug: "ornek-ticari",
    summary:
      "Ofis, mağaza ve farklı ticari kullanım ihtiyaçları için hazırlanmış örnek portföy sunumu. Gerçek ilan yayınlandığında kullanım türü, fiziksel özellikler, konum ve ilgili resmî bilgiler doğrulanarak bu alanda paylaşılacaktır.",
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
        alt: "Modern ticari yapının dış mimarisi",
      },
      {
        url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek ofis iç mekânı",
      },
      {
        url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
        alt: "Örnek çalışma alanı",
      },
    ],
    specs: [
      { label: "Kullanım türü", value: "Gerçek ilanla doldurulacak" },
      { label: "Brüt / net alan", value: "Gerçek ilanla doldurulacak" },
      { label: "Cephe / giriş bilgisi", value: "Gerçek ilanla doldurulacak" },
      { label: "Bulunduğu kat", value: "Gerçek ilanla doldurulacak" },
      { label: "Isıtma / soğutma", value: "Gerçek ilanla doldurulacak" },
      { label: "Otopark / yükleme alanı", value: "Gerçek ilanla doldurulacak" },
    ],
    locationNote:
      "İlçe, cadde veya konum, yaya ve araç erişimi, ticari kullanım koşulları ve yakın çevre bilgileri doğrulanmış ilan kaydıyla eklenecektir.",
  },
};
