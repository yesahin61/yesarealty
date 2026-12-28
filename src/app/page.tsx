import styles from "./Homepage.module.css";

const regions = [
  { name: "Ortahisar", slug: "ortahisar", note: "Şehrin merkezinde yaşam" },
  { name: "Akçaabat", slug: "akcaabat", note: "Sahil ve yerleşim dokusu" },
  { name: "Yomra", slug: "yomra", note: "Doğu sahilinde yeni yaşam" },
  { name: "Çarşıbaşı", slug: "carsibasi", note: "Batı sahilinin sakinliği" },
  { name: "Vakfıkebir", slug: "vakfikebir", note: "Büyükliman çevresi" },
  { name: "Beşikdüzü", slug: "besikduzu", note: "Gelişen yaşam alanları" },
];

const listings = [
  {
    title: "Modern yaşam için seçkin bir adres",
    type: "KONUT",
    slug: "ornek-konut",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1300&q=88",
    alt: "Modern mimariye sahip aydınlık konut",
    featured: true,
  },
  {
    title: "Kendinize ait özel bir yaşam",
    type: "MÜSTAKİL",
    slug: "ornek-villa",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1100&q=88",
    alt: "Doğayla çevrili modern villa",
    featured: false,
  },
  {
    title: "Geleceğe değer katacak bir alan",
    type: "ARSA",
    slug: "ornek-arsa",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=88",
    alt: "Yeşil alan ve arazi manzarası",
    featured: false,
  },
];

const services = [
  { title: "Ücretsiz mülk değerlendirme", text: "Mülkünüzün satış veya kiralama sürecini doğru bir başlangıçla planlayın.", href: "/ucretsiz-degerleme", number: "01" },
  { title: "Mülk arıyorum", text: "İhtiyaçlarınızı paylaşın; aradığınız gayrimenkule birlikte odaklanalım.", href: "/mulk-ariyorum", number: "02" },
  { title: "Hesaplama merkezi", text: "Kredi, tapu harcı, kira getirisi ve diğer maliyetleri hesaplayın.", href: "/hesaplama-merkezi", number: "03" },
  { title: "İlan karşılaştırma", text: "İlgilendiğiniz gayrimenkulleri temel özellikleriyle yan yana değerlendirin.", href: "/ilan-karsilastirma", number: "04" },
  { title: "Harita ve yakın çevre", text: "Konumların çevresindeki ulaşım ve günlük yaşam olanaklarını inceleyin.", href: "/harita", number: "05" },
  { title: "Bölge rehberi", text: "Trabzon ilçelerini ve mahallelerin yaşam özelliklerini keşfedin.", href: "/bolgeler", number: "06" },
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
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Brand />
          <nav className={styles.navigation} aria-label="Ana menü">
            <a href="/portfoy">Portföyler</a>
            <a href="/bolgeler">Bölgeler</a>
            <a href="/hesaplama-merkezi">Hesaplama</a>
            <a href="#hizmetler">Hizmetler</a>
            <a href="#hakkimizda">Hakkımızda</a>
          </nav>
          <a className={styles.headerCta} href="/ucretsiz-degerleme">Mülkünüzü değerlendirelim <Arrow /></a>
          <details className={styles.mobileMenu}>
            <summary>Menü <span>＋</span></summary>
            <nav aria-label="Mobil menü">
              <a href="/portfoy">Portföyler</a>
              <a href="/bolgeler">Bölgeler</a>
              <a href="/hesaplama-merkezi">Hesaplama merkezi</a>
              <a href="#hizmetler">Hizmetler</a>
              <a href="/ucretsiz-degerleme">İletişim</a>
            </nav>
          </details>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroPhoto} role="img" aria-label="Çağdaş mimarisiyle öne çıkan seçkin bir konut" />
        <div className={styles.heroShade} />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrowLight}>TRABZON · GAYRİMENKUL DANIŞMANLIĞI</p>
            <h1>Değerinizi<br /><em>doğru yerde</em><br />buluşturun.</h1>
            <p className={styles.heroLead}>Mülkünüzü güvenle değerlendirmek veya yeni yaşamınız için doğru adresi bulmak üzere yanınızdayız.</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="/portfoy">Portföyleri keşfedin <Arrow /></a>
              <a className={styles.lightTextLink} href="/mulkumu-satmak-istiyorum">Mülkünüz için danışmanlık alın <Arrow /></a>
            </div>
          </div>
          <div className={styles.heroSignature}>
            <span>YEREL UZMANLIK</span>
            <img src="/yesa-realty-logo.webp" alt="" />
            <small>TRABZON / TÜRKİYE</small>
          </div>
          <div className={styles.heroFoot}>
            <span>YAŞAMINIZA VE YATIRIMINIZA DEĞER KATAN GAYRİMENKULLER</span>
            <span>YESA REALTY <i /> 2026</span>
          </div>
        </div>
      </section>

      <section className={styles.ownerBand}>
        <div className={styles.ownerInner}>
          <div className={styles.ownerHeading}>
            <p className={styles.eyebrowDark}>MÜLK SAHİPLERİNE ÖZEL</p>
            <h2>Mülkünüzün değerini<br /><em>doğru anlatalım.</em></h2>
          </div>
          <div className={styles.ownerContent}>
            <p>Satış veya kiralama kararınızda doğru fiyatlama, güçlü sunum ve güvenilir takip önemlidir. Mülkünüzü tanıyalım, hedefinizi birlikte belirleyelim.</p>
            <a className={styles.ownerButton} href="/mulkumu-satmak-istiyorum">
              <span><strong>Mülküm için danışmanlık istiyorum</strong><small>Satış ve kiralama sürecini birlikte planlayalım</small></span>
              <Arrow />
            </a>
          </div>
          <span className={styles.ownerSeal} aria-hidden="true">Y</span>
        </div>
      </section>

      <section className={styles.intro} id="hakkimizda">
        <div className={styles.introImage}>
          <img src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1300&q=88" alt="Özenle tasarlanmış modern yaşam alanı" />
          <span>MEKÂNIN ÖTESİNDE BİR DEĞER</span>
        </div>
        <div className={styles.introCopy}>
          <p className={styles.eyebrowDark}>YESA REALTY YAKLAŞIMI</p>
          <h2>Bir mülkten fazlası.<br /><em>Bir sonraki adımınız.</em></h2>
          <p>Gayrimenkul kararları yalnızca metrekare ve fiyattan ibaret değildir. Konum, yaşam biçimi ve geleceğe dair beklentilerinizle birlikte düşünülmelidir. Süreci açık, özenli ve güvenilir bir danışmanlık anlayışıyla ele alıyoruz.</p>
          <a className={styles.darkTextLink} href="/mulkumu-satmak-istiyorum">Danışmanlık yaklaşımımız <Arrow /></a>
        </div>
      </section>

      <section className={styles.portfolio} id="portfoyler">
        <div className={styles.sectionTop}>
          <div>
            <p className={styles.eyebrowDark}>YESA REALTY SEÇKİSİ</p>
            <h2>Özenle sunulan<br /><em>yaşam alanları.</em></h2>
          </div>
          <a className={styles.darkTextLink} href="/portfoy">Tüm portföyleri inceleyin <Arrow /></a>
        </div>
        <div className={styles.listingGrid}>
          {listings.map((listing) => (
            <a className={listing.featured ? styles.listingFeatured : styles.listing} href={`/portfoy/${listing.slug}`} key={listing.slug}>
              <div className={styles.listingPhoto}>
                <img src={listing.image} alt={listing.alt} />
                <span>ÖRNEK İLAN TASARIMI</span>
              </div>
              <div className={styles.listingInfo}>
                <div><small>{listing.type} <i /> TRABZON</small><Arrow /></div>
                <h3>{listing.title}</h3>
                <p>Portföy detaylarını inceleyin</p>
              </div>
            </a>
          ))}
        </div>
        <p className={styles.portfolioNote}>Bu kartlar ilan sunumunun tasarım örnekleridir. Gerçek portföyler doğrulanmış fotoğraf ve bilgilerle ayrıca yayınlanacaktır.</p>
      </section>

      <section className={styles.paths}>
        <div className={styles.pathBuyer}>
          <div><p className={styles.eyebrowLight}>YENİ BİR YAŞAM ARAYANLARA</p><h2>Aradığınız<br /><em>adresi bulalım.</em></h2></div>
          <a href="/mulk-ariyorum">Mülk arama talebi oluşturun <Arrow /></a>
        </div>
        <div className={styles.pathSeller}>
          <div><p className={styles.eyebrowLight}>MÜLK SAHİPLERİNE</p><h2>Doğru alıcıyla<br /><em>buluşturalım.</em></h2></div>
          <a href="/mulkumu-satmak-istiyorum">Satış sürecini başlatalım <Arrow /></a>
        </div>
      </section>

      <section className={styles.regions}>
        <div className={styles.regionIntro}>
          <p className={styles.eyebrowDark}>TRABZON'U TANIYIN</p>
          <h2>Doğru adres,<br /><em>doğru çevreyle.</em></h2>
          <p>Bir gayrimenkulü değerlendirirken çevresini de tanımak gerekir. Trabzon'un farklı ilçelerini ve yaşam alanlarını keşfedin.</p>
          <a className={styles.darkTextLink} href="/bolgeler">Bölge rehberinin tamamı <Arrow /></a>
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

      <section className={styles.services} id="hizmetler">
        <div className={styles.sectionTop}>
          <div><p className={styles.eyebrowDark}>İHTİYACINIZA GÖRE</p><h2>Gayrimenkul yolculuğunuzda<br /><em>yanınızdayız.</em></h2></div>
          <p className={styles.servicesLead}>Bilgi, araç ve danışmanlık hizmetlerimizle karar sürecinizi kolaylaştırıyoruz.</p>
        </div>
        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <a href={service.href} className={styles.serviceCard} key={service.number}>
              <span className={styles.serviceNumber}>{service.number}</span>
              <span className={styles.serviceArrow}><Arrow /></span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <p className={styles.eyebrowLight}>YESA REALTY · TRABZON</p>
        <h2>Önemli kararlar,<br /><em>güvenle başlar.</em></h2>
        <p>Gayrimenkulünüzü değerlendirmek veya aradığınız mülkü bulmak için ilk adımı birlikte atalım.</p>
        <a className={styles.primaryButton} href="/ucretsiz-degerleme">YESA Realty ile iletişime geçin <Arrow /></a>
        <span className={styles.closingMonogram}>YESA</span>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <Brand />
          <p>Gayrimenkulde özenli danışmanlık.<br />Trabzon, Türkiye</p>
          <nav aria-label="Alt menü">
            <a href="/portfoy">Portföyler</a>
            <a href="/bolgeler">Bölgeler</a>
            <a href="/hesaplama-merkezi">Hesaplama</a>
            <a href="/ucretsiz-degerleme">İletişim</a>
          </nav>
        </div>
        <div className={styles.footerBottom}><span>© 2026 YESA Realty. Tüm hakları saklıdır.</span><span>Güvenle başlayan, değerle büyüyen yolculuk.</span></div>
      </footer>
    </main>
  );
}
