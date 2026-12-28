import Image from "next/image";
import Link from "next/link";
import { createSiteMetadata } from "@/lib/site-metadata";
import styles from "./Homepage.module.css";

export const metadata = createSiteMetadata({
  title: "Trabzon Gayrimenkul Danışmanlığı | YESA Realty",
  description:
    "Trabzon'da satılık ve kiralık konut, villa, arsa ve ticari gayrimenkul danışmanlığı; mülk sahipleri için satış, kiralama ve ücretsiz ön değerlendirme hizmetlerini keşfedin.",
  canonicalPath: "/",
});

const regions = [
  { name: "Ortahisar", slug: "ortahisar", note: "Şehrin merkezinde yaşam" },
  { name: "Akçaabat", slug: "akcaabat", note: "Sahil ve yerleşim dokusu" },
  { name: "Yomra", slug: "yomra", note: "Doğu sahilinde yeni yaşam" },
  { name: "Çarşıbaşı", slug: "carsibasi", note: "Batı sahilinin sakinliği" },
  { name: "Vakfıkebir", slug: "vakfikebir", note: "Büyükliman çevresi" },
  { name: "Beşikdüzü", slug: "besikduzu", note: "Gelişen yaşam alanları" },
];

const services = [
  {
    number: "01",
    label: "MÜLK SAHİPLERİ",
    title: "Mülkünüzü Bize Emanet Edin",
    description: "Satış veya kiralama süreciniz için doğru hazırlık ve pazarlama yaklaşımını birlikte belirleyelim.",
    href: "/mulkumu-satmak-istiyorum",
  },
  {
    number: "02",
    label: "ALICI ADAYLARI",
    title: "Aradığınız Mülkü Birlikte Bulalım",
    description: "İhtiyaçlarınızı ve beklentilerinizi paylaşın; size uygun gayrimenkulü birlikte araştıralım.",
    href: "/mulk-ariyorum",
  },
  {
    number: "03",
    label: "ÜCRETSİZ ÖN DEĞERLENDİRME",
    title: "Mülkünüzün Değerini Öğrenin",
    description: "Konum ve gayrimenkul özelliklerinizi dikkate alan bir ön değerlendirme talebi oluşturun.",
    href: "/ucretsiz-degerleme",
  },
];


const portfolioTypes = [
  {
    title: "Konut",
    label: "DAİRE VE KONUT",
    description: "Farklı yaşam ihtiyaçlarına uygun konut seçenekleri.",
    href: "/portfoy?category=Konut",
    image: "https://images.pexels.com/photos/36601409/pexels-photo-36601409.jpeg?auto=compress&cs=tinysrgb&w=2400&q=96",
    alt: "Aydınlık, modern ve ferah konut iç mekânı",
  },
  {
    title: "Villa & Müstakil",
    label: "BAĞIMSIZ YAŞAM",
    description: "Daha özel ve bağımsız yaşam alanlarını inceleyin.",
    href: "/portfoy?category=M%C3%BCstakil",
    image: "https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&w=2400&q=96",
    alt: "Çağdaş mimariye sahip müstakil konut",
  },
  {
    title: "Arsa & Arazi",
    label: "YATIRIM VE GELİŞİM",
    description: "Arsa ve arazi seçeneklerini ayrı kategoride keşfedin.",
    href: "/portfoy?category=Arsa",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2600&q=96",
    alt: "Doğal peyzaj içinde geniş arazi görünümü",
  },
  {
    title: "Ticari Gayrimenkul",
    label: "İŞ YERİ VE TİCARİ ALANLAR",
    description: "Ofis, mağaza ve iş yeri seçeneklerini keşfedin.",
    href: "/portfoy?category=Ticari",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=94",
    alt: "Modern mimariye sahip ticari ofis binası",
  },
];

type ReasonIconName = "pin" | "chart" | "camera" | "target" | "route" | "building";

const reasons: { icon: ReasonIconName; title: string; text: string }[] = [
  {
    icon: "pin",
    title: "Trabzon’u yakından tanıyoruz",
    text: "İlçe ve mahallelerin özelliklerini, ulaşımını ve yerel konut dinamiklerini birlikte değerlendiriyoruz.",
  },
  {
    icon: "chart",
    title: "Gerçekçi fiyatlandırma yapıyoruz",
    text: "Mülkün konumunu, metrekaresini, bina özelliklerini ve benzer gayrimenkulleri dikkate alıyoruz.",
  },
  {
    icon: "camera",
    title: "Mülkünüzü özenle tanıtıyoruz",
    text: "Fotoğraf, açıklama ve teknik bilgileri bir bütün olarak hazırlayıp mülkün güçlü yönlerini doğru anlatıyoruz.",
  },
  {
    icon: "target",
    title: "Doğru alıcıya ulaşmayı hedefliyoruz",
    text: "Gayrimenkulün özelliklerine uygun hedef kitleyi ve tanıtım yaklaşımını belirlemeye önem veriyoruz.",
  },
  {
    icon: "route",
    title: "Süreci baştan sona takip ediyoruz",
    text: "Gösterim, teklif ve müzakere aşamalarında iletişimi ve taraflar arasındaki koordinasyonu sürdürüyoruz.",
  },
  {
    icon: "building",
    title: "Yeni projelere alan açıyoruz",
    text: "İnşaat firmalarıyla iş birlikleri kapsamında yeni konut projelerini alıcılarla buluşturmayı amaçlıyoruz.",
  },
];

function Arrow() {
  return (
    <svg className={styles.arrow} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand({ tone = "light" }: { tone?: "light" | "dark" }) {
  const logo = tone === "light" ? "/yesa-logo-ivory.png" : "/yesa-logo-petrol.png";
  return (
    <Link className={styles.brand} href="/" aria-label="YESA Realty ana sayfa">
      <Image src={logo} alt="YESA özgün parmak izi logosu" width={82} height={82} />
    </Link>
  );
}

function ReasonIcon({ name }: { name: ReasonIconName }) {
  const shared = {
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.35,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "pin":
      return <svg {...shared}><path d="M26 13c0 7-10 16-10 16S6 20 6 13a10 10 0 1 1 20 0Z" /><circle cx="16" cy="13" r="3" /></svg>;
    case "chart":
      return <svg {...shared}><path d="M5 27V17M13 27V11M21 27V5M28 27H3" /><path d="m5 11 7-4 6 2 9-6" /></svg>;
    case "camera":
      return <svg {...shared}><path d="M4 11h6l2-3h8l2 3h6v16H4z" /><circle cx="16" cy="19" r="5" /></svg>;
    case "target":
      return <svg {...shared}><circle cx="16" cy="16" r="11" /><circle cx="16" cy="16" r="6" /><circle cx="16" cy="16" r="1.5" /><path d="m20 12 7-7M22 5h5v5" /></svg>;
    case "route":
      return <svg {...shared}><circle cx="7" cy="25" r="2.5" /><circle cx="25" cy="7" r="2.5" /><path d="M9.5 25H16a5 5 0 0 0 5-5V12a5 5 0 0 1 5-5" /></svg>;
    default:
      return <svg {...shared}><path d="M5 28V9l11-5 11 5v19M2 28h28" /><path d="M10 13h2M20 13h2M10 18h2M20 18h2M14 28v-6h4v6" /></svg>;
  }
}

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero} aria-label="YESA Realty ana sayfa">
        <div className={styles.heroCoastPhoto} aria-hidden="true" />
        <div className={styles.heroArchitecturePhoto} aria-hidden="true" />
        <div className={styles.heroShade} aria-hidden="true" />

        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Brand />
            <nav className={styles.navigation} aria-label="Ana menü">
              <Link href="/portfoy">Portföyümüz</Link>
              <Link href="/yeni-yasam-projeleri">Yeni Yaşam Projeleri</Link>
              <Link href="/bolgeler">Bölgeler</Link>
              <details className={styles.navigationDropdown} aria-label="Rehber menüsü">
                <summary>
                  Rehberler
                  <span aria-hidden="true">⌄</span>
                </summary>
                <div className={styles.navigationDropdownPanel}>
                  <div className={styles.navigationDropdownGroup}>
                    <p>YAŞAM VE BÖLGE</p>
                    <Link href="/mahalle-rehberi">Mahalle Rehberi</Link>
                    <Link href="/site-yasam-rehberi">Site & Yaşam Rehberi</Link>
                  </div>
                  <div className={styles.navigationDropdownGroup}>
                    <p>BİLGİ VE ARAÇLAR</p>
                    <Link href="/emlak-sozlugu">Türkiye Emlak Sözlüğü</Link>
                    <Link href="/hesaplama-merkezi">Hesaplama Merkezi</Link>
                    <Link href="/ilan-karsilastirma">İlan Karşılaştırma</Link>
                    <Link href="/harita">Harita ve Yakın Çevre</Link>
                  </div>
                </div>
              </details>
              <a href="#yesa-realty">Hakkımızda</a>
            </nav>
            <Link className={styles.headerCta} href="/mulkumu-satmak-istiyorum">
              Mülkünüzü Bize Emanet Edin <Arrow />
            </Link>
            <details className={styles.mobileMenu}>
              <summary>MENÜ <span>＋</span></summary>
              <nav aria-label="Mobil menü">
                <Link href="/portfoy">Satılık & Kiralık Portföy</Link>
                <Link href="/yeni-yasam-projeleri">Yeni Yaşam Projeleri</Link>
                <a href="#neden-biz">Neden YESA Realty?</a>
                <a href="#yesa-realty">Hakkımızda</a>
                <Link href="/bolgeler">Bölge Rehberi</Link>
                <Link href="/mahalle-rehberi">Mahalle Rehberi</Link>
                <Link href="/site-yasam-rehberi">Site & Yaşam Rehberi</Link>
                <Link href="/ekibimize-katilin">Ekibimize Katılın</Link>
                <Link href="/emlak-sozlugu">Türkiye Emlak Sözlüğü</Link>
                <Link href="/hesaplama-merkezi">Hesaplama Merkezi</Link>
                <Link href="/ilan-karsilastirma">İlan Karşılaştırma</Link>
                <Link href="/harita">Harita ve Yakın Çevre</Link>
                <Link href="/mulkumu-satmak-istiyorum">Mülkünüzü Bize Emanet Edin</Link>
              </nav>
            </details>
          </div>
        </header>

        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrowLight}>TRABZON · GAYRİMENKUL DANIŞMANLIĞI</p>
            <h1>Gayrimenkulde<br /><em>doğru adres,</em><br />güvenle başlar.</h1>
            <p className={styles.heroLead}>
              Satılık ve kiralık gayrimenkuller, yeni konut projeleri ve mülk sahiplerine özel danışmanlık.
            </p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/portfoy">Portföyü Keşfet <Arrow /></Link>
              <Link className={styles.secondaryButton} href="/mulkumu-satmak-istiyorum">Mülkümü Satmak veya Kiralamak İstiyorum</Link>
            </div>
          </div>
          <div className={styles.heroBottom}>
            <span className={styles.heroSignature}>YESA REALTY <i /> TRABZON, TÜRKİYE</span>
            <a className={styles.scrollCue} href="#hizmetler">Aşağı kaydırın <span>↓</span></a>
          </div>
        </div>
      </section>

      <section className={styles.portfolioHub} id="portfoy-vitrini">
        <div className={styles.portfolioHubInner}>
          <div className={styles.portfolioHubHeading}>
            <div>
              <p className={styles.eyebrowDark}>YESA REALTY · PORTFÖYÜMÜZ</p>
              <h2>Size uygun gayrimenkulü<br /><em>birlikte keşfedelim.</em></h2>
            </div>
            <p>
              Trabzon’da konut, villa, arsa ve ticari gayrimenkul seçeneklerini kategorilerine göre inceleyin.
              Aradığınız mülkü bulamadıysanız talebinizi bize iletin.
            </p>
          </div>

          <div className={styles.portfolioTypeGrid}>
            {portfolioTypes.map((item) => (
              <Link className={styles.portfolioTypeCard} href={item.href} key={item.title}>
                <div className={styles.portfolioTypeImage}>
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1120px) 50vw, 25vw" loading="lazy" />
                  <span className={styles.portfolioTypeShade} />
                  <span className={styles.portfolioTypeBadge}>TEMSİLİ GÖRSEL</span>
                  <span className={styles.portfolioTypeArrow}><Arrow /></span>
                </div>
                <div className={styles.portfolioTypeCopy}>
                  <span>{item.label}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className={styles.portfolioHubFooter}>
            <p className={styles.portfolioDisclosure}>
              <span className={styles.portfolioDisclosureLabel}>PORTFÖY BİLGİSİ</span>
              Bu görseller gayrimenkul türlerini tanıtmak içindir; gerçek satılık veya kiralık ilan değildir.
              Doğrulanmış YESA Realty portföyleri yayına hazır olduğunda katalogda yer alacaktır.
            </p>
            <div>
              <Link className={styles.portfolioAllLink} href="/portfoy">Tüm portföyleri inceleyin <Arrow /></Link>
              <Link className={styles.portfolioOwnerLink} href="/mulkumu-satmak-istiyorum">Mülkünüzü portföyümüze ekleyin</Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.services} id="hizmetler" aria-label="YESA Realty hizmetleri">
        <div className={styles.serviceRailHeading}>
          <p className={styles.eyebrowDark}>YESA REALTY İLE ÇALIŞMAK</p>
          <span>Alıcı ve mülk sahipleri için açık, planlı, kişisel bir danışmanlık.</span>
        </div>
        <div className={styles.serviceRail}>
          {services.map((service) => (
            <a className={styles.serviceRailItem} href={service.href} key={service.number}>
              <span className={styles.serviceRailNumber}>{service.number}</span>
              <div className={styles.serviceRailCopy}>
                <p>{service.label}</p>
                <h2>{service.title}</h2>
                <span>{service.description}</span>
              </div>
              <span className={styles.serviceRailArrow}><Arrow /></span>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.decisionTools} aria-labelledby="decision-tools-title">
        <div className={styles.decisionToolsInner}>
          <div className={styles.decisionToolsHeading}>
            <div>
              <p className={styles.eyebrowDark}>YESA REALTY · KARAR DESTEK ARAÇLARI</p>
              <h2 id="decision-tools-title">Kararınızı <em>bilgiyle destekleyin.</em></h2>
            </div>
            <p>
              Gayrimenkul seçeneklerini değerlendirirken ihtiyaç duyacağınız hesaplama,
              karşılaştırma ve konum araçlarını tek yerde keşfedin.
            </p>
          </div>

          <div className={styles.decisionToolsGrid}>
            <Link className={styles.decisionToolCard} href="/hesaplama-merkezi">
              <span className={styles.decisionToolNumber}>01</span>
              <div className={styles.decisionToolCopy}>
                <p>HESAPLAMA MERKEZİ</p>
                <h3>Rakamları netleştirin.</h3>
                <span>Konut kredisi, tapu masrafı, kira getirisi ve komisyon hesapları.</span>
              </div>
              <span className={styles.decisionToolArrow}><Arrow /></span>
            </Link>

            <Link className={styles.decisionToolCard} href="/ilan-karsilastirma">
              <span className={styles.decisionToolNumber}>02</span>
              <div className={styles.decisionToolCopy}>
                <p>İLAN KARŞILAŞTIRMA</p>
                <h3>Seçenekleri yan yana görün.</h3>
                <span>İki veya üç gayrimenkulün fiyatını, alanını ve özelliklerini değerlendirin.</span>
              </div>
              <span className={styles.decisionToolArrow}><Arrow /></span>
            </Link>

            <Link className={styles.decisionToolCard} href="/harita">
              <span className={styles.decisionToolNumber}>03</span>
              <div className={styles.decisionToolCopy}>
                <p>HARİTA VE YAKIN ÇEVRE</p>
                <h3>Konumun çevresini tanıyın.</h3>
                <span>Seçtiğiniz noktanın yakınındaki sağlık, eğitim, alışveriş ve ulaşım kayıtlarını inceleyin.</span>
              </div>
              <span className={styles.decisionToolArrow}><Arrow /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.about} id="yesa-realty">
        <div className={styles.aboutVisual}>
          <div className={styles.aboutBrandStamp} aria-hidden="true"><Image src="/yesa-logo-ivory.png" alt="" width={512} height={512} /></div>
          <Image
            src="https://images.pexels.com/photos/7045703/pexels-photo-7045703.jpeg?auto=compress&cs=tinysrgb&w=2400&q=96"
            alt="Doğal malzemeler ve geniş pencerelerle tasarlanmış modern yaşam alanı"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            loading="lazy"
          />
          <div className={styles.aboutCaption}>
            <span>YESA REALTY</span>
            <strong>Gayrimenkulde özenli bir yaklaşım.</strong>
          </div>
        </div>
        <div className={styles.aboutCopy}>
          <p className={styles.eyebrowDark}>BİZ KİMİZ? · YESA REALTY</p>
          <h2>Trabzon’da gayrimenkule<br /><em>özenle yaklaşırız.</em></h2>
          <p>
            YESA Realty olarak Trabzon’da gayrimenkul alım, satım ve kiralama süreçlerini
            yalnızca bir ilan yayını olarak görmüyoruz. Her mülkün konumunu, fiziksel
            özelliklerini ve hitap ettiği alıcı kitlesini dikkate alarak doğru sunumla
            buluşturmayı önemsiyoruz.
          </p>
          <p>
            Mülk sahiplerine anlaşılır bir yol haritası sunmayı, alıcıların ise ihtiyaçlarına
            uygun gayrimenkulü güvenle değerlendirmelerine yardımcı olmayı hedefliyoruz.
            İletişimden tanıtıma, gösterimden teklif aşamasına kadar süreci planlı ve
            şeffaf şekilde yürütmeye özen gösteriyoruz.
          </p>
          <div className={styles.aboutPrinciples}>
            <div><span>01</span><strong>Yerel piyasa odağı</strong></div>
            <div><span>02</span><strong>Özenli mülk sunumu</strong></div>
            <div><span>03</span><strong>Şeffaf süreç takibi</strong></div>
          </div>
          <Link className={styles.textLink} href="/mulkumu-satmak-istiyorum">YESA Realty ile çalışın <Arrow /></Link>
        </div>
      </section>

      <section className={styles.why} id="neden-biz">
        <div className={styles.whyWatermark} aria-hidden="true"><Image src="/yesa-logo-ivory.png" alt="" width={512} height={512} /></div>
        <div className={styles.whyHeading}>
          <div>
            <p className={styles.eyebrowLight}>BİZİ FARKLI KILAN YAKLAŞIM</p>
            <h2>Neden <em>YESA Realty?</em></h2>
          </div>
          <p>
            Gayrimenkulünüzün doğru şekilde değerlendirilmesi, tanıtılması ve hedef kitlesiyle
            buluşması için sürecin her aşamasını önemsiyoruz.
          </p>
        </div>
        <div className={styles.reasonGrid}>
          {reasons.map((reason, index) => (
            <article className={styles.reasonCard} key={reason.title}>
              <div className={styles.reasonTopline}>
                <span className={styles.reasonIcon}><ReasonIcon name={reason.icon} /></span>
                <span className={styles.reasonNumber}>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.projects} id="yeni-yasam-projeleri">
        <div className={styles.projectCopy}>
          <p className={styles.eyebrowLight}>YESA REALTY · YENİ YAŞAM PROJELERİ</p>
          <h2>Yeni bir yaşamın<br /><em>ilk adımı.</em></h2>
          <p>
            Müteahhitler ve inşaat firmalarıyla geliştirilecek iş birlikleri kapsamında,
            yeni konut projelerini mimarisi, daire tipleri, konumu ve teslim bilgileriyle
            alıcılarla buluşturmayı hedefliyoruz.
          </p>
          <ul>
            <li>Proje ve konum tanıtımı</li>
            <li>Daire tipleri ve özellikleri</li>
            <li>Fiyat, ödeme ve teslim bilgileri</li>
          </ul>
          <Link className={styles.projectButton} href="/yeni-yasam-projeleri#isbirligi">Proje iş birliğini görüşelim <Arrow /></Link>
        </div>
        <div className={styles.projectVisual}>
          <Image
            src="https://images.pexels.com/photos/34360409/pexels-photo-34360409.jpeg?auto=compress&cs=tinysrgb&w=2600&q=96"
            alt="Çağdaş mimari çizgilere sahip yeni konut ve çevre düzenlemesi"
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            loading="lazy"
          />
          <span>YENİ YAŞAM PROJELERİ <i /> YESA REALTY</span>
        </div>
      </section>

      <section className={styles.regions} id="bolge-rehberi">
        <div className={styles.regionIntro}>
          <p className={styles.eyebrowDark}>TRABZON’U TANIYIN</p>
          <h2>Yaşamınıza uygun<br /><em>bölgeyi keşfedin.</em></h2>
          <p>
            Trabzon’un farklı ilçelerini tanıyın; yaşam alanlarını ve gayrimenkul
            seçeneklerini değerlendirirken bölgenin özelliklerini de göz önünde bulundurun.
          </p>
          <Link className={styles.textLink} href="/bolgeler">Bölge rehberinin tamamı <Arrow /></Link>
        </div>
        <div className={styles.regionList}>
          {regions.map((region) => (
            <a href={"/bolgeler/" + region.slug} key={region.slug}>
              <span className={styles.regionName}>
                <strong>{region.name}</strong>
                <small>{region.note}</small>
              </span>
              <Arrow />
            </a>
          ))}
        </div>
      </section>

      <section className={styles.closing} id="iletisim">
        <Brand />
        <p className={styles.eyebrowLight}>YESA REALTY · TRABZON</p>
        <h2>Gayrimenkulünüz için<br /><em>doğru adımı birlikte atalım.</em></h2>
        <p>
          Satmak, kiralamak, yeni bir konut projesini tanıtmak veya doğru yaşam alanını
          bulmak için YESA Realty ile iletişime geçin.
        </p>
        <div className={styles.closingActions}>
          <Link href="/mulkumu-satmak-istiyorum" className={styles.closingPrimary}>Mülkünüzü bize emanet edin <Arrow /></Link>
          <Link href="/ucretsiz-degerleme" className={styles.closingSecondary}>Ücretsiz ön değerlendirme</Link>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <Brand tone="dark" />
            <span>Gayrimenkulde özenli bir yaklaşım.</span>
          </div>
          <nav aria-label="Alt menü">
            <Link href="/portfoy">Portföy</Link>
            <Link href="/yeni-yasam-projeleri">Yeni Yaşam Projeleri</Link>
            <a href="#neden-biz">Neden YESA Realty?</a>
            <a href="#yesa-realty">Hakkımızda</a>
            <Link href="/bolgeler">Bölge Rehberi</Link>
            <Link href="/mahalle-rehberi">Mahalle Rehberi</Link>
            <Link href="/site-yasam-rehberi">Site & Yaşam Rehberi</Link>
            <Link href="/ekibimize-katilin">Ekibimize Katılın</Link>
            <Link href="/emlak-sozlugu">Türkiye Emlak Sözlüğü</Link>
          </nav>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 YESA Realty. Tüm hakları saklıdır.</span>
          <span>Trabzon, Türkiye</span>
        </div>
      </footer>
    </main>
  );
}
