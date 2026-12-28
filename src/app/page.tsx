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
  { title: "Ortahisar", text: "Trabzon'un merkez ilçesini ve yaşam çevrelerini keşfedin.", number: "01", slug: "ortahisar" },
  { title: "Akçaabat", text: "Sahil hattını, yerel yaşamı ve gayrimenkul seçeneklerini tanıyın.", number: "02", slug: "akcaabat" },
  { title: "Yomra", text: "Trabzon'un doğu sahilindeki mahalleleri ve yaşam alanlarını inceleyin.", number: "03", slug: "yomra" },
  { title: "Çarşıbaşı", text: "Batı sahilindeki yerleşimi ve çevresini yakından tanıyın.", number: "04", slug: "carsibasi" },
  { title: "Vakfıkebir", text: "Büyükliman çevresindeki yaşam ve konum özelliklerini keşfedin.", number: "05", slug: "vakfikebir" },
  { title: "Beşikdüzü", text: "Trabzon'un batı yakasındaki mahalleleri ve seçenekleri inceleyin.", number: "06", slug: "besikduzu" },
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
            <a href="/bolgeler">Bölgeler</a>
            <a href="#hizmetler">Hizmetler</a>
            <a href="#hakkimizda">Hakkımızda</a>
          </nav>
          <a className="header-contact" href="/ucretsiz-degerleme">
            İletişime geçin <ArrowIcon />
          </a>
          <details className="mobile-menu">
            <summary aria-label="Menüyü aç">Menü <span>＋</span></summary>
            <nav aria-label="Mobil menü">
              <a href="#anasayfa">Ana Sayfa</a>
              <a href="#portfoyler">Portföyler</a>
              <a href="/bolgeler">Bölgeler</a>
              <a href="#hizmetler">Hizmetler</a>
              <a href="#hakkimizda">Hakkımızda</a>
              <a href="#iletisim">İletişim</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero hero-type-only" id="anasayfa">
  <div className="hero-type-layout page-shell">
    <div className="hero-type-copy">
      <p className="eyebrow eyebrow-light">{"TRABZON \u00b7 GAYR\u0130MENKUL DANI\u015eMANLI\u011eI"}</p>
      <h1>Gayrimenkulde<br /><em>{"do\u011fru karar."}</em></h1>
      <p className="hero-description">
        {"Trabzon\u2019da m\u00fcl\u00fcn\u00fcz\u00fc do\u011fru de\u011ferle sunmak ve arad\u0131\u011f\u0131n\u0131z m\u00fclk\u00fc g\u00fcvenle bulmak i\u00e7in yan\u0131n\u0131zday\u0131z."}
      </p>
      <div className="hero-actions">
        <a className="button button-light" href="/ucretsiz-degerleme">
          {"M\u00fclk\u00fcn\u00fcz\u00fc de\u011ferlendirelim"} <ArrowIcon />
        </a>
        <a className="text-link text-link-light" href="#portfoyler">
          {"Portf\u00f6yleri inceleyin"} <span>{"\u2197"}</span>
        </a>
      </div>
    </div>

    <div className="hero-type-signature hero-type-brand-panel" aria-label="YESA Realty marka imzası">
      <span className="hero-type-overline">TRABZON · TÜRKİYE</span>
      <div className="hero-type-logo-frame">
        <img
          src="/yesa-realty-logo.webp"
          alt="YESA Realty özgün parmak izi monogramı"
          className="hero-type-logo"
          width="320"
          height="320"
        />
      </div>
      <span className="hero-type-divider" aria-hidden="true" />
      <p>Yerel uzmanlık · Güven · Değer</p>
    </div>

    <div className="hero-type-footer">
      <span>{"YEREL UZMANLIK \u00b7 G\u00dcVEN \u00b7 DE\u011eER"}</span>
      <span>01 / TRABZON</span>
    </div>
  </div>
</section>

      <section className="owner-intent-bar" aria-labelledby="owner-intent-title">
        <div className="page-shell owner-intent-inner">
          <div className="owner-intent-copy">
            <p className="eyebrow">MÜLK SAHİPLERİNE ÖZEL</p>
            <h2 id="owner-intent-title">Gayrimenkulünüz için <em>doğru başlangıç.</em></h2>
          </div>
          <div className="owner-intent-action">
            <p>Satış veya kiralama kararınızı vermeden önce mülkünüzü ve hedeflerinizi birlikte değerlendirelim. İlk adımı ücretsiz ön değerlendirme talebinizle atın.</p>
            <a className="owner-intent-link" href="/mulkumu-satmak-istiyorum">Mülkünüzü YESA Realty’ye emanet edin <ArrowIcon /></a>
          </div>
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
            <a className="underlined-link" href="/mulkumu-satmak-istiyorum">Mülkünüz için danışmanlık alın <ArrowIcon /></a>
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
            <a className="portfolio-all-link" href="/portfoy">
              Tüm portföyleri inceleyin <ArrowIcon />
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
            <a className="underlined-link" href="/bolgeler">Tüm bölgeleri keşfedin <ArrowIcon /></a>
          </div>
          <div className="discover-list">
            {guideCards.map((card) => (
              <a className="discover-item region-home-link" href={`/bolgeler/${card.slug}`} key={card.number}>
                <span className="discover-number">{card.number}</span>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
                <span className="discover-plus">↗</span>
              </a>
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
            <a className="service-card service-card-link" href="/harita">
              <span className="service-symbol">⌖</span>
              <h3>Harita & yakın çevre</h3>
              <p>İlanların çevresindeki ulaşım, sağlık, eğitim ve günlük yaşam olanaklarını keşfedin.</p>
            </a>
            <a className="service-card service-card-link" href="/bolgeler">
              <span className="service-symbol">⌂</span>
              <h3>Mahalle & site rehberi</h3>
              <p>Mahalleleri, konut projelerini, sosyal alanları ve site özelliklerini tanıyın.</p>
              <span className="service-card-action">Bölge rehberini keşfet <b>↗</b></span>
            </a>
            <a className="service-card service-card-link" href="/hesaplama-merkezi"><span className="service-symbol">◷</span><h3>Hesaplama merkezi</h3><p>Konut kredisi, tapu masrafları, kira getirisi, kira artışı ve emlak komisyonunu ücretsiz hesaplayın.</p><span className="service-card-action">Hesaplama merkezini aç <b>↗</b></span></a>
            <a className="service-card service-card-link" href="/ucretsiz-degerleme">
              <span className="service-symbol">◎</span>
              <h3>Ücretsiz ön değerlendirme</h3>
              <p>Gayrimenkulünüzün özelliklerini paylaşın; satış veya kiralama süreciniz için ilk değerlendirmeyi birlikte yapalım.</p>
              <span className="service-card-action">Değerlendirme talep et <b>↗</b></span>
            </a>
            <a className="service-card yc-service-card-link" href="/ilan-karsilastirma">
              <span className="service-symbol">⇄</span>
              <h3>İlan karşılaştırma</h3>
              <p>İlgilendiğiniz gayrimenkullerin özelliklerini yan yana değerlendirin.</p>
              <span className="yc-service-link-label">Karşılaştırmayı aç ↗</span>
            </a>
            <a className="service-card service-card-link" href="/mulk-ariyorum">
              <span className="service-symbol">✳</span>
              <h3>Kişisel portföy talebi</h3>
              <p>Aradığınız özellikleri bize iletin; size uygun seçenekleri birlikte takip edelim.</p>
              <span className="service-card-action">Talebinizi iletin <b>↗</b></span>
            </a>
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
            <a href="/bolgeler">Bölgeler</a>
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
