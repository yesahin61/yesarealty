import Link from "next/link";
import { notFound } from "next/navigation";

const properties = {
  "ornek-konut": {
    type: "SATILIK · KONUT",
    title: "Modern yaşam için seçkin bir adres",
    location: "Trabzon",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600210641788-6a5b3c1a4f5b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
    ],
    summary: "Aydınlık yaşam alanları ve özenli mimari detaylar için tasarlanmış örnek portföy sunumu.",
    slug: "ornek-konut",
  },
  "ornek-villa": {
    type: "SATILIK · MÜSTAKİL",
    title: "Size ait, sakin ve özel bir yaşam",
    location: "Trabzon",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
    ],
    summary: "Bağımsız yaşam fikrini öne çıkaran, fotoğraf ve açıklama alanlarıyla zenginleştirilmiş örnek portföy sunumu.",
    slug: "ornek-villa",
  },
  "ornek-arsa": {
    type: "SATILIK · ARSA",
    title: "Geleceğe değer katacak bir alan",
    location: "Trabzon",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=90",
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=90",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
    ],
    summary: "Arsa portföyleri için konum, imar ve parsel bilgilerini öne çıkaracak örnek detay sayfası.",
    slug: "ornek-arsa",
  },
} as const;

export function generateStaticParams() {
  return Object.keys(properties).map((slug) => ({ slug }));
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties[slug as keyof typeof properties];

  if (!property) notFound();

  return (
    <main className="property-detail-page">
      <div className="property-detail-shell">
        <header className="property-detail-header">
          <Link href="/" className="property-detail-brand" aria-label="YESA Realty ana sayfa">
            <span className="property-detail-brand-name">YESA REALTY</span>
            <span className="property-detail-brand-sub">GAYRİMENKUL DANIŞMANLIĞI</span>
          </Link>
          <Link href="/#portfoyler" className="property-detail-back">← Portföylere dön</Link>
        </header>

        <nav className="property-detail-breadcrumb" aria-label="Sayfa konumu">
          <Link href="/">Ana Sayfa</Link><span>/</span><Link href="/#portfoyler">Portföyler</Link><span>/</span><strong>{property.type}</strong>
        </nav>

        <section className="property-detail-heading">
          <div>
            <p className="property-detail-eyebrow">{property.type}</p>
            <h1>{property.title}</h1>
            <p className="property-detail-location">{property.location} · Detaylı konum bilgisi ilan kaydında belirtilecek</p>
          </div>
          <span className="property-detail-demo">TASARIM ÖRNEĞİ</span>
        </section>

        <section className="property-detail-gallery" aria-label="Gayrimenkul fotoğraf galerisi">
          <div className="property-detail-gallery-main" style={{ backgroundImage: `url("${property.gallery[0]}")` }} />
          <div className="property-detail-gallery-side">
            <div style={{ backgroundImage: `url("${property.gallery[1]}")` }} />
            <div style={{ backgroundImage: `url("${property.gallery[2]}")` }} />
          </div>
        </section>

        <div className="property-detail-layout">
          <div className="property-detail-main-column">
            <section className="property-detail-section">
              <p className="property-detail-eyebrow">PORTFÖY HAKKINDA</p>
              <h2>Her ayrıntısı düşünülmüş bir sunum.</h2>
              <p>{property.summary}</p>
              <p>Bu sayfa şu anda ilan detay tasarımını göstermektedir. Gerçek portföy yayınlandığında açıklama, oda sayısı, net ve brüt alan, bina yaşı, kat, ısıtma ve diğer doğrulanmış bilgiler bu alanda gösterilecektir.</p>
            </section>

            <section className="property-detail-section property-detail-spec-section">
              <p className="property-detail-eyebrow">GAYRİMENKUL ÖZELLİKLERİ</p>
              <h2>İlanın öne çıkan bilgileri</h2>
              <div className="property-detail-spec-grid">
                {[
                  ["Oda sayısı", "İlan bilgisi eklenecek"],
                  ["Brüt / net alan", "İlan bilgisi eklenecek"],
                  ["Bina yaşı", "İlan bilgisi eklenecek"],
                  ["Bulunduğu kat", "İlan bilgisi eklenecek"],
                  ["Isıtma", "İlan bilgisi eklenecek"],
                  ["Tapu / imar", "İlan türüne göre eklenecek"],
                ].map(([label, value]) => (
                  <div className="property-detail-spec" key={label}>
                    <span>{label}</span><strong>{value}</strong>
                  </div>
                ))}
              </div>
            </section>

            <section className="property-detail-location-card">
              <div>
                <p className="property-detail-eyebrow">KONUM VE ÇEVRE</p>
                <h2>Konum bilgisi ve yakın çevre</h2>
                <p>İlanın harita işareti, hastane, okul, market ve ulaşım noktalarına mesafeleri doğrulanmış konum verisi eklendiğinde burada gösterilecek.</p>
              </div>
              <div className="property-detail-map-placeholder"><span>Harita</span><small>Konum bilgisi eklenecek</small></div>
            </section>
          </div>

          <aside className="property-detail-contact-card">
            <p className="property-detail-eyebrow">YESA REALTY</p>
            <h2>Bu portföy hakkında bilgi alın.</h2>
            <p>Gayrimenkulün güncel durumu, detayları ve yerinde görüntüleme seçenekleri için ekibimizle iletişime geçin.</p>
            <Link href="/#iletisim" className="property-detail-primary-button">İletişime geçin <span>↗</span></Link>
            <Link href="/#degerlendirme" className="property-detail-secondary-link">Kendi mülkünüzü değerlendirin →</Link>
            <div className="property-detail-contact-note">İlan fiyatı ve tüm özellikler, gerçek portföy kaydı oluşturulduğunda yayınlanacaktır.</div>
          </aside>
        </div>

        <footer className="property-detail-footer">
          <Link href="/" className="property-detail-footer-brand">YESA REALTY</Link>
          <span>Gayrimenkulde güven, doğru danışmanlık.</span>
          <Link href="/#portfoyler">Diğer portföyler →</Link>
        </footer>
      </div>
    </main>
  );
}