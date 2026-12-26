$ErrorActionPreference = "Stop"
$projectPath = Join-Path $HOME "Desktop\yesa-realty"
$appPath = Join-Path $projectPath "src\app"

if (!(Test-Path (Join-Path $appPath "page.tsx"))) {
    throw "Proje dosyasi bulunamadi. Once C:\Users\<kullanici>\Desktop\yesa-realty klasorunun olustugunu kontrol et."
}

$page = @'
const featuredCategories = [
  {
    number: "01",
    title: "Seçkin konutlar",
    subtitle: "Yaşamınıza yakışan alanlar",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    className: "category-card category-card-tall",
  },
  {
    number: "02",
    title: "Arsa & araziler",
    subtitle: "Geleceğe değer katan fırsatlar",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    className: "category-card",
  },
  {
    number: "03",
    title: "Ticari gayrimenkuller",
    subtitle: "İşiniz için doğru lokasyonlar",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    className: "category-card",
  },
];

const guideCards = [
  {
    title: "Bölgeyi tanıyın",
    text: "Mahallelerin yaşamını, ulaşımını ve günlük olanaklarını keşfedin.",
    number: "01",
  },
  {
    title: "Doğru kararı verin",
    text: "Konut kredisi, kira artışı ve yatırım hesaplama araçlarından yararlanın.",
    number: "02",
  },
  {
    title: "Mekânı deneyimleyin",
    text: "Sanal tur ve çevre bilgileriyle bir gayrimenkulü daha yakından tanıyın.",
    number: "03",
  },
];

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="arrow-icon">
      <path d="M4.5 12h14M13 5.5l6.5 6.5-6.5 6.5" />
    </svg>
  );
}

function BrandMark() {
  return (
    <a className="brand-mark" href="#anasayfa" aria-label="YESA Realty ana sayfa">
      <img src="/yesa-realty-logo.webp" alt="YESA Realty parmak izi monogram logosu" className="brand-logo-image" />
      <span className="brand-wording">
        <span className="brand-name">YESA</span>
        <span className="brand-subname">R E A L T Y</span>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav className="main-nav" aria-label="Ana menü">
            <a href="#anasayfa">Ana Sayfa</a>
            <a href="#portfoyler">Portföyler</a>
            <a href="#bolgeler">Bölgeler</a>
            <a href="#hizmetler">Hizmetler</a>
            <a href="#hakkimizda">Hakkımızda</a>
          </nav>
          <a className="header-contact" href="#iletisim">
            İletişime geçin <ArrowIcon />
          </a>
          <details className="mobile-menu">
            <summary aria-label="Menüyü aç">Menü <span>＋</span></summary>
            <nav aria-label="Mobil menü">
              <a href="#anasayfa">Ana Sayfa</a>
              <a href="#portfoyler">Portföyler</a>
              <a href="#bolgeler">Bölgeler</a>
              <a href="#hizmetler">Hizmetler</a>
              <a href="#hakkimizda">Hakkımızda</a>
              <a href="#iletisim">İletişim</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero" id="anasayfa">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content page-shell">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">TRABZON · GAYRİMENKUL DANIŞMANLIĞI</p>
            <h1>Doğru mekân,<br /> <em>yeni bir başlangıç.</em></h1>
            <p className="hero-description">
              Yaşamınıza ve hedeflerinize değer katan gayrimenkulleri,
              özenle seçilmiş bir danışmanlık anlayışıyla keşfedin.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#portfoyler">
                Portföyleri keşfedin <ArrowIcon />
              </a>
              <a className="text-link text-link-light" href="#degerlendirme">
                Mülkünüzü değerlendirelim <span>↗</span>
              </a>
            </div>
          </div>
          <div className="hero-caption">
            <span className="caption-line" />
            <span>Güvenle başlayan, değerle büyüyen yolculuk.</span>
          </div>
          <div className="hero-index">01 <span>/</span> 04</div>
        </div>
      </section>

      <section className="intro-section section-space" id="hakkimizda">
        <div className="page-shell intro-grid">
          <div className="section-kicker">
            <span className="eyebrow">YESA REALTY</span>
            <span className="small-rule" />
            <span className="kicker-note">Gayrimenkulde özenli yaklaşım</span>
          </div>
          <div className="intro-copy">
            <h2>Her mülkün bir hikâyesi,<br /> <em>her kararın bir değeri</em> vardır.</h2>
            <p>
              Bir ev bulmaktan çok daha fazlası. Doğru lokasyonu keşfetmek,
              yatırımınızı güvenle değerlendirmek ve yeni bir başlangıca
              doğru adım atmak için yanınızdayız.
            </p>
            <a className="underlined-link" href="#iletisim">YESA Realty’yi tanıyın <ArrowIcon /></a>
          </div>
          <div className="intro-image-wrap">
            <div className="intro-image" />
            <span className="image-note">Yaşamın içinden, özenle seçilmiş mekânlar.</span>
          </div>
        </div>
      </section>

      <section className="portfolio-section section-space" id="portfoyler">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ÖZENLE SEÇİLMİŞ PORTFÖYLER</p>
              <h2>Size özel <em>seçkimiz.</em></h2>
            </div>
            <a className="underlined-link" href="#iletisim">Tüm portföyleri inceleyin <ArrowIcon /></a>
          </div>
          <div className="category-grid">
            {featuredCategories.map((item) => (
              <a className={item.className} href="#iletisim" key={item.number}>
                <div className="category-image" style={{ backgroundImage: `url('${item.image}')` }} />
                <div className="category-overlay" />
                <span className="category-number">{item.number}</span>
                <div className="category-copy">
                  <span>{item.subtitle}</span>
                  <h3>{item.title}</h3>
                </div>
                <span className="category-arrow"><ArrowIcon /></span>
              </a>
            ))}
          </div>
          <p className="section-footnote">Portföy kategorileri ön izleme amaçlıdır. Yayındaki ilanlar yönetim paneli bağlandığında burada listelenecektir.</p>
        </div>
      </section>

      <section className="valuation-section" id="degerlendirme">
        <div className="valuation-image" />
        <div className="valuation-content">
          <p className="eyebrow eyebrow-light">MÜLK SAHİPLERİNE ÖZEL</p>
          <h2>Gayrimenkulünüzün<br /><em>değerini birlikte</em><br />keşfedelim.</h2>
          <p>
            Mülkünüzü satmayı ya da kiralamayı düşünüyorsanız,
            ilk adımı birlikte atalım. Ücretsiz ön değerlendirme
            talebinizi bize iletin.
          </p>
          <a className="button button-outline-light" href="#iletisim">Ücretsiz değerlendirme talep edin <ArrowIcon /></a>
        </div>
      </section>

      <section className="two-paths-section section-space">
        <div className="page-shell">
          <div className="section-heading section-heading-centered">
            <p className="eyebrow">SİZİN İÇİN BURADAYIZ</p>
            <h2>Bir sonraki adımınız <em>ne olursa olsun.</em></h2>
            <p className="heading-description">Aradığınız mülkü birlikte bulalım ya da sahip olduğunuz gayrimenkulü doğru alıcılarla buluşturalım.</p>
          </div>
          <div className="path-grid">
            <a className="path-card path-card-buy" href="#iletisim">
              <span className="path-number">01 / ALICI ADAYLARI</span>
              <div>
                <h3>Aradığınız<br /><em>mülkü bulalım.</em></h3>
                <span className="path-link">Mülk arıyorum <ArrowIcon /></span>
              </div>
            </a>
            <a className="path-card path-card-sell" href="#degerlendirme">
              <span className="path-number">02 / MÜLK SAHİPLERİ</span>
              <div>
                <h3>Mülkünüz için<br /><em>doğru alıcıyı bulalım.</em></h3>
                <span className="path-link">Mülkümü satmak istiyorum <ArrowIcon /></span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="discover-section section-space" id="bolgeler">
        <div className="page-shell discover-grid">
          <div className="discover-heading">
            <p className="eyebrow">YAŞAM ALANLARINI KEŞFEDİN</p>
            <h2>Bir adresin<br /><em>ötesinde.</em></h2>
            <p>Bir bölgeyi, bir siteyi ya da bir gayrimenkulü seçerken bilmeniz gereken ayrıntıları bir araya getiriyoruz.</p>
            <a className="underlined-link" href="#hizmetler">Keşfetmeye başlayın <ArrowIcon /></a>
          </div>
          <div className="discover-list">
            {guideCards.map((card) => (
              <div className="discover-item" key={card.number}>
                <span className="discover-number">{card.number}</span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
                <span className="discover-plus">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section section-space" id="hizmetler">
        <div className="page-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow">BİLGİDEN GÜVENE</p>
              <h2>Gayrimenkul yolculuğunuzda<br /><em>ihtiyaç duyduğunuz her şey.</em></h2>
            </div>
            <p className="services-intro">Karar vermeyi kolaylaştıran bilgiler, araçlar ve danışmanlık hizmetleri.</p>
          </div>
          <div className="services-grid">
            <article className="service-card">
              <span className="service-symbol">⌖</span>
              <h3>Harita & yakın çevre</h3>
              <p>İlanların çevresindeki ulaşım, sağlık, eğitim ve günlük yaşam olanaklarını keşfedin.</p>
            </article>
            <article className="service-card">
              <span className="service-symbol">⌂</span>
              <h3>Mahalle & site rehberi</h3>
              <p>Mahalleleri, konut projelerini, sosyal alanları ve site özelliklerini tanıyın.</p>
            </article>
            <article className="service-card">
              <span className="service-symbol">◷</span>
              <h3>Hesaplama merkezi</h3>
              <p>Konut kredisi, kira artışı ve gayrimenkul getirisi hesaplamalarından yararlanın.</p>
            </article>
            <article className="service-card">
              <span className="service-symbol">◎</span>
              <h3>Sanal tur</h3>
              <p>Uygun portföyleri bulunduğunuz yerden, daha yakından inceleyin.</p>
            </article>
            <article className="service-card">
              <span className="service-symbol">⇄</span>
              <h3>İlan karşılaştırma</h3>
              <p>İlgilendiğiniz gayrimenkullerin özelliklerini yan yana değerlendirin.</p>
            </article>
            <article className="service-card">
              <span className="service-symbol">✳</span>
              <h3>Kişisel portföy talebi</h3>
              <p>Aradığınız özellikleri bize iletin; size uygun seçenekleri birlikte takip edelim.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="closing-section" id="iletisim">
        <div className="page-shell closing-inner">
          <p className="eyebrow eyebrow-light">YESA REALTY İLE TANIŞIN</p>
          <h2>Yeni bir başlangıç<br /><em>iyi bir kararla başlar.</em></h2>
          <p>Gayrimenkulünüzü değerlendirmek, aradığınız mülkü bulmak veya bizimle tanışmak için bize ulaşın.</p>
          <a className="button button-light" href="#degerlendirme">Ücretsiz değerlendirmeyi keşfedin <ArrowIcon /></a>
          <span className="closing-watermark">YESA</span>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <BrandMark />
          <p>Gayrimenkulde zarif bir yaklaşım.<br />Trabzon, Türkiye</p>
          <div className="footer-links">
            <a href="#portfoyler">Portföyler</a>
            <a href="#bolgeler">Bölgeler</a>
            <a href="#hizmetler">Hizmetler</a>
            <a href="#iletisim">İletişim</a>
          </div>
        </div>
        <div className="page-shell footer-bottom">
          <span>© {new Date().getFullYear()} YESA Realty. Tüm hakları saklıdır.</span>
          <span>Güvenle başlayan, değerle büyüyen yolculuk.</span>
        </div>
      </footer>
    </main>
  );
}
'@

$css = @'
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=EB+Garamond:wght@400;500;600&family=GFS+Didot&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400&display=swap');

:root {
  --paper: #f7f6f2;
  --paper-deep: #eeece5;
  --white: #fffefa;
  --ink: #252c27;
  --muted: #72796f;
  --forest: #173f35;
  --forest-deep: #102f28;
  --sage: #dce2d9;
  --sand: #c5b28b;
  --line: #e4e1d8;
  --serif: "Playfair Display", Georgia, serif;
  --display: "Cormorant Garamond", Georgia, serif;
  --didot: "GFS Didot", Georgia, serif;
  --reading: "EB Garamond", Georgia, serif;
  --sans: Arial, Helvetica, sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--reading);
  font-size: 18px;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }
button, input, select, textarea { font: inherit; }
::selection { background: #d8dfd6; color: var(--forest-deep); }
.page-shell { width: min(1240px, calc(100% - 88px)); margin: 0 auto; }
.section-space { padding: 112px 0; }
.eyebrow {
  margin: 0;
  color: #7b806f;
  font-family: var(--didot);
  font-size: 11px;
  letter-spacing: .19em;
  line-height: 1.5;
  text-transform: uppercase;
}
.eyebrow-light { color: #d7d9cc; }
h1, h2, h3, p { margin-top: 0; }
h1, h2, h3 { font-weight: 400; }
h2 { margin-bottom: 0; font-family: var(--serif); font-size: clamp(36px, 4.3vw, 59px); letter-spacing: -.045em; line-height: 1.14; }
h2 em, h1 em, h3 em { font-family: var(--display); font-weight: 400; }
.arrow-icon { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.35; stroke-linecap: round; stroke-linejoin: round; }

.site-header { position: relative; z-index: 10; background: var(--paper); }
.header-inner { width: min(1380px, calc(100% - 88px)); min-height: 91px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 34px; }
.brand-mark { display: inline-flex; flex-direction: row; align-items: center; gap: 11px; flex: 0 0 auto; color: var(--forest); line-height: 1; }
.brand-logo-image { display: block; width: 52px; height: 52px; object-fit: cover; border-radius: 3px; }
.brand-wording { display: inline-flex; flex-direction: column; align-items: flex-start; }
.brand-name { font-family: var(--didot); font-size: 27px; letter-spacing: .13em; }
.brand-subname { margin-top: 6px; font-family: var(--sans); font-size: 8px; letter-spacing: .27em; }
.main-nav { display: flex; align-items: center; gap: clamp(20px, 3vw, 43px); }
.main-nav a, .header-contact { font-family: var(--sans); font-size: 11px; letter-spacing: .04em; transition: color .2s ease; }
.main-nav a { color: #545b53; }
.main-nav a:hover, .header-contact:hover { color: #9a8155; }
.header-contact { display: inline-flex; align-items: center; gap: 12px; padding: 13px 0 13px 18px; border-left: 1px solid var(--line); color: var(--forest); white-space: nowrap; }
.mobile-menu { display: none; position: relative; font-family: var(--sans); font-size: 12px; }
.mobile-menu summary { cursor: pointer; list-style: none; }
.mobile-menu summary::-webkit-details-marker { display: none; }
.mobile-menu summary span { margin-left: 6px; }
.mobile-menu nav { position: absolute; top: 34px; right: 0; display: grid; gap: 14px; min-width: 190px; padding: 20px; background: var(--white); box-shadow: 0 14px 35px #17251c1c; }

.hero { position: relative; min-height: 680px; height: min(760px, calc(100svh - 91px)); overflow: hidden; color: white; background: #34473d; }
.hero-image, .hero-shade { position: absolute; inset: 0; }
.hero-image { background-image: url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90'); background-position: center 54%; background-size: cover; transform: scale(1.015); }
.hero-shade { background: linear-gradient(90deg, rgba(14,35,29,.72) 0%, rgba(14,35,29,.49) 42%, rgba(14,35,29,.12) 100%), linear-gradient(0deg, rgba(12,30,25,.36), transparent 45%); }
.hero-content { position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: center; height: 100%; min-height: 680px; padding-top: 54px; padding-bottom: 76px; }
.hero-copy { max-width: 690px; padding-top: 12px; }
.hero h1 { margin: 27px 0 22px; font-family: var(--serif); font-size: clamp(54px, 7.3vw, 92px); line-height: 1.02; letter-spacing: -.055em; font-weight: 400; }
.hero h1 em { color: #e6dfce; }
.hero-description { max-width: 420px; margin-bottom: 34px; color: #f0eee7; font-size: 21px; line-height: 1.5; }
.hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 28px; }
.button { min-height: 52px; display: inline-flex; justify-content: center; align-items: center; gap: 20px; padding: 0 22px; font-family: var(--sans); font-size: 10px; letter-spacing: .07em; transition: background .2s ease, color .2s ease, border-color .2s ease; }
.button-light { background: var(--paper); color: var(--forest-deep); }
.button-light:hover { background: white; }
.text-link { display: inline-flex; align-items: center; gap: 10px; font-family: var(--sans); font-size: 10px; letter-spacing: .04em; }
.text-link-light { color: #f1eee6; }
.text-link span { font-size: 16px; }
.hero-caption { position: absolute; left: 0; bottom: 36px; display: flex; align-items: center; gap: 14px; color: #e7e6df; font-size: 15px; }
.caption-line { width: 36px; height: 1px; background: #c7b68f; }
.hero-index { position: absolute; right: 0; bottom: 35px; font-family: var(--didot); font-size: 12px; letter-spacing: .1em; }
.hero-index span { padding: 0 7px; color: #c5b28b; }

.intro-section { background: var(--paper); }
.intro-grid { display: grid; grid-template-columns: .7fr 1.35fr 1fr; align-items: start; gap: 52px; }
.section-kicker { display: flex; flex-direction: column; align-items: flex-start; gap: 15px; padding-top: 12px; }
.small-rule { width: 34px; height: 1px; background: var(--sand); }
.kicker-note { color: var(--muted); font-size: 15px; }
.intro-copy h2 { margin: -7px 0 25px; font-size: clamp(34px, 3.4vw, 48px); }
.intro-copy h2 em { color: var(--forest); }
.intro-copy p { max-width: 470px; margin-bottom: 28px; color: #697168; font-size: 19px; line-height: 1.65; }
.underlined-link { display: inline-flex; align-items: center; gap: 14px; padding-bottom: 9px; border-bottom: 1px solid #a9a28e; color: var(--forest); font-family: var(--sans); font-size: 10px; letter-spacing: .04em; }
.intro-image-wrap { padding-top: 8px; }
.intro-image { min-height: 280px; background-image: url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85'); background-position: center; background-size: cover; }
.image-note { display: block; margin-top: 12px; color: #8b8d83; font-family: var(--display); font-size: 15px; font-style: italic; }

.portfolio-section { background: var(--white); }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 30px; margin-bottom: 42px; }
.section-heading h2 { margin-top: 14px; }
.section-heading h2 em { color: var(--forest); }
.section-heading > .underlined-link { margin-bottom: 8px; }
.category-grid { display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 18px; }
.category-card { position: relative; display: block; min-height: 400px; overflow: hidden; color: white; background: #68766b; }
.category-card-tall { min-height: 495px; }
.category-image, .category-overlay { position: absolute; inset: 0; }
.category-image { background-position: center; background-size: cover; transition: transform .65s cubic-bezier(.2,.7,.2,1); }
.category-card:hover .category-image { transform: scale(1.045); }
.category-overlay { background: linear-gradient(0deg, rgba(14,30,25,.78), rgba(14,30,25,.02) 67%); }
.category-number { position: absolute; top: 22px; left: 23px; font-family: var(--didot); font-size: 12px; letter-spacing: .13em; }
.category-copy { position: absolute; right: 28px; bottom: 30px; left: 28px; }
.category-copy > span { color: #e1dfd5; font-size: 16px; }
.category-copy h3 { margin: 5px 0 0; font-family: var(--serif); font-size: clamp(24px, 2.3vw, 32px); letter-spacing: -.035em; }
.category-arrow { position: absolute; right: 23px; top: 20px; width: 37px; height: 37px; display: grid; place-items: center; border: 1px solid #ffffff80; border-radius: 50%; }
.section-footnote { margin: 18px 0 0; color: #98988e; font-family: var(--sans); font-size: 10px; letter-spacing: .02em; }

.valuation-section { display: grid; grid-template-columns: 1fr 1fr; min-height: 610px; background: var(--forest); color: white; }
.valuation-image { min-height: 610px; background-image: url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85'); background-position: center; background-size: cover; }
.valuation-content { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 88px clamp(48px, 8vw, 130px); }
.valuation-content h2 { margin: 26px 0 22px; font-size: clamp(42px, 5vw, 64px); }
.valuation-content h2 em { color: #d9cfb8; }
.valuation-content > p:not(.eyebrow) { max-width: 420px; margin-bottom: 29px; color: #d7dfd8; font-size: 20px; line-height: 1.55; }
.button-outline-light { border: 1px solid #c9d0c8; color: white; }
.button-outline-light:hover { background: #ffffff14; border-color: white; }

.two-paths-section { background: var(--paper); }
.section-heading-centered { display: flex; flex-direction: column; align-items: center; text-align: center; margin-bottom: 45px; }
.section-heading-centered h2 { max-width: 800px; margin-top: 14px; }
.section-heading-centered h2 em { color: var(--forest); }
.heading-description { max-width: 590px; margin: 17px 0 0; color: var(--muted); font-size: 19px; line-height: 1.5; }
.path-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.path-card { min-height: 360px; display: flex; flex-direction: column; justify-content: space-between; padding: 32px 38px; color: white; background-position: center; background-size: cover; }
.path-card-buy { background-image: linear-gradient(90deg, #1a3931d9, #1a393159), url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'); }
.path-card-sell { background-image: linear-gradient(90deg, #343c34d9, #343c3459), url('https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'); }
.path-number { font-family: var(--didot); font-size: 10px; letter-spacing: .16em; color: #e0e0d6; }
.path-card h3 { margin: 0 0 24px; font-family: var(--serif); font-size: clamp(32px, 4vw, 47px); line-height: 1.12; letter-spacing: -.04em; }
.path-card h3 em { color: #e6dbc3; }
.path-link { display: inline-flex; align-items: center; gap: 15px; padding-bottom: 8px; border-bottom: 1px solid #ffffff9c; font-family: var(--sans); font-size: 10px; letter-spacing: .05em; }

.discover-section { background: var(--paper-deep); }
.discover-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 11%; align-items: center; }
.discover-heading h2 { margin: 17px 0 20px; font-size: clamp(42px, 5vw, 62px); }
.discover-heading h2 em { color: var(--forest); }
.discover-heading > p:not(.eyebrow) { max-width: 360px; margin-bottom: 28px; color: var(--muted); font-size: 19px; line-height: 1.55; }
.discover-list { border-top: 1px solid #d8d5cb; }
.discover-item { display: grid; grid-template-columns: 42px 1fr 24px; align-items: start; gap: 20px; padding: 28px 0; border-bottom: 1px solid #d8d5cb; }
.discover-number { padding-top: 5px; color: #9b8a68; font-family: var(--didot); font-size: 12px; }
.discover-item h3 { margin: 0 0 8px; font-family: var(--serif); font-size: 23px; }
.discover-item p { max-width: 470px; margin: 0; color: #777a70; font-size: 17px; line-height: 1.45; }
.discover-plus { color: var(--forest); font-family: var(--sans); font-size: 19px; }

.services-section { background: var(--white); }
.services-intro { max-width: 260px; margin: 0 0 7px; color: var(--muted); font-size: 18px; line-height: 1.5; }
.services-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.service-card { min-height: 220px; padding: 30px 32px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.service-symbol { color: #9b8b68; font-family: var(--display); font-size: 33px; line-height: 1; }
.service-card h3 { margin: 19px 0 9px; font-family: var(--serif); font-size: 21px; }
.service-card p { max-width: 300px; margin: 0; color: #74796f; font-size: 17px; line-height: 1.45; }

.closing-section { position: relative; overflow: hidden; background: var(--forest-deep); color: white; }
.closing-inner { position: relative; min-height: 470px; display: flex; flex-direction: column; align-items: center; justify-content: center; padding-top: 80px; padding-bottom: 80px; text-align: center; }
.closing-inner h2 { position: relative; z-index: 1; margin: 20px 0 17px; font-size: clamp(45px, 5.5vw, 70px); }
.closing-inner h2 em { color: #d9cfb8; }
.closing-inner > p:not(.eyebrow) { position: relative; z-index: 1; max-width: 520px; margin-bottom: 28px; color: #d5ddd6; font-size: 19px; line-height: 1.5; }
.closing-inner .button { position: relative; z-index: 1; }
.closing-watermark { position: absolute; right: 0; bottom: -85px; color: #ffffff08; font-family: var(--didot); font-size: clamp(190px, 28vw, 360px); letter-spacing: .06em; line-height: 1; }
.site-footer { padding: 54px 0 22px; background: #f1f0ea; }
.footer-main { display: flex; align-items: center; justify-content: space-between; gap: 35px; padding-bottom: 42px; }
.footer-main > p { margin: 0; color: #73796f; font-size: 16px; line-height: 1.45; }
.footer-links { display: flex; flex-wrap: wrap; gap: 25px; }
.footer-links a { color: #596158; font-family: var(--sans); font-size: 10px; }
.footer-bottom { display: flex; justify-content: space-between; gap: 20px; padding-top: 18px; border-top: 1px solid #dedbd2; color: #929388; font-family: var(--sans); font-size: 9px; letter-spacing: .025em; }

@media (max-width: 1050px) {
  .main-nav { gap: 18px; }
  .main-nav a { font-size: 10px; }
  .intro-grid { grid-template-columns: .65fr 1.35fr; }
  .intro-image-wrap { grid-column: 2; max-width: 480px; }
  .valuation-content { padding-right: 48px; padding-left: 48px; }
  .discover-grid { gap: 7%; }
}
@media (max-width: 760px) {
  .page-shell { width: min(100% - 42px, 600px); }
  .section-space { padding: 76px 0; }
  .header-inner { width: calc(100% - 42px); min-height: 76px; }
  .main-nav, .header-contact { display: none; }
  .brand-logo-image { width: 46px; height: 46px; }
  .brand-name { font-size: 24px; }
  .mobile-menu { display: block; }
  .hero { min-height: 680px; height: calc(88svh - 76px); }
  .hero-content { min-height: 680px; padding-top: 35px; padding-bottom: 92px; }
  .hero-image { background-position: 58% center; }
  .hero-shade { background: linear-gradient(90deg, rgba(14,35,29,.76), rgba(14,35,29,.34)), linear-gradient(0deg, rgba(12,30,25,.3), transparent 60%); }
  .hero h1 { margin-top: 23px; font-size: clamp(49px, 12vw, 70px); }
  .hero-description { max-width: 360px; font-size: 19px; }
  .hero-actions { align-items: flex-start; flex-direction: column; gap: 20px; }
  .hero-caption { bottom: 30px; max-width: 75%; font-size: 13px; }
  .hero-index { bottom: 30px; }
  .intro-grid { grid-template-columns: 1fr; gap: 26px; }
  .section-kicker { gap: 10px; }
  .intro-copy h2 { margin-top: 0; font-size: 39px; }
  .intro-image-wrap { grid-column: auto; max-width: none; }
  .intro-image { min-height: 240px; }
  .section-heading { align-items: flex-start; flex-direction: column; margin-bottom: 30px; }
  .section-heading h2 { font-size: 40px; }
  .category-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
  .category-card, .category-card-tall { min-height: 285px; }
  .category-card:first-child { grid-column: span 2; min-height: 390px; }
  .category-copy { right: 16px; bottom: 19px; left: 16px; }
  .category-copy h3 { font-size: 24px; }
  .category-copy > span { font-size: 14px; }
  .category-number { top: 16px; left: 16px; }
  .category-arrow { top: 13px; right: 13px; width: 32px; height: 32px; }
  .valuation-section { grid-template-columns: 1fr; }
  .valuation-image { min-height: 300px; }
  .valuation-content { padding: 65px 24px 72px; }
  .valuation-content h2 { font-size: 47px; }
  .section-heading-centered { align-items: center; }
  .section-heading-centered h2 { font-size: 38px; }
  .path-grid { grid-template-columns: 1fr; }
  .path-card { min-height: 315px; padding: 25px; }
  .discover-grid { grid-template-columns: 1fr; gap: 35px; }
  .discover-heading h2 { font-size: 48px; }
  .services-intro { max-width: 420px; }
  .services-grid { grid-template-columns: 1fr 1fr; }
  .service-card { min-height: 210px; padding: 23px 18px; }
  .service-card h3 { font-size: 19px; }
  .service-card p { font-size: 16px; }
  .closing-inner { min-height: 430px; }
  .closing-inner h2 { font-size: 47px; }
  .footer-main { align-items: flex-start; flex-direction: column; }
  .footer-links { gap: 18px; }
  .footer-bottom { align-items: flex-start; flex-direction: column; }
}
@media (max-width: 420px) {
  .page-shell { width: calc(100% - 34px); }
  .header-inner { width: calc(100% - 34px); }
  .hero h1 { font-size: 47px; }
  .category-grid { grid-template-columns: 1fr; }
  .category-card:first-child { grid-column: auto; }
  .category-card, .category-card-tall, .category-card:first-child { min-height: 330px; }
  .services-grid { grid-template-columns: 1fr; }
  .service-card { min-height: auto; padding: 25px 22px; }
  .closing-inner h2 { font-size: 41px; }
}
'@

$layout = @'
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YESA Realty | Gayrimenkulde Zarif Bir Yaklaşım",
  description:
    "Trabzon'da seçkin gayrimenkul portföyleri, profesyonel danışmanlık ve mülk sahiplerine özel ücretsiz ön değerlendirme.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
'@

$publicPath = Join-Path $projectPath "public"
if (!(Test-Path $publicPath)) { New-Item -ItemType Directory -Path $publicPath | Out-Null }
$logoBase64 = @'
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
'@
[System.IO.File]::WriteAllBytes((Join-Path $publicPath "yesa-realty-logo.webp"), [Convert]::FromBase64String(($logoBase64 -replace "\s", "")))

Set-Content -Path (Join-Path $appPath "page.tsx") -Value $page -Encoding utf8
Set-Content -Path (Join-Path $appPath "globals.css") -Value $css -Encoding utf8
Set-Content -Path (Join-Path $appPath "layout.tsx") -Value $layout -Encoding utf8

Write-Host "YESA Realty ana sayfa tasarim dosyalari yazildi." -ForegroundColor Green
Write-Host "Tarayicida http://localhost:3000 adresini yenile." -ForegroundColor Cyan
Write-Host "Not: Portfoy kartlari ve basvuru baglantilari su an tasarim prototipidir; gercek veritabani baglantilari sonraki asamada eklenecek." -ForegroundColor Yellow
