$ErrorActionPreference = 'Stop'
$projectPath = Join-Path $HOME 'Desktop\yesa-realty'
$cssPath = Join-Path $projectPath 'src\app\globals.css'

if (!(Test-Path $cssPath)) {
    throw "globals.css bulunamadi. Proje klasorunu kontrol et: $projectPath"
}

$utf8 = New-Object System.Text.UTF8Encoding($false)
$css = [System.IO.File]::ReadAllText($cssPath, $utf8)

# Onceki ozel menu denemesini ve bu scriptin eski surumunu kaldir; ayni CSS tekrar tekrar birikmesin.
$css = [System.Text.RegularExpressions.Regex]::Replace(
    $css,
    '(?s)\r?\n?/\* YESA REALTY - NAVIGATION TYPOGRAPHY \*/.*$',
    ''
)
$css = [System.Text.RegularExpressions.Regex]::Replace(
    $css,
    '(?s)\r?\n?/\* YESA REALTY - UNIFIED TYPOGRAPHY v2 \*/.*$',
    ''
)

$typography = @'

/* YESA REALTY - UNIFIED TYPOGRAPHY v2 */
:root {
  --type-body: 18px;
  --type-navigation: 16px;
  --type-ui: 14px;
  --type-caption: 13px;
  --type-small-label: 12px;
  --type-card-title: 27px;
  --type-section-title: clamp(38px, 4vw, 56px);
}

html { font-size: 16px; }
body {
  font-size: var(--type-body);
  line-height: 1.62;
  font-family: var(--reading), Georgia, serif;
}

/* Basliklar: guclu ama birbirleriyle dengeli */
.hero h1 {
  font-size: clamp(56px, 6.4vw, 82px);
  line-height: 1.06;
  letter-spacing: -0.045em;
}
h2,
.intro-copy h2,
.section-heading h2,
.valuation-content h2,
.discover-heading h2,
.closing-inner h2,
.section-heading-centered h2 {
  font-size: var(--type-section-title);
  line-height: 1.13;
  letter-spacing: -0.035em;
}
.category-copy h3,
.discover-item h3,
.service-card h3 {
  font-size: var(--type-card-title);
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.path-card h3 {
  font-size: clamp(34px, 3.5vw, 45px);
  line-height: 1.15;
}

/* Navigasyon ve marka */
.main-nav { gap: clamp(22px, 2.6vw, 38px); }
.main-nav a,
.header-contact {
  font-size: var(--type-navigation);
  line-height: 1.35;
  letter-spacing: 0.015em;
}
.brand-name { font-size: 27px; }
.brand-subname { font-size: 10px; letter-spacing: 0.22em; }

/* Kisa etiketler okunur kalsin; ancak ana metinlerle yarismasin */
.eyebrow {
  font-size: var(--type-small-label);
  line-height: 1.55;
  letter-spacing: 0.15em;
}
.category-number,
.path-number,
.discover-number,
.hero-index {
  font-size: var(--type-caption);
}

/* Aciklamalar ve kart metinleri */
.hero-description,
.intro-copy p,
.heading-description,
.discover-heading > p:not(.eyebrow),
.valuation-content > p:not(.eyebrow),
.closing-inner > p:not(.eyebrow),
.services-intro {
  font-size: 19px;
  line-height: 1.58;
}
.category-copy > span,
.discover-item p,
.service-card p,
.footer-main > p,
.kicker-note {
  font-size: 17px;
  line-height: 1.55;
}
.image-note,
.hero-caption { font-size: 16px; }

/* Buton ve metin baglantilari */
.button,
.text-link,
.underlined-link,
.path-link,
.footer-links a {
  font-size: var(--type-ui);
  line-height: 1.4;
  letter-spacing: 0.025em;
}
.button { min-height: 54px; padding-right: 24px; padding-left: 24px; }
.underlined-link { padding-bottom: 10px; }
.section-footnote,
.footer-bottom {
  font-size: var(--type-caption);
  line-height: 1.5;
}

/* Mobil ve tablet dengesi */
@media (max-width: 1050px) {
  .main-nav { gap: 18px; }
  .main-nav a,
  .header-contact { font-size: 15px; }
}

@media (max-width: 760px) {
  :root {
    --type-body: 17px;
    --type-navigation: 16px;
    --type-card-title: 24px;
    --type-section-title: 39px;
  }
  .hero h1 { font-size: clamp(47px, 10.5vw, 66px); }
  .hero-description,
  .intro-copy p,
  .heading-description,
  .discover-heading > p:not(.eyebrow),
  .valuation-content > p:not(.eyebrow),
  .closing-inner > p:not(.eyebrow),
  .services-intro { font-size: 18px; }
  .hero-caption { font-size: 14px; }
  .mobile-menu { font-size: 16px; }
  .mobile-menu nav { gap: 16px; }
  .mobile-menu nav a { font-size: 16px; line-height: 1.4; }
  .category-copy h3,
  .discover-item h3,
  .service-card h3 { font-size: 23px; }
  .category-copy > span,
  .discover-item p,
  .service-card p,
  .footer-main > p { font-size: 16px; }
  .button,
  .text-link,
  .underlined-link,
  .path-link,
  .footer-links a { font-size: 13px; }
}

@media (max-width: 420px) {
  :root { --type-section-title: 35px; }
  .hero h1 { font-size: 45px; }
  .button { width: 100%; }
  .footer-bottom { font-size: 12px; }
}
'@

$updated = $css.TrimEnd() + $typography + "`r`n"
[System.IO.File]::WriteAllText($cssPath, $updated, (New-Object System.Text.UTF8Encoding($true)))

Write-Host 'YESA Realty tipografi sistemi bastan duzenlendi.' -ForegroundColor Green
Write-Host 'Menu, basliklar, aciklamalar, kartlar ve butonlar ortak yazi olceklerine alindi.' -ForegroundColor Cyan
Write-Host 'Tarayicida Ctrl + F5 ile yenile.' -ForegroundColor Yellow
