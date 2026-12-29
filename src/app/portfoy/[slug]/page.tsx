import Image from "next/image";
import { createSiteMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import PortfolioShowcaseGallery from "../PortfolioShowcaseGallery";
import SharePortfolioButton from "../SharePortfolioButton";
import { notFound } from "next/navigation";
import { getPortfolioTypeLabel, portfolioCategoryLabels, portfolioShowcaseProperties } from "@/lib/portfolio-showcase-data";

export function generateStaticParams() {
  return portfolioShowcaseProperties.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = portfolioShowcaseProperties.find((item) => item.slug === slug);
  if (!property) {
    return {
      title: "Portföy bulunamadı | YESA Realty",
      robots: { index: false, follow: false },
    };
  }

  const title = `${property.title} | YESA Realty`;
  const description = `${getPortfolioTypeLabel(property)} · ${property.location}. ${property.summary} Bu sayfa tasarım örneğidir; gerçek ilan değildir.`;
  const image = property.gallery[0];

  return {
    ...createSiteMetadata({
      title,
      description,
      canonicalPath: `/portfoy/${property.slug}`,
    }),
    openGraph: {
      type: "website",
      locale: "tr_TR",
      siteName: "YESA Realty",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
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
  const property = portfolioShowcaseProperties.find((item) => item.slug === slug);

  if (!property) notFound();

  const operationValue = property.operation;
  const operationLabel = property.operation.toLocaleUpperCase("tr-TR");
  const categoryLabel = portfolioCategoryLabels[property.category];
  const propertyTypeLabel = getPortfolioTypeLabel(property);
  const searchTypeByCategory: Record<string, string> = {
    KONUT: "Daire",
    "MÜSTAKİL KONUT": "Villa / Müstakil",
    ARSA: "Arsa",
    TİCARİ: "İş yeri",
  };
  const searchTypeValue = searchTypeByCategory[categoryLabel] ?? "Diğer";
  const propertySearchHref = `/mulk-ariyorum?operation=${encodeURIComponent(operationValue)}&propertyType=${encodeURIComponent(searchTypeValue)}`;
  const relatedProperties = portfolioShowcaseProperties.filter((item) => item.slug !== property.slug);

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
            <strong>{propertyTypeLabel}</strong>
          </nav>

          <section className="property-showcase-heading">
            <div className="property-showcase-title-group">
              <p className="property-showcase-eyebrow">YESA REALTY SUNUM ÖRNEĞİ <span>·</span> {propertyTypeLabel}</p>
              <h1>{property.title}</h1>
              <p className="property-showcase-location"><span aria-hidden="true">⌖</span> {property.location} <i>·</i> Detaylı konum ilan kaydında belirtilecektir</p>
              <SharePortfolioButton
                title={property.title}
                description={`${property.summary} Bu sayfa tasarım örneğidir; gerçek ilan değildir.`}
              />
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
                  <small>{getPortfolioTypeLabel(item)}</small>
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
