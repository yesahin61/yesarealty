import Link from "next/link";
import { createSiteMetadata } from "@/lib/site-metadata";
import { notFound } from "next/navigation";
import { districts } from "../districts";

export const instant = false;

export async function generateStaticParams() {
  return districts.map((district) => ({ slug: district.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const district = districts.find((item) => item.slug === slug);
  if (!district) {
    return {
      title: "Bölge bulunamadı | YESA Realty",
      robots: { index: false, follow: false },
    };
  }
  return createSiteMetadata({
    title: `${district.name} Bölge Rehberi | YESA Realty`,
    description: district.shortDescription,
    canonicalPath: `/bolgeler/${district.slug}`, 
  });
}

export default async function DistrictDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const district = districts.find((item) => item.slug === slug);
  if (!district) notFound();

  const districtQuery = `?district=${encodeURIComponent(district.name)}`;

  return (
    <main className="region-page">
      <header className="region-header">
        <Link className="region-brand" href="/">YESA <span>REALTY</span></Link>
        <nav aria-label="Bölge rehberi menüsü">
          <Link href="/bolgeler">Tüm bölgeler</Link>
          <Link href={`/mulk-ariyorum${districtQuery}`}>Mülk arıyorum</Link>
          <Link href="/">Ana sayfa</Link>
        </nav>
      </header>

      <section className="region-detail-hero">
        <div className="region-detail-image" style={{ backgroundImage: `url("${district.image}")` }} role="img" aria-label={`${district.name} manzarası`} />
        <div className="region-detail-shade" />
        <div className="region-detail-hero-copy region-shell">
          <p className="region-eyebrow">{district.eyebrow} <span>·</span> TRABZON</p>
          <h1>{district.name}<br /><em>Bölge Rehberi</em></h1>
          <p>{district.shortDescription}</p>
          <Link href="/bolgeler">← Tüm bölgelere dön</Link>
        </div>
      </section>

      <div className="region-shell region-breadcrumb"><Link href="/">Ana sayfa</Link><span>/</span><Link href="/bolgeler">Bölgeler</Link><span>/</span><strong>{district.name}</strong></div>

      <section className="region-detail-content region-shell">
        <article className="region-detail-main">
          <p className="region-eyebrow">BÖLGEYİ TANIYIN</p>
          <h2>{district.livingTitle}</h2>
          <p className="region-body-copy">{district.description}</p>

          <div className="region-highlights">
            {district.highlights.map((item, index) => (
              <div className="region-highlight" key={item}>
                <span>0{index + 1}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>

          <section className="region-neighborhood-panel">
            <p className="region-eyebrow">MAHALLE VE GÜNLÜK YAŞAM</p>
            <h2>{district.livingTitle}</h2>
            <p>{district.livingText}</p>
            <div className="region-info-tags"><span>Ulaşım</span><span>Sağlık</span><span>Eğitim</span><span>Alışveriş</span><span>Sosyal yaşam</span></div>
          </section>

          {/* YESA_SELECTED_NEIGHBORHOODS */}
          <section className="yesa-neighborhoods">
            <div className="yesa-neighborhoods-heading">
              <p className="region-eyebrow">{"YESA REALTY \u00b7 MAHALLE REHBER\u0130"}</p>
              <h2>Mahalleleri <em>{"ke\u015ffedin."}</em></h2>
              <p>{"\u0130l\u00e7ede \u00f6ne \u00e7\u0131kan mahalleleri tan\u0131y\u0131n, arad\u0131\u011f\u0131n\u0131z m\u00fclk i\u00e7in bizimle ileti\u015fime ge\u00e7in."}</p>
            </div>
            <div className="yesa-neighborhood-grid">
              {district.neighborhoods.map((neighborhood, index) => (
                <a className="yesa-neighborhood-card" href={`/mulk-ariyorum?district=${encodeURIComponent(district.name)}&neighborhood=${encodeURIComponent(neighborhood)}`} key={neighborhood}>
                  <span>{String(index+1).padStart(2,"0")}</span><strong>{neighborhood}</strong><i aria-hidden="true">{"\u2197"}</i>
                </a>
              ))}
            </div>
          </section>

          <div className="region-source">
            <span>Başvurulan kaynak</span>
            <a href={district.sourceUrl} target="_blank" rel="noreferrer">{district.sourceLabel} ↗</a>
            <p>Mahalle ve yakın çevre ayrıntıları, ilgili adres için ayrıca doğrulanmalıdır. Bu sayfada doğrulanmamış mesafe veya olanak bilgisi gösterilmez.</p>
          </div>
        </article>

        <aside className="region-action-card">
          <p className="region-eyebrow">YESA REALTY İLE</p>
          <h2>Bu bölgede doğru adresi <em>birlikte bulalım.</em></h2>
          <p>Aradığınız gayrimenkulün özelliklerini ve tercihlerinizi bize iletin. Size uygun portföyleri birlikte değerlendirelim.</p>
          <Link className="region-primary-link" href={`/mulk-ariyorum${districtQuery}`}>Mülk arıyorum <span>↗</span></Link>
          <Link className="region-secondary-link" href={`/mulkumu-satmak-istiyorum${districtQuery}`}>Mülkümü satmak istiyorum</Link>
          <Link className="region-secondary-link" href={`/ucretsiz-degerleme${districtQuery}`}>Ücretsiz değerlendirme</Link>
        </aside>
      </section>

      <footer className="region-footer">
        <Link className="region-brand" href="/">YESA <span>REALTY</span></Link>
        <Link href="/bolgeler">Bölge rehberinin tamamı</Link>
      </footer>
    </main>
  );
}

