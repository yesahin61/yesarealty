$ErrorActionPreference = "Stop"
$projectPath = Join-Path $HOME "Desktop\yesa-realty"
$appPath = Join-Path $projectPath "src\app"
$pagePath = Join-Path $appPath "page.tsx"
$cssPath = Join-Path $appPath "globals.css"

if (!(Test-Path $pagePath) -or !(Test-Path $cssPath)) {
    throw "YESA Realty dosyalari bulunamadi. Masaustundeki yesa-realty klasorunu kontrol et."
}

# Dosyalari UTF-8 olarak oku. Sayfanin geri kalanina dokunmadan yalnizca portfoy bolumunu yenile.
$utf8 = New-Object System.Text.UTF8Encoding($false)
$page = [System.IO.File]::ReadAllText($pagePath, $utf8)
$css = [System.IO.File]::ReadAllText($cssPath, $utf8)

$startToken = '      <section className="portfolio-section section-space" id="portfoyler">'
$endToken = '      <section className="valuation-section" id="degerlendirme">'
$startIndex = $page.IndexOf($startToken)
$endIndex = $page.IndexOf($endToken)

if ($startIndex -lt 0 -or $endIndex -lt 0 -or $endIndex -le $startIndex) {
    throw "Portfoy bolumunun yeri beklenen yapida bulunamadi. Dosyalar degistirilmedi. page.tsx icerigini bana gonder."
}

$portfolioSection = @'
      <section className="portfolio-section section-space" id="portfoyler">
        <div className="page-shell">
          <div className="portfolio-heading">
            <div className="portfolio-heading-copy">
              <p className="eyebrow">YESA REALTY SEÇKİSİ</p>
              <h2>Öne çıkan <em>portföyler.</em></h2>
              <p className="portfolio-intro">
                Her mülkü yalnızca özellikleriyle değil, sunduğu yaşam ve taşıdığı değerle ele alıyoruz.
              </p>
            </div>
            <a className="portfolio-all-link" href="#iletisim">
              Portföy danışmanlığı alın <ArrowIcon />
            </a>
          </div>

          <div className="listing-grid">
            <article className="listing-card listing-card-featured">
              <a className="listing-image-link" href="#iletisim" aria-label="Örnek konut portföyü hakkında bilgi alın">
                <div className="listing-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=88')" }} />
                <span className="listing-badge">ÖRNEK İLAN TASARIMI</span>
                <span className="listing-image-arrow"><ArrowIcon /></span>
              </a>
              <div className="listing-content">
                <div className="listing-topline">
                  <span>SATILIK · KONUT</span>
                  <span>TRABZON</span>
                </div>
                <h3>Modern yaşam için seçkin bir adres</h3>
                <p className="listing-location">Mahalle ve konum bilgisi eklenecek</p>
                <div className="listing-specs">
                  <span>Oda bilgisi</span>
                  <span>m² bilgisi</span>
                  <span>Bina yaşı</span>
                </div>
                <div className="listing-bottom">
                  <div className="listing-price-wrap">
                    <span>FİYAT</span>
                    <strong>İlan eklendiğinde gösterilecek</strong>
                  </div>
                  <a href="#iletisim" className="listing-detail-link">Bilgi alın <ArrowIcon /></a>
                </div>
              </div>
            </article>

            <article className="listing-card">
              <a className="listing-image-link" href="#iletisim" aria-label="Örnek villa portföyü hakkında bilgi alın">
                <div className="listing-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=88')" }} />
                <span className="listing-badge">ÖRNEK İLAN TASARIMI</span>
                <span className="listing-image-arrow"><ArrowIcon /></span>
              </a>
              <div className="listing-content">
                <div className="listing-topline">
                  <span>SATILIK · MÜSTAKİL</span>
                  <span>TRABZON</span>
                </div>
                <h3>Size ait, sakin ve özel bir yaşam</h3>
                <p className="listing-location">Mahalle ve konum bilgisi eklenecek</p>
                <div className="listing-specs">
                  <span>Oda bilgisi</span>
                  <span>m² bilgisi</span>
                  <span>Arsa alanı</span>
                </div>
                <div className="listing-bottom">
                  <div className="listing-price-wrap">
                    <span>FİYAT</span>
                    <strong>İlan eklendiğinde gösterilecek</strong>
                  </div>
                  <a href="#iletisim" className="listing-detail-link">Bilgi alın <ArrowIcon /></a>
                </div>
              </div>
            </article>

            <article className="listing-card">
              <a className="listing-image-link" href="#iletisim" aria-label="Örnek arsa portföyü hakkında bilgi alın">
                <div className="listing-image" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=88')" }} />
                <span className="listing-badge">ÖRNEK İLAN TASARIMI</span>
                <span className="listing-image-arrow"><ArrowIcon /></span>
              </a>
              <div className="listing-content">
                <div className="listing-topline">
                  <span>SATILIK · ARSA</span>
                  <span>TRABZON</span>
                </div>
                <h3>Geleceğe değer katacak bir alan</h3>
                <p className="listing-location">Mahalle ve konum bilgisi eklenecek</p>
                <div className="listing-specs">
                  <span>m² bilgisi</span>
                  <span>İmar bilgisi</span>
                  <span>Yol durumu</span>
                </div>
                <div className="listing-bottom">
                  <div className="listing-price-wrap">
                    <span>FİYAT</span>
                    <strong>İlan eklendiğinde gösterilecek</strong>
                  </div>
                  <a href="#iletisim" className="listing-detail-link">Bilgi alın <ArrowIcon /></a>
                </div>
              </div>
            </article>
          </div>

          <p className="portfolio-prototype-note">
            Bu kartlar ilan vitrininin tasarım örneğidir. Gerçek portföyler yönetim paneli tamamlandığında fotoğraf, fiyat ve doğrulanmış özellikleriyle yayınlanacaktır.
          </p>
        </div>
      </section>

'@

$page = $page.Substring(0, $startIndex) + $portfolioSection + $page.Substring($endIndex)

# Bu bolum daha once calistirildiysa eski ekini temizle ve tek bir guncel stil blogu ekle.
$css = [System.Text.RegularExpressions.Regex]::Replace(
    $css,
    '(?s)\r?\n?/\* YESA REALTY - PORTFOLIO VITRINE V1 \*/.*$',
    ''
)

$portfolioCss = @'

/* YESA REALTY - PORTFOLIO VITRINE V1 */
.portfolio-section { background: #fffefa; }
.portfolio-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 36px;
  margin-bottom: 42px;
}
.portfolio-heading-copy { max-width: 720px; }
.portfolio-heading h2 {
  margin: 13px 0 14px;
  color: #252c27;
  font-family: var(--serif);
  font-size: clamp(42px, 4.5vw, 60px);
  line-height: 1.12;
  letter-spacing: -.04em;
}
.portfolio-heading h2 em { color: var(--forest); font-family: var(--display); }
.portfolio-intro {
  max-width: 570px;
  margin: 0;
  color: #74796f;
  font-size: 19px;
  line-height: 1.55;
}
.portfolio-all-link {
  display: inline-flex;
  align-items: center;
  gap: 13px;
  flex: 0 0 auto;
  padding: 0 0 10px;
  border-bottom: 1px solid #b9ad92;
  color: var(--forest);
  font-family: var(--sans);
  font-size: 14px;
  letter-spacing: .025em;
}
.listing-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}
.listing-card {
  min-width: 0;
  overflow: hidden;
  background: #f8f7f3;
  border: 1px solid #ebe8df;
  transition: transform .25s ease, box-shadow .25s ease;
}
.listing-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 42px rgba(31, 48, 39, .09);
}
.listing-image-link {
  position: relative;
  display: block;
  overflow: hidden;
  aspect-ratio: 1.32 / 1;
  background: #d9ddd5;
}
.listing-image {
  position: absolute;
  inset: 0;
  background-position: center;
  background-size: cover;
  transition: transform .65s cubic-bezier(.2,.7,.2,1);
}
.listing-card:hover .listing-image { transform: scale(1.045); }
.listing-badge {
  position: absolute;
  top: 17px;
  left: 17px;
  padding: 8px 10px;
  background: rgba(248, 247, 243, .94);
  color: #385247;
  font-family: var(--sans);
  font-size: 10px;
  letter-spacing: .09em;
}
.listing-image-arrow {
  position: absolute;
  right: 17px;
  bottom: 17px;
  display: grid;
  width: 39px;
  height: 39px;
  place-items: center;
  border: 1px solid rgba(255,255,255,.85);
  border-radius: 50%;
  color: white;
  background: rgba(21, 47, 39, .22);
}
.listing-content { padding: 22px 23px 20px; }
.listing-topline {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: #8b8067;
  font-family: var(--sans);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .11em;
}
.listing-content h3 {
  min-height: 2.45em;
  margin: 14px 0 7px;
  color: #26372f;
  font-family: var(--serif);
  font-size: clamp(23px, 2vw, 28px);
  font-weight: 400;
  line-height: 1.22;
  letter-spacing: -.025em;
}
.listing-location {
  margin: 0;
  color: #7c8178;
  font-size: 16px;
  line-height: 1.45;
}
.listing-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 19px 0 20px;
  padding-bottom: 19px;
  border-bottom: 1px solid #e5e2d9;
}
.listing-specs span {
  padding: 7px 9px;
  background: #eeede7;
  color: #59665c;
  font-size: 13px;
  line-height: 1.3;
}
.listing-bottom {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 12px;
}
.listing-price-wrap { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
.listing-price-wrap span {
  color: #999486;
  font-family: var(--sans);
  font-size: 10px;
  letter-spacing: .12em;
}
.listing-price-wrap strong {
  color: #344c40;
  font-family: var(--display);
  font-size: 17px;
  font-weight: 500;
  line-height: 1.25;
}
.listing-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: 0 0 auto;
  color: var(--forest);
  font-family: var(--sans);
  font-size: 12px;
  letter-spacing: .02em;
}
.listing-detail-link .arrow-icon { width: 15px; height: 15px; }
.portfolio-prototype-note {
  margin: 22px 0 0;
  color: #929187;
  font-family: var(--sans);
  font-size: 12px;
  line-height: 1.55;
}

@media (max-width: 1000px) {
  .listing-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
  .listing-card-featured { grid-column: span 2; }
  .listing-card-featured .listing-image-link { aspect-ratio: 2.05 / 1; }
}
@media (max-width: 760px) {
  .portfolio-heading { align-items: flex-start; flex-direction: column; gap: 20px; margin-bottom: 28px; }
  .portfolio-heading h2 { font-size: 40px; }
  .portfolio-intro { font-size: 18px; }
  .portfolio-all-link { font-size: 13px; }
  .listing-grid { grid-template-columns: 1fr; gap: 17px; }
  .listing-card-featured { grid-column: auto; }
  .listing-card-featured .listing-image-link,
  .listing-image-link { aspect-ratio: 1.45 / 1; }
  .listing-content { padding: 20px 19px 19px; }
  .listing-content h3 { min-height: 0; font-size: 25px; }
  .listing-bottom { align-items: flex-start; flex-direction: column; }
  .listing-detail-link { margin-top: 3px; }
}
'@

$css = $css.TrimEnd() + $portfolioCss + "`r`n"
[System.IO.File]::WriteAllText($pagePath, $page, $utf8)
[System.IO.File]::WriteAllText($cssPath, $css, $utf8)

Write-Host "YESA Realty portfoy vitrini yeniden tasarlandi." -ForegroundColor Green
Write-Host "Uc farkli portfoy karti, okunakli ozellikler ve mobil duzen eklendi." -ForegroundColor Cyan
Write-Host "Kartlar acikca ornek olarak isaretlendi; gercek ilan verisi eklenince dinamik hale getirilecek." -ForegroundColor Yellow
Write-Host "Tarayicida Ctrl + F5 ile yenile." -ForegroundColor Yellow
