import Link from "next/link";
import { createSiteMetadata } from "@/lib/site-metadata";
import { districts } from "./districts";

const selectedNeighborhoodCount = districts.reduce(
  (total, district) => total + (district.neighborhoods?.length ?? 0),
  0,
);

export const metadata = createSiteMetadata({
  title: "Trabzon Bölge Rehberi | YESA Realty",
  description: "Ortahisar, Akçaabat, Yomra, Çarşıbaşı, Vakfıkebir ve Beşikdüzü ilçelerini ve seçilmiş mahallelerini YESA Realty ile keşfedin.",
  canonicalPath: "/bolgeler",
});

export default function RegionsPage() {
  return (
    <main className="region-page">
      <header className="region-header">
        <Link className="region-brand" href="/" aria-label="YESA Realty ana sayfa">
          YESA <span>REALTY</span>
        </Link>
        <nav aria-label="Bölge rehberi menüsü">
          <Link href="/">Ana sayfa</Link>
          <Link href="/mulk-ariyorum">Mülk arıyorum</Link>
          <Link href="/ucretsiz-degerleme">Ücretsiz değerlendirme</Link>
          <Link href="/mahalle-rehberi">Mahalle Rehberi</Link>
          <Link href="/site-yasam-rehberi">Site & Yaşam Rehberi</Link>
          <Link href="/emlak-sozlugu">Türkiye Emlak Sözlüğü</Link>
        </nav>
      </header>

      <section className="region-index-hero">
        <div className="region-shell region-index-hero-inner">
          <div className="region-index-copy">
            <p className="region-eyebrow">
              YESA REALTY <span>·</span> TRABZON YAŞAM REHBERİ
            </p>
            <h1>
              Doğru adres,<br />
              <em>doğru bölgeyi tanımakla başlar.</em>
            </h1>
            <p className="region-hero-text">
              Trabzon’un farklı yaşam çevrelerini ve gayrimenkul bölgelerini
              yakından tanıyın. Size uygun yeri seçerken yalnızca mülkü değil,
              çevresini de birlikte değerlendirelim.
            </p>
            <div className="region-index-actions">
              <a className="region-hero-link" href="#ilceler">
                İlçeleri keşfedin <span>↘</span>
              </a>
              <Link className="region-index-text-link" href="/mulkumu-satmak-istiyorum">
                Mülkünüzü bize emanet edin <span>↗</span>
              </Link>
            </div>
          </div>

          <div
            className="region-index-visual"
            aria-label="Trabzon kıyı ve şehir manzarası"
            role="img"
          >
            <div className="region-index-visual-caption">
              <span>YESA REALTY</span>
              <strong>TRABZON</strong>
              <i>Karadeniz’de yaşamın farklı adresleri</i>
            </div>
          </div>
          <span className="region-hero-caption">KARADENİZ KIYISINDA · TRABZON</span>
        </div>
      </section>

      <section className="region-facts region-shell" aria-label="Rehber kapsamı">
        <div className="region-fact">
          <strong>{String(districts.length).padStart(2, "0")}</strong>
          <span>İLÇE REHBERİ</span>
        </div>
        <div className="region-fact">
          <strong>{String(selectedNeighborhoodCount).padStart(2, "0")}</strong>
          <span>SEÇİLMİŞ MAHALLE</span>
        </div>
        <div className="region-fact region-fact-note">
          <strong>Yerel</strong>
          <span>TRABZON ODAKLI KEŞİF</span>
        </div>
      </section>

      <section className="region-index-content region-shell" id="ilceler">
        <div className="region-section-heading">
          <div>
            <p className="region-eyebrow">ÇALIŞMA BÖLGELERİMİZ</p>
            <h2>Trabzon’u <em>yakından tanıyın.</em></h2>
          </div>
          <p>
            Her ilçenin kendine özgü yaşam dokusunu keşfedin. Bölge rehberleri,
            konum ve çevre hakkında daha bilinçli bir gayrimenkul kararı vermenize
            yardımcı olsun.
          </p>
        </div>

        <div className="region-card-grid">
          {districts.map((district, index) => (
            <a className="region-card" href={`/bolgeler/${district.slug}`} key={district.slug}>
              <div
                className="region-card-image"
                style={{ backgroundImage: `url("${district.image}")` }}
                role="img"
                aria-label={`${district.name} için manzara fotoğrafı`}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <i>TRABZON</i>
              </div>
              <div className="region-card-copy">
                <p>{district.eyebrow}</p>
                <h3>{district.name}</h3>
                <span>{district.shortDescription}</span>
                <div className="region-card-meta">
                  <small>{district.neighborhoods?.length ?? 0} seçilmiş mahalle</small>
                  <b>Rehberi inceleyin <i>↗</i></b>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="region-bottom-callout">
          <div className="region-bottom-copy">
            <p className="region-eyebrow">YESA REALTY İLE GÜVENLE İLERLEYİN</p>
            <h2>Mülkünüz için doğru <em>başlangıcı yapın.</em></h2>
            <p>Gayrimenkulünüzü tanıyalım, değerini birlikte değerlendirelim ve doğru alıcılarla buluşturalım.</p>
          </div>
          <div className="region-bottom-actions">
            <Link className="region-bottom-primary" href="/ucretsiz-degerleme">
              Ücretsiz değerlendirme <span>↗</span>
            </Link>
            <Link className="region-bottom-secondary" href="/mulk-ariyorum">
              Mülk arıyorum
            </Link>
          </div>
        </div>
      </section>

      <footer className="region-footer">
        <Link className="region-brand" href="/">
          YESA <span>REALTY</span>
        </Link>
        <span>Gayrimenkulde zarif bir yaklaşım · Trabzon</span>
      </footer>
    </main>
  );
}
