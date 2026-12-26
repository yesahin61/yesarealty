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
              <a className="listing-image-link" href="/portfoy/ornek-konut" aria-label="Örnek konut portföyü hakkında bilgi alın">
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
                  <a href="/portfoy/ornek-konut" className="listing-detail-link">Bilgi alın <ArrowIcon /></a>
                </div>
              </div>
            </article>

            <article className="listing-card">
              <a className="listing-image-link" href="/portfoy/ornek-villa" aria-label="Örnek villa portföyü hakkında bilgi alın">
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
                  <a href="/portfoy/ornek-villa" className="listing-detail-link">Bilgi alın <ArrowIcon /></a>
                </div>
              </div>
            </article>

            <article className="listing-card">
              <a className="listing-image-link" href="/portfoy/ornek-arsa" aria-label="Örnek arsa portföyü hakkında bilgi alın">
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
                  <a href="/portfoy/ornek-arsa" className="listing-detail-link">Bilgi alın <ArrowIcon /></a>
                </div>
              </div>
            </article>
          </div>

          <p className="portfolio-prototype-note">
            Bu kartlar ilan vitrininin tasarım örneğidir. Gerçek portföyler yönetim paneli tamamlandığında fotoğraf, fiyat ve doğrulanmış özellikleriyle yayınlanacaktır.
          </p>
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
          <a className="button button-outline-light" href="/ucretsiz-degerleme">Ücretsiz değerlendirme talep edin <ArrowIcon /></a>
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
            <a className="path-card path-card-buy" href="/mulk-ariyorum">
              <span className="path-number">01 / ALICI ADAYLARI</span>
              <div>
                <h3>Aradığınız<br /><em>mülkü bulalım.</em></h3>
                <span className="path-link">Mülk arıyorum <ArrowIcon /></span>
              </div>
            </a>
            <a className="path-card path-card-sell" href="/mulkumu-satmak-istiyorum">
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
          <a className="button button-light" href="/ucretsiz-degerleme">Ücretsiz değerlendirmeyi keşfedin <ArrowIcon /></a>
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
          <span>© 2026 YESA Realty. Tüm hakları saklıdır.</span>
          <span>Güvenle başlayan, değerle büyüyen yolculuk.</span>
        </div>
      </footer>
    </main>
  );
}
