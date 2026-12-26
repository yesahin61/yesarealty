$ErrorActionPreference = 'Stop'
$projectPath = Join-Path $HOME 'Desktop\yesa-realty'
$appPath = Join-Path $projectPath 'src\app'
$pagePath = Join-Path $appPath 'page.tsx'
$cssPath = Join-Path $appPath 'globals.css'
$detailDir = Join-Path $appPath 'portfoy\[slug]'
$detailPagePath = Join-Path $detailDir 'page.tsx'

if (!(Test-Path $pagePath) -or !(Test-Path $cssPath)) {
    throw "YESA Realty proje dosyalari bulunamadi. Proje klasorunu kontrol et: $projectPath"
}

$utf8 = New-Object System.Text.UTF8Encoding($false)
$page = [System.IO.File]::ReadAllText($pagePath, $utf8)
$css = [System.IO.File]::ReadAllText($cssPath, $utf8)

# Portfoy kartlarini kendi detay sayfalarina bagla. Tam olarak uc kart beklenir.
$articleMatches = [regex]::Matches($page, '(?s)<article className="listing-card(?: listing-card-featured)?">.*?</article>')
if ($articleMatches.Count -ne 3) {
    throw "Portfoy kartlari beklenen uc kart olarak bulunamadi. Dosyalar degistirilmedi. Guncel page.tsx yapisini kontrol et."
}

$slugs = @('ornek-konut', 'ornek-villa', 'ornek-arsa')
for ($i = $articleMatches.Count - 1; $i -ge 0; $i--) {
    $match = $articleMatches[$i]
    $article = $match.Value
    $article = $article.Replace('href="#iletisim"', ('href="/portfoy/' + $slugs[$i] + '"'))
    $page = $page.Substring(0, $match.Index) + $article + $page.Substring($match.Index + $match.Length)
}

[System.IO.File]::WriteAllText($pagePath, $page, $utf8)

New-Item -ItemType Directory -Path $detailDir -Force | Out-Null

$detailPage = @'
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
'@

[System.IO.File]::WriteAllText($detailPagePath, $detailPage, $utf8)

# Detay sayfasi stillerini tekil bir blok halinde ekle; tekrar calistirilabilir olsun.
$css = [regex]::Replace($css, '(?s)\r?\n?/\* YESA REALTY - PROPERTY DETAIL V1 \*/.*$', '')
$detailCss = @'

/* YESA REALTY - PROPERTY DETAIL V1 */
.property-detail-page { min-height: 100vh; background: #fbfaf6; color: #29382f; }
.property-detail-shell { width: min(1320px, calc(100% - 64px)); margin: 0 auto; }
.property-detail-header { min-height: 104px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e8e5dc; }
.property-detail-brand { display: flex; flex-direction: column; gap: 4px; color: #173e34; }
.property-detail-brand-name, .property-detail-footer-brand { font-family: var(--display, Georgia, serif); font-size: 27px; letter-spacing: .09em; }
.property-detail-brand-sub { font-family: var(--sans, Arial, sans-serif); font-size: 9px; letter-spacing: .2em; }
.property-detail-back, .property-detail-breadcrumb, .property-detail-footer { font-family: var(--sans, Arial, sans-serif); }
.property-detail-back { color: #36584a; font-size: 14px; }
.property-detail-breadcrumb { display: flex; flex-wrap: wrap; gap: 11px; padding: 26px 0 34px; color: #8a8d82; font-size: 13px; }
.property-detail-breadcrumb a { color: #536b5e; }
.property-detail-breadcrumb strong { color: #8c8067; font-weight: 600; }
.property-detail-heading { display: flex; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: 27px; }
.property-detail-eyebrow { margin: 0 0 12px; color: #918366; font-family: var(--sans, Arial, sans-serif); font-size: 11px; font-weight: 600; letter-spacing: .15em; }
.property-detail-heading h1 { max-width: 850px; margin: 0; color: #25382e; font-family: var(--serif, Georgia, serif); font-size: clamp(39px, 5.2vw, 68px); font-weight: 400; line-height: 1.08; letter-spacing: -.035em; }
.property-detail-location { margin: 14px 0 0; color: #777d73; font-size: 16px; }
.property-detail-demo { flex: 0 0 auto; padding: 9px 12px; border: 1px solid #d9d2c2; color: #7b7059; font-family: var(--sans, Arial, sans-serif); font-size: 10px; letter-spacing: .1em; }
.property-detail-gallery { display: grid; grid-template-columns: minmax(0, 1.65fr) minmax(240px, .85fr); gap: 12px; height: clamp(360px, 43vw, 570px); }
.property-detail-gallery-main, .property-detail-gallery-side > div { min-width: 0; background-position: center; background-size: cover; background-color: #e5e4dc; }
.property-detail-gallery-side { display: grid; grid-template-rows: 1fr 1fr; gap: 12px; min-height: 0; }
.property-detail-layout { display: grid; grid-template-columns: minmax(0, 1fr) 350px; align-items: start; gap: clamp(34px, 5vw, 78px); padding: 64px 0 82px; }
.property-detail-main-column { min-width: 0; }
.property-detail-section { padding: 0 0 42px; margin: 0 0 42px; border-bottom: 1px solid #e7e4dc; }
.property-detail-section h2, .property-detail-location-card h2, .property-detail-contact-card h2 { margin: 0 0 17px; color: #283a30; font-family: var(--serif, Georgia, serif); font-size: clamp(30px, 3vw, 40px); font-weight: 400; line-height: 1.15; letter-spacing: -.025em; }
.property-detail-section > p:not(.property-detail-eyebrow), .property-detail-location-card p:not(.property-detail-eyebrow), .property-detail-contact-card > p:not(.property-detail-eyebrow) { max-width: 760px; color: #6f776e; font-size: 17px; line-height: 1.75; }
.property-detail-spec-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); border-top: 1px solid #e7e4dc; }
.property-detail-spec { display: flex; flex-direction: column; gap: 7px; padding: 18px 20px 18px 0; border-bottom: 1px solid #e7e4dc; }
.property-detail-spec span { color: #85877e; font-family: var(--sans, Arial, sans-serif); font-size: 12px; }
.property-detail-spec strong { color: #35483d; font-size: 16px; font-weight: 500; }
.property-detail-location-card { display: grid; grid-template-columns: minmax(0, 1fr) 240px; align-items: center; gap: 28px; padding: 30px; background: #f1f0e9; }
.property-detail-location-card h2 { font-size: 32px; }
.property-detail-location-card p:not(.property-detail-eyebrow) { margin-bottom: 0; font-size: 15px; }
.property-detail-map-placeholder { display: flex; min-height: 150px; flex-direction: column; justify-content: center; align-items: center; gap: 8px; background: #e3e5dc; color: #4e6858; }
.property-detail-map-placeholder span { font-family: var(--serif, Georgia, serif); font-size: 27px; }
.property-detail-map-placeholder small { font-family: var(--sans, Arial, sans-serif); font-size: 11px; }
.property-detail-contact-card { position: sticky; top: 24px; padding: 30px 27px; background: #f1f0e9; border: 1px solid #e6e2d8; }
.property-detail-contact-card h2 { font-size: 34px; }
.property-detail-contact-card > p:not(.property-detail-eyebrow) { font-size: 15px; line-height: 1.7; }
.property-detail-primary-button { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-top: 26px; padding: 17px 19px; background: #174638; color: #fff; font-family: var(--sans, Arial, sans-serif); font-size: 14px; }
.property-detail-primary-button span { font-size: 18px; }
.property-detail-secondary-link { display: inline-block; margin-top: 20px; color: #385d4d; font-family: var(--sans, Arial, sans-serif); font-size: 13px; }
.property-detail-contact-note { margin-top: 25px; padding-top: 18px; border-top: 1px solid #dedbd1; color: #87877d; font-family: var(--sans, Arial, sans-serif); font-size: 11px; line-height: 1.6; }
.property-detail-footer { display: flex; justify-content: space-between; align-items: center; gap: 20px; padding: 25px 0 35px; border-top: 1px solid #e8e5dc; color: #798077; font-size: 12px; }
.property-detail-footer-brand { color: #173e34; font-size: 20px; }
.property-detail-footer a:last-child { color: #36584a; }
@media (max-width: 900px) {
  .property-detail-layout { grid-template-columns: minmax(0, 1fr) 300px; gap: 28px; }
  .property-detail-location-card { grid-template-columns: 1fr; }
  .property-detail-map-placeholder { min-height: 120px; }
}
@media (max-width: 700px) {
  .property-detail-shell { width: min(100% - 36px, 600px); }
  .property-detail-header { min-height: 82px; }
  .property-detail-brand-name { font-size: 22px; }
  .property-detail-back { font-size: 12px; }
  .property-detail-breadcrumb { padding: 20px 0 25px; font-size: 11px; }
  .property-detail-heading { align-items: flex-start; flex-direction: column; gap: 15px; }
  .property-detail-heading h1 { font-size: clamp(36px, 10vw, 49px); }
  .property-detail-gallery { grid-template-columns: 1fr; grid-template-rows: 300px 120px; height: auto; }
  .property-detail-gallery-side { grid-template-columns: 1fr 1fr; grid-template-rows: 1fr; }
  .property-detail-layout { grid-template-columns: 1fr; padding: 42px 0 55px; }
  .property-detail-contact-card { position: static; }
  .property-detail-spec-grid { grid-template-columns: 1fr 1fr; }
  .property-detail-location-card { padding: 22px; }
  .property-detail-section h2, .property-detail-location-card h2 { font-size: 32px; }
  .property-detail-section > p:not(.property-detail-eyebrow) { font-size: 16px; }
  .property-detail-footer { align-items: flex-start; flex-direction: column; }
}
'@

$css = $css.TrimEnd() + $detailCss + "`r`n"
[System.IO.File]::WriteAllText($cssPath, $css, $utf8)

Write-Host 'YESA Realty ilan detay sayfasi olusturuldu.' -ForegroundColor Green
Write-Host 'Portfoy kartlari artik kendi detay sayfalarina aciliyor:' -ForegroundColor Cyan
Write-Host '  /portfoy/ornek-konut' -ForegroundColor Yellow
Write-Host '  /portfoy/ornek-villa' -ForegroundColor Yellow
Write-Host '  /portfoy/ornek-arsa' -ForegroundColor Yellow
Write-Host 'Bunlar tasarim ornegidir; gercek ilan verileri ve harita daha sonra yonetim paneline baglanacak.' -ForegroundColor DarkYellow
Write-Host 'Tarayicida Ctrl + F5 ile yenile.' -ForegroundColor Cyan
