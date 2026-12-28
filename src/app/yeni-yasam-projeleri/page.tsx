import Image from "next/image";
import { createSiteMetadata } from "@/lib/site-metadata";
import Link from "next/link";

export const metadata = createSiteMetadata({
  title: "Yeni Yaşam Projeleri | YESA Realty",
  description: "Trabzon'daki yeni konut projelerini konum, mimari, daire planları ve yaşam olanaklarıyla değerlendirin. Proje geliştiricileri için YESA Realty iş birliği.",
  canonicalPath: "/yeni-yasam-projeleri",
});

const projectDetails = [
  {
    number: "01",
    title: "Konum ve çevre",
    description:
      "Projenin bulunduğu bölgeyi, ulaşım bağlantılarını ve günlük yaşamda önem taşıyan çevre olanaklarını tanıyın.",
  },
  {
    number: "02",
    title: "Mimari ve daire planları",
    description:
      "Daire tiplerini, alan bilgilerini, plan yerleşimlerini ve projeye ait mimari özellikleri inceleyin.",
  },
  {
    number: "03",
    title: "Yapı ve yaşam olanakları",
    description:
      "Yapı özelliklerini, ortak alanları ve proje kapsamında sunulan sosyal olanakları değerlendirin.",
  },
  {
    number: "04",
    title: "Satış ve teslim bilgileri",
    description:
      "Geliştirici tarafından paylaşılan fiyat, ödeme koşulları ve teslim takvimini mevcut bilgiler kapsamında görün.",
  },
];

const collaborationSteps = [
  {
    number: "01",
    title: "Projenizi tanıyalım",
    text: "Konum, proje kapsamı, hedef kitle ve satış planı hakkında ilk değerlendirmeyi yapalım.",
  },
  {
    number: "02",
    title: "Tanıtım içeriğini hazırlayalım",
    text: "Paylaşılan proje bilgilerini, görselleri ve daire seçeneklerini anlaşılır bir sunumda bir araya getirelim.",
  },
  {
    number: "03",
    title: "Alıcılarla buluşturalım",
    text: "Projeyi uygun alıcı adaylarına ulaştırmak ve iletişim sürecini planlamak için birlikte çalışalım.",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="yl-brand" aria-label="YESA Realty ana sayfa">
      <Image src={light ? "/yesa-logo-ivory.png" : "/yesa-logo-petrol.png"} alt="" width={64} height={64} />
      <span>YESA <small>REALTY</small></span>
    </Link>
  );
}

export default function NewLivingProjectsPage() {
  return (
    <main className="yl-page">
      <header className="yl-header">
        <Brand />
        <nav aria-label="Ana menü">
          <Link href="/">Ana Sayfa</Link>
          <Link href="/portfoy">Portföyümüz</Link>
          <Link href="/bolgeler">Bölge Rehberi</Link>
          <Link href="/emlak-sozlugu">Emlak Sözlüğü</Link>
        </nav>
        <Link className="yl-header-cta" href="/#iletisim">
          Proje iş birliği <Arrow />
        </Link>
      </header>

      <section className="yl-hero">
        <div className="yl-hero-image" aria-hidden="true" />
        <div className="yl-hero-shade" aria-hidden="true" />
        <div className="yl-hero-content">
          <p className="yl-eyebrow">YESA REALTY <i /> TRABZON</p>
          <h1>Yeni yaşam<br /><em>projelerini</em><br />yakından tanıyın.</h1>
          <p className="yl-hero-lead">
            Yeni konut projelerini yalnızca bir yapı olarak değil; konumu,
            mimarisi ve sunduğu yaşam olanaklarıyla birlikte değerlendirin.
          </p>
          <div className="yl-hero-actions">
            <a href="#proje-portfoyu" className="yl-primary-link">Projeleri inceleyin <Arrow /></a>
            <a href="#isbirligi" className="yl-quiet-link">Proje geliştiricileri için</a>
          </div>
        </div>
        <div className="yl-hero-caption">
          <span>YENİ YAŞAM PROJELERİ</span><i /> YESA REALTY
        </div>
      </section>

      <section className="yl-intro">
        <div className="yl-intro-index">
          <span>01</span>
          <i />
          <small>PROJE<br />YAKLAŞIMI</small>
        </div>
        <div className="yl-intro-heading">
          <p className="yl-eyebrow">BİR PROJEYİ DAHA YAKINDAN TANIYIN</p>
          <h2>Yalnızca bir daire değil,<br /><em>yaşamın bütününü.</em></h2>
        </div>
        <p className="yl-intro-copy">
          Yeni bir konut projesini değerlendirirken kararınızı etkileyen ayrıntıları
          bir arada görmek önemlidir. YESA Realty, proje bilgilerini açık ve anlaşılır
          bir sunumla incelemenize yardımcı olmayı amaçlar.
        </p>
      </section>

      <section className="yl-detail-section">
        <div className="yl-section-heading">
          <div>
            <p className="yl-eyebrow">PROJE SUNUMUNDA</p>
            <h2>Önemli ayrıntılar,<br /><em>tek bir yerde.</em></h2>
          </div>
          <p>
            Her projede, geliştiriciden alınan ve doğrulanabilen bilgiler kapsamındaki
            ayrıntıları sunmayı hedefliyoruz.
          </p>
        </div>
        <div className="yl-detail-grid">
          {projectDetails.map((item) => (
            <article className="yl-detail-card" key={item.number}>
              <span>{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <i aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="yl-projects" id="proje-portfoyu">
        <div className="yl-projects-heading">
          <div>
            <p className="yl-eyebrow">YESA REALTY · PROJE PORTFÖYÜ</p>
            <h2>Yeni yaşam alanlarını<br /><em>burada keşfedin.</em></h2>
          </div>
          <span className="yl-projects-index">TRABZON / PROJE PORTFÖYÜ</span>
        </div>

        <div className="yl-empty-projects">
          <div className="yl-empty-image" role="img" aria-label="Çağdaş mimarili bir konut projesi görseli" />
          <div className="yl-empty-copy">
            <span className="yl-status"><i /> PROJE PORTFÖYÜ GÜNCELLENİYOR</span>
            <h3>Yayında doğrulanmış<br /><em>proje bulunmuyor.</em></h3>
            <p>
              Şu anda YESA Realty tarafından yayınlanmış doğrulanmış bir yeni yaşam
              projesi bulunmuyor. Proje iş birlikleri tamamlandıkça konum, daire
              seçenekleri ve proje bilgileri burada yer alacak.
            </p>
            <Link href="/mulk-ariyorum" className="yl-text-link">
              Aradığınız yeni konutu bize anlatın <Arrow />
            </Link>
          </div>
        </div>

        <p className="yl-projects-note">
          Proje görselleri, gerçek bir proje yayına alınana kadar yalnızca sayfa tasarımını
          anlatmak amacıyla kullanılır; belirli bir inşaat projesini temsil etmez.
        </p>
      </section>

      <section className="yl-collaboration" id="isbirligi">
        <div className="yl-collaboration-visual">
          <Image
            src="https://images.pexels.com/photos/7045703/pexels-photo-7045703.jpeg?auto=compress&cs=tinysrgb&w=2200&q=94"
            alt="Modern mimari detayları ve doğal malzemelerle tasarlanmış yaşam alanı"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            loading="lazy"
          />
          <span>İNŞAAT FİRMALARI VE PROJE GELİŞTİRİCİLERİNE</span>
        </div>
        <div className="yl-collaboration-copy">
          <p className="yl-eyebrow">PROJE GELİŞTİRİCİLERİ İÇİN</p>
          <h2>Projenizi doğru<br /><em>alıcılarla buluşturalım.</em></h2>
          <p>
            Yeni konut projenizin tanıtımını, hedef kitlesini ve alıcılarla iletişim
            sürecini birlikte planlayalım. Projenizin özelliklerini ve beklentilerinizi
            tanıyarak size uygun bir çalışma modeli oluşturalım.
          </p>
          <div className="yl-collaboration-steps">
            {collaborationSteps.map((step) => (
              <div className="yl-collaboration-step" key={step.number}>
                <span>{step.number}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/#iletisim" className="yl-collaboration-cta">
            İş birliğini görüşelim <Arrow />
          </Link>
        </div>
      </section>

      <section className="yl-buyer-callout">
        <div>
          <p className="yl-eyebrow">YENİ BİR EV Mİ ARIYORSUNUZ?</p>
          <h2>Beklentilerinizi<br /><em>birlikte netleştirelim.</em></h2>
          <p>
            Konum, daire tipi ve yaşam beklentilerinizi paylaşın. Size uygun
            gayrimenkul seçeneklerini değerlendirmek için ilk adımı atalım.
          </p>
        </div>
        <Link href="/mulk-ariyorum">Mülk arama talebi oluşturun <Arrow /></Link>
      </section>

      <footer className="yl-footer">
        <Brand light />
        <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
        <Link href="/">Ana sayfa <Arrow /></Link>
      </footer>
    </main>
  );
}
