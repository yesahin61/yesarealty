import Image from "next/image";
import { createSiteMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import PortfolioShowcaseGallery from "../PortfolioShowcaseGallery";
import { notFound } from "next/navigation";

type PropertySpec = {
  label: string;
  value: string;
};

type PropertyImage = {
  url: string;
  alt: string;
};

type PropertyRecord = {
  type: string;
  title: string;
  location: string;
  summary: string;
  slug: string;
  gallery: PropertyImage[];
  specs: PropertySpec[];
  locationNote: string;
};

const properties: Record<string, PropertyRecord> = {
  "ornek-konut": {
    type: "SATILIK · KONUT",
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
    type: "SATILIK · MÜSTAKİL KONUT",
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
    type: "SATILIK · ARSA",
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
    type: "KİRALIK · TİCARİ",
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

export function generateStaticParams() {
  return Object.keys(properties).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties[slug];
  if (!property) {
    return {
      title: "Portföy bulunamadı | YESA Realty",
      robots: { index: false, follow: false },
    };
  }

  return {
    ...createSiteMetadata({
      title: `${property.title} | YESA Realty`,
      description: `${property.type} · ${property.location}. ${property.summary}`,
    }),
    // These routes currently contain presentation-only sample listings, not live properties.
    robots: { index: false, follow: true },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties[slug];

  if (!property) notFound();

  const [operationLabel, categoryLabel = property.type] = property.type.split(" · ");
  const operationValue = operationLabel === "KİRALIK" ? "Kiralık" : "Satılık";
  const searchTypeByCategory: Record<string, string> = {
    KONUT: "Daire",
    "MÜSTAKİL KONUT": "Villa / Müstakil",
    ARSA: "Arsa",
    TİCARİ: "İş yeri",
  };
  const searchTypeValue = searchTypeByCategory[categoryLabel] ?? "Diğer";
  const propertySearchHref = `/mulk-ariyorum?operation=${encodeURIComponent(operationValue)}&propertyType=${encodeURIComponent(searchTypeValue)}`;
  const relatedProperties = Object.values(properties).filter((item) => item.slug !== property.slug);

  return (
    <main className="property-showcase-page">
      <div className="property-showcase-shell">
        <header className="property-showcase-header">
          <Link href="/" className="property-showcase-brand" aria-label="YESA Realty ana sayfa">
            <Image src="/yesa-logo-petrol.png" alt="" width={64} height={64} />
            <span>YESA <small>REALTY</small></span>
          </Link>
          <nav className="property-showcase-nav" aria-label="Portföy menüsü">
            <Link href="/portfoy">Portföyler</Link>
            <Link href="/bolgeler">Bölgeler</Link>
            <Link href="/#iletisim">İletişim</Link>
          </nav>
          <Link href="/portfoy" className="property-showcase-back">
            <span aria-hidden="true">←</span> Portföylere dön
          </Link>
        </header>

        <div className="property-showcase-main">
          <nav className="property-showcase-breadcrumb" aria-label="Sayfa konumu">
            <Link href="/">Ana sayfa</Link>
            <span>/</span>
            <Link href="/portfoy">Portföyler</Link>
            <span>/</span>
            <strong>{property.type}</strong>
          </nav>

          <section className="property-showcase-heading">
            <div className="property-showcase-title-group">
              <p className="property-showcase-eyebrow">YESA REALTY SUNUM ÖRNEĞİ <span>·</span> {property.type}</p>
              <h1>{property.title}</h1>
              <p className="property-showcase-location"><span aria-hidden="true">⌖</span> {property.location} <i>·</i> Detaylı konum ilan kaydında belirtilecektir</p>
            </div>
            <span className="property-showcase-demo"><i /> TASARIM ÖRNEĞİ</span>
          </section>

          <section className="property-showcase-facts" aria-label="Portföyün kısa bilgileri">
            <div className="property-showcase-fact">
              <span>İŞLEM TÜRÜ</span>
              <strong>{operationLabel}</strong>
            </div>
            <div className="property-showcase-fact">
              <span>GAYRİMENKUL TÜRÜ</span>
              <strong>{categoryLabel}</strong>
            </div>
            <div className="property-showcase-fact">
              <span>KONUM</span>
              <strong>{property.location}</strong>
            </div>
            <div className="property-showcase-fact property-showcase-fact-price">
              <span>FİYAT BİLGİSİ</span>
              <strong>Gerçek ilanla birlikte</strong>
              <small>Doğrulanmış portföy kaydında</small>
            </div>
          </section>

          <PortfolioShowcaseGallery photos={property.gallery} title={property.title} />
          <p className="property-showcase-gallery-caption">GÖRSEL SUNUMU <span>·</span> BU SAYFA BİR TASARIM ÖRNEĞİDİR</p>

          <div className="property-showcase-layout">
            <div className="property-showcase-content">
              <section className="property-showcase-section property-showcase-overview">
                <p className="property-showcase-eyebrow">PORTFÖY HAKKINDA</p>
                <h2>Bir mülkü anlamak, <em>ayrıntılarını</em> tanımakla başlar.</h2>
                <p>{property.summary}</p>
                <p className="property-showcase-disclaimer">
                  Bu sayfadaki fotoğraflar ve metinler sunum tasarımını göstermek amacıyla kullanılmıştır. Gerçek bir mülk ilanı değildir.
                </p>
              </section>

              <section className="property-showcase-section property-showcase-specs-section">
                <div className="property-showcase-section-heading">
                  <div>
                    <p className="property-showcase-eyebrow">GAYRİMENKUL ÖZELLİKLERİ</p>
                    <h2>İlanın öne çıkan <em>bilgileri.</em></h2>
                  </div>
                  <span className="property-showcase-spec-count">0{property.specs.length} <small>bilgi alanı</small></span>
                </div>
                <div className="property-showcase-spec-grid">
                  {property.specs.map((spec, index) => (
                    <div className="property-showcase-spec" key={spec.label}>
                      <span className="property-showcase-spec-index">0{index + 1}</span>
                      <div>
                        <small>{spec.label}</small>
                        <strong>{spec.value}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="property-showcase-location">
                <div className="property-showcase-location-copy">
                  <p className="property-showcase-eyebrow">KONUM VE YAKIN ÇEVRE</p>
                  <h2>Konum, kararın <em>bir parçasıdır.</em></h2>
                  <p>{property.locationNote}</p>
                  <Link href="/bolgeler" className="property-showcase-location-link">Trabzon bölge rehberini inceleyin <span>↗</span></Link>
                </div>
                <div className="property-showcase-map-placeholder" aria-label="Harita konum alanı">
                  <span className="property-showcase-map-mark">⌖</span>
                  <strong>Doğrulanmış konum henüz eklenmedi</strong>
                  <small>Bu tasarım örneğine ait gerçek mülk koordinatı bulunmuyor.</small>
                  <Link href="/harita" className="property-showcase-map-link">Harita ve yakın çevre aracını aç <span>↗</span></Link>
                </div>
              </section>
            </div>

            <aside className="property-showcase-aside">
              <div className="property-showcase-contact-card">
                <p className="property-showcase-eyebrow">YESA REALTY <span>·</span> TRABZON</p>
                <h2>Aradığınız yaşam alanını <em>birlikte</em> bulalım.</h2>
                <p>Bu sayfa sunum tasarımını göstermek için hazırlanmış bir örnektir; gerçek bir satılık veya kiralık ilan değildir. İhtiyaçlarınızı paylaşın, uygun seçenekleri birlikte değerlendirelim.</p>
                <Link href={propertySearchHref} className="property-showcase-primary-link">Mülk arama formunu inceleyin <span>↗</span></Link>
                <Link href="/mulkumu-satmak-istiyorum" className="property-showcase-secondary-link">Mülkünüzü YESA Realty ile değerlendirin →</Link>
                <div className="property-showcase-aside-note">
                  <span>ÖRNEK SUNUM</span>
                  <p>Bu sayfadaki görseller ve içerik sunum tasarımına aittir; doğrulanmış bir gayrimenkulü temsil etmez.</p>
                </div>
              </div>
              <div className="property-showcase-owner-card">
                <p className="property-showcase-eyebrow">MÜLK SAHİPLERİNE</p>
                <h3>Gayrimenkulünüzü YESA Realty ile değerlendirin.</h3>
                <Link href="/ucretsiz-degerleme">Ücretsiz ön değerlendirme <span>↗</span></Link>
              </div>
            </aside>
          </div>
        </div>

        <section className="property-showcase-related" aria-labelledby="property-showcase-related-title">
          <div className="property-showcase-related-heading">
            <div>
              <p className="property-showcase-eyebrow">YESA REALTY PORTFÖYÜ</p>
              <h2 id="property-showcase-related-title">Diğer portföy <em>sunumlarını</em> keşfedin.</h2>
            </div>
            <Link href="/portfoy">Tüm portföylere dön <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="property-showcase-related-grid">
            {relatedProperties.map((item) => (
              <Link href={`/portfoy/${item.slug}`} className="property-showcase-related-card" key={item.slug}>
                <span
                  className="property-showcase-related-image"
                  role="img"
                  aria-label={item.gallery[0].alt}
                  style={{ backgroundImage: `url("${item.gallery[0].url}")` }}
                >
                  <span>TASARIM ÖRNEĞİ</span>
                </span>
                <span className="property-showcase-related-copy">
                  <small>{item.type}</small>
                  <strong>{item.title}</strong>
                  <span className="property-showcase-related-link">Detayları inceleyin <i aria-hidden="true">↗</i></span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <footer className="property-showcase-footer">
          <Link href="/" className="property-showcase-footer-brand">
            <Image src="/yesa-logo-ivory.png" alt="" width={64} height={64} />
            <span>YESA <small>REALTY</small></span>
          </Link>
          <p>Gayrimenkulde zarif bir yaklaşım. Trabzon, Türkiye.</p>
          <Link href="/portfoy">Diğer portföyler <span>↗</span></Link>
        </footer>
      </div>
    </main>
  );
}
