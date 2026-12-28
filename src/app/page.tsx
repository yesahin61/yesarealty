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
    href: "/portfoy",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=90",
    alt: "Geniş pencereli, doğal tonlarda modern bir yaşam alanı",
    icon: "home",
  },
  {
    title: "Yeni Yaşam Projeleri",
    href: "#yeni-yasam-projeleri",
    image: "https://images.unsplash.com/photo-1785255992721-df159630c0fe?auto=format&fit=crop&w=1400&q=90",
    alt: "Çağdaş mimariye sahip yeni konut yapısı",
    icon: "building",
  },
  {
    title: "Gayrimenkul Danışmanlığı",
    href: "/ucretsiz-degerleme",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90",
    alt: "Özenle tasarlanmış çağdaş bir çalışma ve danışmanlık alanı",
    icon: "handshake",
  },
];

const reasons = [
  {
    icon: "pin",
    title: "Bölge ve piyasa bilgisi",
    text: "Trabzon’un ilçe ve mahallelerini, yerel konut dinamikleriyle birlikte değerlendiriyoruz.",
  },
  {
    icon: "shield",
    title: "Şeffaf iletişim",
    text: "Fiyat, alıcı talepleri ve süreçteki gelişmeler hakkında açık bilgi paylaşıyoruz.",
  },
  {
    icon: "chart",
    title: "Gerçekçi fiyatlama",
    text: "Konum, mülkün özellikleri ve benzer gayrimenkulleri birlikte ele alıyoruz.",
  },
  {
    icon: "camera",
    title: "Özenli tanıtım",
    text: "Fotoğraf ve ilan içeriğini mülkün güçlü yönlerini doğru anlatacak şekilde hazırlıyoruz.",
  },
  {
    icon: "route",
    title: "Süreç koordinasyonu",
    text: "Gösterim, teklif ve müzakere aşamalarındaki iletişimi düzenli takip ediyoruz.",
  },
  {
    icon: "building",
    title: "Yeni proje iş birlikleri",
    text: "Yeni konut projelerini doğru bilgi ve profesyonel sunumla alıcılarla buluşturmayı hedefliyoruz.",
  },
];

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand({ tone = "ivory" }: { tone?: "ivory" | "petrol" | "bordo" }) {
  const logos = {
    ivory: "/yesa-logo-ivory.png",
    petrol: "/yesa-logo-petrol.png",
    bordo: "/yesa-logo-bordo.png",
  };

  return (
    <a className={styles.brand} href="/" aria-label="YESA Realty ana sayfa">
      <span className={styles.brandMark}>
        <img src={logos[tone]} alt="" />
      </span>
      <span className={styles.brandWordmark}>
        <strong>YESA</strong>
        <small>R E A L T Y</small>
      </span>
    </a>
  );
}

function CategoryIcon({ name }: { name: string }) {
  const props = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  let drawing;
  if (name === "home") {
    drawing = <><path d="m3 11 9-7 9 7" /><path d="M5.5 10v10h13V10M9 20v-6h6v6" /></>;
  } else if (name === "building") {
    drawing = <><path d="M4 20V7l8-4 8 4v13M2 20h20" /><path d="M8 9h1M15 9h1M8 13h1M15 13h1M11 20v-4h2v4" /></>;
  } else {
    drawing = <><path d="M3 12.5 7.5 8l4 2.5 3-2.5 6.5 5" /><path d="m8.5 13.5 2 2a2 2 0 0 0 2.8 0l4.2-4" /><path d="m4 11-2 2 4.5 5 2-2M20 11l2 2-4.5 5-2-2" /><path d="m10 8 2-2 2 2" /></>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>{drawing}</svg>;
}

function ReasonIcon({ name }: { name: string }) {
  const props = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  let drawing;
  switch (name) {
    case "pin":
      drawing = <><path d="M20 10.2c0 5.1-8 11.8-8 11.8S4 15.3 4 10.2a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>;
      break;
    case "shield":
      drawing = <><path d="M12 3 20 6v5.3c0 5.2-3.4 8.4-8 9.7-4.6-1.3-8-4.5-8-9.7V6l8-3Z" /><path d="m8.5 12 2.3 2.3 4.8-5" /></>;
      break;
    case "chart":
      drawing = <><path d="M4 20V12M10 20V8M16 20V4M22 20H2" /><path d="m3 8 5-3 5 1 7-5" /></>;
      break;
    case "camera":
      drawing = <><path d="M3 8h4l1.5-2h7L17 8h4v11H3z" /><circle cx="12" cy="13.5" r="3.5" /></>;
      break;
    case "route":
      drawing = <><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h4a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3" /></>;
      break;
    default:
      drawing = <><path d="M3 21V8l5-3v16M8 21h13V3l-7 3v15M12 10h2M12 13h2M12 16h2M17 9h1M17 12h1M17 15h1" /><path d="M1 21h22" /></>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>{drawing}</svg>;
}

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroPhoto} role="img" aria-label="Yamaçta konumlanan çağdaş konutlar ve akşam manzarası" />
        <div className={styles.heroShade} />

        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Brand tone="ivory" />
            <nav className={styles.navigation} aria-label="Ana menü">
              <a href="/portfoy">Satılık & Kiralık</a>
              <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
              <a href="#neden-biz">Neden Biz?</a>
              <a href="/bolgeler">Bölge Rehberi</a>
              <a href="#neden-biz">Hakkımızda</a>
              <a href="#iletisim">İletişim</a>
            </nav>
            <a className={styles.headerCta} href="/ucretsiz-degerleme">Ücretsiz Değerleme <Arrow /></a>
            <details className={styles.mobileMenu}>
              <summary>Menü <span>＋</span></summary>
              <nav aria-label="Mobil menü">
                <a href="/portfoy">Satılık & Kiralık</a>
                <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
                <a href="#neden-biz">Neden Biz?</a>
                <a href="/bolgeler">Bölge Rehberi</a>
                <a href="#iletisim">İletişim</a>
              </nav>
            </details>
          </div>
        </header>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrowLight}>TRABZON’DA GAYRİMENKUL DANIŞMANLIĞI</p>
            <h1>Hayalinizdeki<br />Yaşam, <em>Doğru</em><br /><em>Adresle Başlar.</em></h1>
            <p className={styles.heroLead}>Trabzon’un güzelliklerini, güvenilir bir emlak tecrübesiyle keşfedin.</p>
            <a className={styles.primaryButton} href="/portfoy">Portföyü Keşfet <Arrow /></a>
          </div>
          <div className={styles.heroBottom}>
            <a className={styles.scrollCue} href="#hizmetler"><span />Aşağı kaydırın</a>
            <span className={styles.heroLocation}>TRABZON <i /> TÜRKİYE</span>
          </div>
        </div>
      </section>

      <section className={styles.categories} id="hizmetler" aria-label="YESA Realty hizmetleri">
        <div className={styles.categoryGrid}>
          {categories.map((category) => (
            <a className={styles.categoryCard} href={category.href} key={category.title}>
              <img src={category.image} alt={category.alt} />
              <span className={styles.categoryShade} />
              <span className={styles.categoryCopy}>
                <span className={styles.categoryIcon}><CategoryIcon name={category.icon} /></span>
                <strong>{category.title}</strong>
              </span>
              <span className={styles.categoryArrow}><Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.why} id="neden-biz">
        <span className={styles.whyWatermark} aria-hidden="true">
          <img src="/yesa-logo-petrol.png" alt="" />
        </span>
        <div className={styles.whyIntro}>
          <p className={styles.eyebrowDark}>YESA REALTY YAKLAŞIMI</p>
          <h2>Neden<br /><em>YESA Realty?</em></h2>
          <p>Gayrimenkul kararları yalnızca bir ilan yayınlamaktan ibaret değil. Doğru fiyatlama, özenli tanıtım ve güvenilir iletişimle sürecin her aşamasını önemsiyoruz.</p>
          <a className={styles.darkLink} href="/mulkumu-satmak-istiyorum">Çalışma yaklaşımımızı tanıyın <Arrow /></a>
        </div>
        <div className={styles.reasonGrid}>
          {reasons.map((reason) => (
            <article className={styles.reasonCard} key={reason.title}>
              <span className={styles.reasonSymbol}><ReasonIcon name={reason.icon} /></span>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.projectBanner} id="yeni-yasam-projeleri">
        <div className={styles.projectContent}>
          <p className={styles.eyebrowLight}>YESA REALTY İŞ BİRLİĞİYLE</p>
          <h2>Yeni Yaşam<br /><em>Projeleri</em></h2>
          <p>Yeni konut projelerini; mimari özellikleri, konumları ve sundukları yaşam olanaklarıyla yakından tanıyın.</p>
          <a className={styles.projectButton} href="/mulk-ariyorum">Projeler hakkında bilgi alın <Arrow /></a>
        </div>
        <div className={styles.projectImage} role="img" aria-label="Çağdaş mimaride yeni konut projesi" />
      </section>

      <section className={styles.regions} id="bolge-rehberi">
        <div className={styles.regionIntro}>
          <p className={styles.eyebrowDark}>TRABZON’U TANIYIN</p>
          <h2>Doğru adres,<br /><em>doğru çevreyle.</em></h2>
          <p>Trabzon’un farklı ilçelerini ve yaşam alanlarını tanıyın. Size uygun bölgeyi keşfederek gayrimenkul arayışınıza yön verin.</p>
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
          <p className={styles.eyebrowLight}>YESA REALTY · TRABZON</p>
          <h2>Doğru Emlak,<br /><em>Doğru Adres.</em></h2>
          <p>Gayrimenkulünüzü değerlendirmek veya aradığınız yaşam alanını bulmak için YESA Realty ile iletişime geçin.</p>
          <a className={styles.closingButton} href="/ucretsiz-degerleme">Bizimle İletişime Geçin <Arrow /></a>
          <span className={styles.closingWatermark}>YESA</span>
          <svg className={styles.skyline} viewBox="0 0 520 140" aria-hidden="true">
            <path d="M0 128h520M26 128V89h26v39M34 89V70h11v19M66 128V101h37v27M79 101V82h11v19M120 128V52h33v76M129 52V38h15v14M166 128V89h42v39M178 89V73h17v16M221 128V67h43v61M232 67V49h20v18M279 128V95h34v33M325 128V43h43v85M337 43V28h18v15M382 128V84h38v44M393 84V68h15v16M435 128V98h31v30M448 98V83h8v15" />
          </svg>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <Brand tone="ivory" />
          <p>Gayrimenkulde özenli danışmanlık.<br />Trabzon, Türkiye</p>
          <nav aria-label="Alt menü">
            <a href="/portfoy">Portföy</a>
            <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
            <a href="#neden-biz">Neden YESA Realty?</a>
            <a href="/bolgeler">Bölge Rehberi</a>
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
