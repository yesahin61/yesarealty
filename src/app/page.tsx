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
    title: "Satılık ve Kiralık Gayrimenkuller",
    href: "/portfoy",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88",
    alt: "Geniş pencereli, aydınlık modern konut",
    icon: "⌂",
  },
  {
    title: "Yeni Yaşam Projeleri",
    href: "#yeni-yasam-projeleri",
    image: "https://images.pexels.com/photos/9962379/pexels-photo-9962379.jpeg?cs=srgb&dl=pexels-plato-terentev-3804555-9962379.jpg&fm=jpg",
    alt: "Çağdaş konut mimarisi",
    icon: "▥",
  },
  {
    title: "Gayrimenkul Danışmanlığı",
    href: "/ucretsiz-degerleme",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=88",
    alt: "Zarif ve profesyonel danışmanlık ofisi",
    icon: "⌘",
  },
];

const reasons = [
  {
    icon: "pin",
    title: "Bölgeyi ve piyasayı yakından tanıyoruz",
    text: "Trabzon’un ilçelerini, mahallelerini ve yerel gayrimenkul dinamiklerini dikkate alıyoruz.",
  },
  {
    icon: "shield",
    title: "Güvenilir ve şeffaf bir süreç sunuyoruz",
    text: "Her aşamada doğru bilgi vermeyi ve açık iletişim kurmayı önemsiyoruz.",
  },
  {
    icon: "home",
    title: "Mülkünüzü en doğru şekilde değerlendiriyoruz",
    text: "Konum, özellikler ve güncel piyasa koşullarını birlikte ele alıyoruz.",
  },
  {
    icon: "users",
    title: "Doğru alıcılarla buluşturmayı hedefliyoruz",
    text: "Mülkün niteliğine ve beklentilere uygun tanıtım yaklaşımı belirliyoruz.",
  },
  {
    icon: "clock",
    title: "Süreci başından sonuna takip ediyoruz",
    text: "Gösterim, teklif ve müzakere aşamalarında iletişimi sürdürüyoruz.",
  },
  {
    icon: "building",
    title: "Yeni yaşam projeleriyle alternatifler sunuyoruz",
    text: "Yeni konut projelerini özellikleri ve konumlarıyla tanıtmayı amaçlıyoruz.",
  },
];

function Arrow() {
  return <span className={styles.arrow} aria-hidden="true">›</span>;
}

function Brand({ tone = "ivory" }: { tone?: "ivory" | "petrol" | "bordo" }) {
  const logos = {
    ivory: "/yesa-logo-ivory.png",
    petrol: "/yesa-logo-petrol.png",
    bordo: "/yesa-logo-bordo.png",
  };

  return (
    <a className={styles.brand} href="/" aria-label="YESA Realty ana sayfa">
      <img src={logos[tone]} alt="YESA Realty" />
    </a>
  );
}

function ReasonIcon({ name }: { name: string }) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.45,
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
    case "home":
      drawing = <><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1V10Z" /><path d="M8 21v-7h8v7" /></>;
      break;
    case "users":
      drawing = <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1.5A5.5 5.5 0 0 1 8.5 13h1A5.5 5.5 0 0 1 15 18.5V20" /><path d="M16 5.2a3 3 0 0 1 0 5.7M17 13.2a5 5 0 0 1 4 4.9V20" /></>;
      break;
    case "clock":
      drawing = <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /><path d="M9 2h6" /></>;
      break;
    default:
      drawing = <><path d="M3 21V8l5-3v16M8 21h13V3l-7 3v15M12 10h2M12 13h2M12 16h2M17 9h1M17 12h1M17 15h1" /><path d="M1 21h22" /></>;
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true" {...shared}>{drawing}</svg>;
}

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroCoast} role="img" aria-label="Trabzon’un Karadeniz kıyısı ve şehir manzarası" />
        <div className={styles.heroVilla} aria-hidden="true" />
        <div className={styles.heroShade} />

        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Brand tone="ivory" />
            <nav className={styles.navigation} aria-label="Ana menü">
              <a href="/portfoy">Satılık & Kiralık</a>
              <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
              <a href="#neden-biz">Neden Biz?</a>
              <a href="/bolgeler">Rehber</a>
              <a href="#hakkimizda">Hakkımızda</a>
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
                <a href="#hakkimizda">Hakkımızda</a>
                <a href="#iletisim">İletişim</a>
              </nav>
            </details>
          </div>
        </header>

        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrowLight}>TRABZON’DA GAYRİMENKULÜN DOĞRU ADRESİ</p>
            <h1>Hayalinizdeki<br />Yaşam, <em>Doğru</em><br /><em>Adresle Başlar.</em></h1>
            <p className={styles.heroLead}>Trabzon’un güzelliklerini, güvenilir bir emlak tecrübesiyle keşfedin.</p>
            <a className={styles.primaryButton} href="/portfoy">Portföyü Keşfet <Arrow /></a>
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
                <span className={styles.categoryIcon} aria-hidden="true">{category.icon}</span>
                <strong>{category.title}</strong>
              </span>
              <span className={styles.categoryArrow}><Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.why} id="neden-biz">
        <img className={styles.whyWatermark} src="/yesa-logo-petrol.png" alt="" aria-hidden="true" />
        <div className={styles.whyIntro}>
          <p className={styles.eyebrowDark}>YESA REALTY</p>
          <h2>Neden<br /><em>YESA Realty?</em></h2>
          <p>Gayrimenkulünüzü yalnızca pazarlamıyor, sürecin tamamını önemsiyoruz. Doğru bilgi, profesyonel yaklaşım ve güçlü bölge bilgimizle her adımda yanınızdayız.</p>
          <a className={styles.darkLink} href="/mulkumu-satmak-istiyorum">Bizi daha yakından tanıyın <Arrow /></a>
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
          <p className={styles.eyebrowDark}>YESA REALTY İŞ BİRLİĞİYLE</p>
          <h2>Yeni Yaşam<br /><em>Projeleri</em></h2>
          <p>Geleceğin yaşam alanlarını bugünden keşfedin. Yeni konut projelerini mimari özellikleri, konumları ve sundukları olanaklarla yakından tanıyın.</p>
          <a className={styles.projectButton} href="/mulk-ariyorum">Projeleri İncele <Arrow /></a>
        </div>
        <div className={styles.projectImage} role="img" aria-label="Modern apartmanlardan oluşan yeni konut projesi" />
      </section>

      <section className={styles.portfolioStrip} id="hakkimizda">
        <div>
          <p className={styles.eyebrowDark}>YESA REALTY PORTFÖYÜ</p>
          <h2>Doğru gayrimenkul,<br /><em>doğru danışmanlık.</em></h2>
        </div>
        <a className={styles.darkLink} href="/portfoy">Satılık ve kiralık portföyleri inceleyin <Arrow /></a>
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
          <div className={styles.closingBrand}><Brand tone="ivory" /></div>
          <div className={styles.closingCopy}>
            <h2>Doğru Emlak,<br /><em>Doğru Adres.</em></h2>
            <p>YESA Realty ile hayallerinize bir adım daha yakınsınız.</p>
            <a className={styles.closingButton} href="/ucretsiz-degerleme">Bizimle İletişime Geçin <Arrow /></a>
          </div>
          <svg className={styles.skyline} viewBox="0 0 460 130" aria-hidden="true">
            <path d="M4 116h452M30 116V76h35v40M38 76V58h19v18M44 58V40h8v18M78 116V88h32v28M87 88V72h14v16M125 116V54h34v62M134 54V38h16v16M141 38V25h4v13M174 116V82h40v34M185 82V66h18v16M229 116V61h42v55M239 61V45h22v16M284 116V90h31v26M326 116V48h39v68M337 48V31h17v17M344 31V17h4v14M382 116V80h30v36M391 80V63h12v17M425 116V92h21v24" />
          </svg>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <span>Gayrimenkulde özenli danışmanlık · Trabzon, Türkiye</span>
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
