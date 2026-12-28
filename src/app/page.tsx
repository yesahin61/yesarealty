import styles from "./Homepage.module.css";

const regions = [
  { name: "Ortahisar", slug: "ortahisar", note: "Şehrin merkezinde yaşam" },
  { name: "Akçaabat", slug: "akcaabat", note: "Sahil ve yerleşim dokusu" },
  { name: "Yomra", slug: "yomra", note: "Doğu sahilinde yeni yaşam" },
  { name: "Çarşıbaşı", slug: "carsibasi", note: "Batı sahilinin sakinliği" },
  { name: "Vakfıkebir", slug: "vakfikebir", note: "Büyükliman çevresi" },
  { name: "Beşikdüzü", slug: "besikduzu", note: "Gelişen yaşam alanları" },
];

const categories = [
  {
    title: "Satılık & Kiralık Gayrimenkuller",
    subtitle: "Size uygun yaşam alanlarını keşfedin.",
    href: "/portfoy",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=88",
    alt: "Modern ve aydınlık bir konutun iç mekânı",
  },
  {
    title: "Yeni Yaşam Projeleri",
    subtitle: "Yeni konut projelerini yakından tanıyın.",
    href: "#yeni-yasam-projeleri",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=88",
    alt: "Çağdaş mimariye sahip yeni konut projesi",
  },
  {
    title: "Gayrimenkul Danışmanlığı",
    subtitle: "Alım, satım ve kiralama süreçlerinde yanınızdayız.",
    href: "/ucretsiz-degerleme",
    image: "https://images.unsplash.com/photo-1776361984994-089a9df800f6?auto=format&fit=crop&w=1100&q=88",
    alt: "Özenle hazırlanmış profesyonel danışmanlık ofisi",
  },
];

const reasons = [
  {
    symbol: "⌖",
    title: "Trabzon’u yakından tanıyoruz",
    text: "İlçe ve mahallelerin konumunu, yapı özelliklerini ve yerel gayrimenkul dinamiklerini dikkate alıyoruz.",
  },
  {
    symbol: "◇",
    title: "Gerçekçi fiyatlandırma",
    text: "Mülkün konumu, fiziksel özellikleri ve benzer gayrimenkullerin piyasa koşullarıyla birlikte değerlendirilir.",
  },
  {
    symbol: "✧",
    title: "Özenli ilan sunumu",
    text: "Fotoğraf, açıklama ve temel özellikleri bir araya getirerek mülkünüzü anlaşılır ve doğru bilgilerle tanıtıyoruz.",
  },
  {
    symbol: "↗",
    title: "İlgili alıcılarla buluşma",
    text: "Mülkün özelliklerine uygun alıcı kitlesine ulaşmayı ve gelen talepleri dikkatle değerlendirmeyi hedefliyoruz.",
  },
  {
    symbol: "◎",
    title: "Süreç boyunca iletişim",
    text: "Randevu, gösterim, teklif ve müzakere aşamalarındaki gelişmeleri açık biçimde paylaşmaya önem veriyoruz.",
  },
  {
    symbol: "⌂",
    title: "Yeni proje iş birlikleri",
    text: "İnşaat firmalarıyla kurulacak iş birlikleriyle yeni konut projelerini doğru bilgiler ve güçlü sunumla alıcılara tanıtmayı hedefliyoruz.",
  },
];

const listings = [
  {
    title: "Modern yaşam için seçkin bir adres",
    type: "KONUT",
    slug: "ornek-konut",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1300&q=88",
    alt: "Modern mimariye sahip aydınlık konut",
  },
  {
    title: "Kendinize ait özel bir yaşam",
    type: "MÜSTAKİL",
    slug: "ornek-villa",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1100&q=88",
    alt: "Doğayla çevrili modern villa",
  },
  {
    title: "Geleceğe değer katacak bir alan",
    type: "ARSA",
    slug: "ornek-arsa",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=88",
    alt: "Yeşil alan ve arazi manzarası",
  },
];

function Arrow() {
  return <span className={styles.arrow} aria-hidden="true">↗</span>;
}

function Brand() {
  return (
    <a className={styles.brand} href="/" aria-label="YESA Realty ana sayfa">
      <img src="/yesa-realty-logo.webp" alt="YESA Realty özgün parmak izi monogramı" />
      <span className={styles.brandWords}>
        <strong>YESA</strong>
        <small>R E A L T Y</small>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroPhoto} role="img" aria-label="Modern mimari ve gün batımında kıyı manzarası" />
        <div className={styles.heroShade} />
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Brand />
            <nav className={styles.navigation} aria-label="Ana menü">
              <a href="/portfoy">Portföy</a>
              <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
              <a href="#neden-biz">Neden Biz?</a>
              <a href="/bolgeler">Rehber</a>
              <a href="/hesaplama-merkezi">Hesaplama Merkezi</a>
              <a href="#iletisim">İletişim</a>
            </nav>
            <a className={styles.headerCta} href="/mulkumu-satmak-istiyorum">Mülkümü Satmak İstiyorum <Arrow /></a>
            <details className={styles.mobileMenu}>
              <summary>Menü <span>＋</span></summary>
              <nav aria-label="Mobil menü">
                <a href="/portfoy">Portföy</a>
                <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
                <a href="#neden-biz">Neden Biz?</a>
                <a href="/bolgeler">Bölge Rehberi</a>
                <a href="/hesaplama-merkezi">Hesaplama Merkezi</a>
                <a href="#iletisim">İletişim</a>
              </nav>
            </details>
          </div>
        </header>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrowLight}>TRABZON’DA GAYRİMENKULÜN DOĞRU ADRESİ</p>
            <h1>Hayalinizdeki<br />Yaşam, <em>Doğru</em><br /><em>Adresle Başlar.</em></h1>
            <p className={styles.heroLead}>Trabzon’un güzelliklerini, güvenilir bir gayrimenkul deneyimiyle keşfedin.</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="/portfoy">Portföyü keşfet <Arrow /></a>
              <a className={styles.heroSecondaryLink} href="/ucretsiz-degerleme">Ücretsiz değerlendirme <Arrow /></a>
            </div>
          </div>
          <a className={styles.scrollCue} href="#hizmetler"><span />Aşağı kaydırın</a>
        </div>
      </section>

      <section className={styles.categories} id="hizmetler" aria-label="YESA Realty hizmetleri">
        <div className={styles.categoryGrid}>
          {categories.map((category) => (
            <a className={styles.categoryCard} href={category.href} key={category.title}>
              <img src={category.image} alt={category.alt} />
              <span className={styles.categoryShade} />
              <span className={styles.categoryCopy}>
                <strong>{category.title}</strong>
                <small>{category.subtitle}</small>
              </span>
              <span className={styles.categoryArrow}><Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.why} id="neden-biz">
        <img className={styles.whyWatermark} src="/yesa-realty-logo.webp" alt="" aria-hidden="true" />
        <div className={styles.whyIntro}>
          <p className={styles.eyebrowDark}>YESA REALTY</p>
          <h2>Neden<br /><em>YESA Realty?</em></h2>
          <p>Gayrimenkulünüzü yalnızca pazarlamıyor, sürecin tamamını önemsiyoruz. Doğru bilgi, profesyonel yaklaşım ve Trabzon’a dair yerel bilgimizle her adımda yanınızda olmayı hedefliyoruz.</p>
          <a className={styles.darkLink} href="/mulkumu-satmak-istiyorum">Çalışma yaklaşımımızı keşfedin <Arrow /></a>
        </div>
        <div className={styles.reasonGrid}>
          {reasons.map((reason, index) => (
            <article className={styles.reasonCard} key={reason.title}>
              <span className={styles.reasonSymbol} aria-hidden="true">{reason.symbol}</span>
              <div>
                <span className={styles.reasonNumber}>{String(index + 1).padStart(2, "0")}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.portfolio} id="portfoyler">
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.eyebrowDark}>YESA REALTY PORTFÖYÜ</p>
            <h2>Size uygun yaşam alanını<br /><em>birlikte bulalım.</em></h2>
          </div>
          <a className={styles.darkLink} href="/portfoy">Tüm portföyleri inceleyin <Arrow /></a>
        </div>
        <div className={styles.listingGrid}>
          {listings.map((listing) => (
            <a className={styles.listingCard} href={`/portfoy/${listing.slug}`} key={listing.slug}>
              <div className={styles.listingPhoto}>
                <img src={listing.image} alt={listing.alt} />
                <span>ÖRNEK İLAN TASARIMI</span>
              </div>
              <div className={styles.listingInfo}>
                <small>{listing.type} <i /> TRABZON</small>
                <h3>{listing.title}</h3>
                <span className={styles.listingLink}>Portföy detayını inceleyin <Arrow /></span>
              </div>
            </a>
          ))}
        </div>
        <p className={styles.portfolioNote}>Bu kartlar ilan sunumunun tasarım örnekleridir. Gerçek portföyler doğrulanmış fotoğraf ve bilgilerle ayrıca yayınlanacaktır.</p>
      </section>

      <section className={styles.projectBanner} id="yeni-yasam-projeleri">
        <div className={styles.projectImage} role="img" aria-label="Modern mimariye sahip yeni konut projesi" />
        <div className={styles.projectShade} />
        <div className={styles.projectContent}>
          <p className={styles.eyebrowLight}>YENİ KONUT PROJELERİ</p>
          <h2>Yeni Yaşam<br /><em>Projeleri</em></h2>
          <p>Yeni konut projelerini mimari özellikleri, konumları ve sundukları yaşam olanaklarıyla yakından tanıyın. Projeler yayınlandıkça bu alan güncellenecek.</p>
          <a className={styles.outlineButton} href="/mulk-ariyorum">Projeler hakkında bilgi alın <Arrow /></a>
        </div>
      </section>

      <section className={styles.regions} id="bolge-rehberi">
        <div className={styles.regionIntro}>
          <p className={styles.eyebrowDark}>TRABZON’U TANIYIN</p>
          <h2>Doğru adres,<br /><em>doğru çevreyle.</em></h2>
          <p>Bir gayrimenkulü değerlendirirken çevresini de tanımak gerekir. Trabzon’un farklı ilçelerini ve yaşam alanlarını keşfedin.</p>
          <a className={styles.darkLink} href="/bolgeler">Bölge rehberinin tamamı <Arrow /></a>
        </div>
        <div className={styles.regionList}>
          {regions.map((region, index) => (
            <a href={`/bolgeler/${region.slug}`} key={region.slug}>
              <span className={styles.regionNumber}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.regionName}><strong>{region.name}</strong><small>{region.note}</small></span>
              <Arrow />
            </a>
          ))}
        </div>
      </section>

      <section className={styles.closing} id="iletisim">
        <div className={styles.closingInner}>
          <div className={styles.closingBrand}>
            <Brand />
          </div>
          <div className={styles.closingCopy}>
            <p className={styles.eyebrowLight}>YESA REALTY · TRABZON</p>
            <h2>YESA Realty ile<br /><em>Trabzon’da daha fazlasını keşfedin.</em></h2>
            <a className={styles.primaryButton} href="/ucretsiz-degerleme">Bizimle iletişime geçin <Arrow /></a>
          </div>
          <div className={styles.closingAside}>Güvenle,<br /><em>doğru adımlarla.</em></div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <p>Gayrimenkulde özenli danışmanlık.<br />Trabzon, Türkiye</p>
          <nav aria-label="Alt menü">
            <a href="/portfoy">Portföy</a>
            <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
            <a href="#neden-biz">Neden YESA Realty?</a>
            <a href="/bolgeler">Bölge Rehberi</a>
            <a href="/hesaplama-merkezi">Hesaplama Merkezi</a>
            <a href="/ucretsiz-degerleme">İletişim</a>
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 YESA Realty. Tüm hakları saklıdır.</span>
          <span>Güvenle başlayan, değerle büyüyen yolculuk.</span>
        </div>
      </footer>
    </main>
  );
}
