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
    label: "PORTFÖYÜMÜZ",
    href: "/portfoy",
    image: "/images/homepage/card-property.webp",
    alt: "Deniz manzaralı, çağdaş bir konut iç mekânı",
    icon: "home",
  },
  {
    title: "Yeni Yaşam Projeleri",
    label: "YENİ KONUTLAR",
    href: "#yeni-yasam-projeleri",
    image: "/images/homepage/card-project.webp",
    alt: "Yeni bir konut projesinin çağdaş dış mimarisi",
    icon: "building",
  },
  {
    title: "Gayrimenkul Danışmanlığı",
    label: "YESA REALTY HİZMETLERİ",
    href: "/ucretsiz-degerleme",
    image: "/images/homepage/card-consulting.webp",
    alt: "Profesyonel danışmanlık için hazırlanmış aydınlık ofis",
    icon: "handshake",
  },
];

const reasons = [
  {
    icon: "pin",
    title: "Trabzon’u yakından tanıyoruz",
    text: "İlçe ve mahallelerin özelliklerini, yerel piyasa koşullarıyla birlikte değerlendiriyoruz.",
  },
  {
    icon: "shield",
    title: "Açık ve şeffaf ilerliyoruz",
    text: "Fiyatlama, teklifler ve sürecin her aşamasında doğru bilgiyi paylaşıyoruz.",
  },
  {
    icon: "chart",
    title: "Gerçekçi değerleme yapıyoruz",
    text: "Konum, mülk özellikleri ve emsal verileri birlikte ele alıyoruz.",
  },
  {
    icon: "camera",
    title: "Mülkünüzü özenle tanıtıyoruz",
    text: "Nitelikli fotoğraf ve içerikle gayrimenkulünüzün güçlü yönlerini anlatıyoruz.",
  },
  {
    icon: "route",
    title: "Süreci baştan sona takip ediyoruz",
    text: "Gösterimden teklif ve müzakereye kadar iletişimi düzenli sürdürüyoruz.",
  },
  {
    icon: "building",
    title: "Yeni projelere alan açıyoruz",
    text: "İnşaat firmalarıyla kurulacak iş birlikleriyle yeni konutları alıcılarla buluşturmayı hedefliyoruz.",
  },
];

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand() {
  return (
    <a className={styles.brand} href="/" aria-label="YESA Realty ana sayfa">
      <img src="/yesa-lockup-ivory.png" alt="YESA Realty" />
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

  if (name === "home") {
    return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="m3 11 9-7 9 7M5.5 10v10h13V10M9 20v-6h6v6" /></svg>;
  }
  if (name === "building") {
    return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M4 20V7l8-4 8 4v13M2 20h20M8 9h1M15 9h1M8 13h1M15 13h1M11 20v-4h2v4" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M3 12.5 7.5 8l4 2.5 3-2.5 6.5 5M8.5 13.5l2 2a2 2 0 0 0 2.8 0l4.2-4M4 11l-2 2 4.5 5 2-2M20 11l2 2-4.5 5-2-2M10 8l2-2 2 2" /></svg>;
}

function ReasonIcon({ name }: { name: string }) {
  const props = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "pin":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M20 10.2c0 5.1-8 11.8-8 11.8S4 15.3 4 10.2a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case "shield":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M12 3 20 6v5.3c0 5.2-3.4 8.4-8 9.7-4.6-1.3-8-4.5-8-9.7V6l8-3Z" /><path d="m8.5 12 2.3 2.3 4.8-5" /></svg>;
    case "chart":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M4 20V12M10 20V8M16 20V4M22 20H2M3 8l5-3 5 1 7-5" /></svg>;
    case "camera":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M3 8h4l1.5-2h7L17 8h4v11H3z" /><circle cx="12" cy="13.5" r="3.5" /></svg>;
    case "route":
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><circle cx="6" cy="18" r="2" /><circle cx="18" cy="6" r="2" /><path d="M8 18h4a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3" /></svg>;
    default:
      return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M3 21V8l5-3v16M8 21h13V3l-7 3v15M12 10h2M12 13h2M12 16h2M17 9h1M17 12h1M17 15h1M1 21h22" /></svg>;
  }
}

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroPhoto} role="img" aria-label="Trabzon kıyısında çağdaş villa ve Karadeniz manzarası" />
        <div className={styles.heroShade} />

        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Brand />
            <nav className={styles.navigation} aria-label="Ana menü">
              <a href="/portfoy">Satılık & Kiralık</a>
              <a href="#yeni-yasam-projeleri">Yeni Yaşam Projeleri</a>
              <a href="#neden-biz">Neden Biz?</a>
              <a href="/bolgeler">Bölge Rehberi</a>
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
            <h1>Hayalinizdeki yaşam,<br /><em>doğru adresle</em> başlar.</h1>
            <p className={styles.heroLead}>Satılık ve kiralık gayrimenkuller, yeni konut projeleri ve güvenilir danışmanlık.</p>
          </div>

          <form className={styles.searchPanel} action="/portfoy" method="get" aria-label="Gayrimenkul ara">
            <label className={styles.searchField}>
              <span>İşlem türü</span>
              <select name="operation" defaultValue="Tümü">
                <option value="Tümü">Satılık veya kiralık</option>
                <option value="Satılık">Satılık</option>
                <option value="Kiralık">Kiralık</option>
              </select>
            </label>
            <label className={styles.searchField}>
              <span>Bölge</span>
              <select name="district" defaultValue="Tümü">
                <option value="Tümü">Tüm Trabzon</option>
                {regions.map((region) => <option value={region.name} key={region.slug}>{region.name}</option>)}
              </select>
            </label>
            <label className={styles.searchField}>
              <span>Gayrimenkul türü</span>
              <select name="category" defaultValue="Tümü">
                <option value="Tümü">Tüm türler</option>
                <option value="Konut">Konut</option>
                <option value="Müstakil">Müstakil</option>
                <option value="Arsa">Arsa</option>
              </select>
            </label>
            <button className={styles.searchButton} type="submit">Portföyde Ara <Arrow /></button>
          </form>

          <div className={styles.heroBottom}>
            <a className={styles.scrollCue} href="#hizmetler"><span />Keşfetmeye başlayın</a>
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
                <span className={styles.categoryLabel}>{category.label}</span>
                <span className={styles.categoryIcon}><CategoryIcon name={category.icon} /></span>
                <strong>{category.title}</strong>
              </span>
              <span className={styles.categoryArrow}><Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.why} id="neden-biz">
        <div className={styles.whyIntro}>
          <p className={styles.eyebrowLight}>YESA REALTY YAKLAŞIMI</p>
          <h2>Gayrimenkulde<br /><em>doğru kararın</em><br />yanındayız.</h2>
          <p>Bir mülkü almak, satmak veya kiralamak önemli bir karardır. Bölge bilgimizi, profesyonel tanıtım yaklaşımımızı ve şeffaf iletişim anlayışımızı sürecin her aşamasına taşıyoruz.</p>
          <a className={styles.whyLink} href="/mulkumu-satmak-istiyorum">Mülkünüz için bizimle görüşün <Arrow /></a>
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
        <div className={styles.whyOrb} aria-hidden="true" />
      </section>

      <section className={styles.projectBanner} id="yeni-yasam-projeleri">
        <div className={styles.projectContent}>
          <p className={styles.eyebrowLight}>YESA REALTY · YENİ KONUTLAR</p>
          <h2>Yeni Yaşam<br /><em>Projeleri</em></h2>
          <p>Yeni konut projelerini mimari özellikleri, konumları ve sundukları yaşam olanaklarıyla yakından tanıyın.</p>
          <a className={styles.projectButton} href="/mulk-ariyorum">Projeler hakkında bilgi alın <Arrow /></a>
        </div>
        <div className={styles.projectImage} role="img" aria-label="Modern mimariye sahip yeni konut projesi" />
      </section>

      <section className={styles.regions} id="bolge-rehberi">
        <div className={styles.regionIntro}>
          <p className={styles.eyebrowDark}>TRABZON’U TANIYIN</p>
          <h2>Yaşamın ritmini<br /><em>bölgeniz belirler.</em></h2>
          <p>Trabzon’un ilçelerini tanıyın; yaşam tarzınıza ve beklentilerinize uygun çevreyi keşfedin.</p>
          <a className={styles.darkLink} href="/bolgeler">Bölge rehberinin tamamı <Arrow /></a>
        </div>
        <div className={styles.regionList}>
          {regions.map((region) => (
            <a href={"/bolgeler/" + region.slug} key={region.slug}>
              <span className={styles.regionName}><strong>{region.name}</strong><small>{region.note}</small></span>
              <Arrow />
            </a>
          ))}
        </div>
      </section>

      <section className={styles.closing} id="iletisim">
        <div className={styles.closingInner}>
          <p className={styles.eyebrowLight}>YESA REALTY · TRABZON</p>
          <h2>Bir sonraki adımınız<br /><em>doğru adresten başlasın.</em></h2>
          <p>Gayrimenkulünüzü değerlendirmek veya aradığınız yaşam alanını bulmak için YESA Realty ile görüşün.</p>
          <a className={styles.closingButton} href="/ucretsiz-degerleme">Bizimle iletişime geçin <Arrow /></a>
          <svg className={styles.skyline} viewBox="0 0 520 140" aria-hidden="true">
            <path d="M0 128h520M26 128V89h26v39M34 89V70h11v19M66 128V101h37v27M79 101V82h11v19M120 128V52h33v76M129 52V38h15v14M166 128V89h42v39M178 89V73h17v16M221 128V67h43v61M232 67V49h20v18M279 128V95h34v33M325 128V43h43v85M337 43V28h18v15M382 128V84h38v44M393 84V68h15v16M435 128V98h31v30M448 98V83h8v15" />
          </svg>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <Brand />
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
