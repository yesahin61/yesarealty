import Link from "next/link";
import { createSiteMetadata } from "@/lib/site-metadata";

export const metadata = createSiteMetadata({
  title: "Ekibimize Katılın | YESA Realty",
  description: "Trabzon'da gayrimenkul danışmanlığı alanında YESA Realty ile birlikte çalışmak isteyenler için ekip ve iş birliği başvuru sayfası.",
  canonicalPath: "/ekibimize-katilin",
});

const principles = [
  {
    number: "01",
    title: "Güven ve şeffaflık",
    text: "Müşterilerle açık iletişim kuran, verdiği sözü önemseyen ve süreci dürüstlükle yürüten bir yaklaşım.",
  },
  {
    number: "02",
    title: "Yerel piyasa merakı",
    text: "Trabzon'un ilçelerini, mahallelerini, konut dokusunu ve gayrimenkul dinamiklerini öğrenmeye istekli olmak.",
  },
  {
    number: "03",
    title: "Özenli çalışma",
    text: "Portföy bilgisinden mülk sunumuna, randevu takibinden müşteri iletişimine kadar ayrıntılara dikkat etmek.",
  },
  {
    number: "04",
    title: "Birlikte gelişim",
    text: "Bilgi paylaşımına açık olmak, yeni araçları öğrenmek ve ekip başarısını kişisel başarı kadar önemsemek.",
  },
];

const opportunities = [
  {
    title: "Gayrimenkul danışmanlığı",
    text: "Alıcı ve mülk sahipleriyle iletişim, ihtiyaç analizi, portföy takibi ve işlem sürecinin koordinasyonu.",
  },
  {
    title: "Portföy ve mülk sunumu",
    text: "Gayrimenkul bilgilerini düzenleme, yerinde inceleme, fotoğraf ve tanıtım hazırlıklarına destek.",
  },
  {
    title: "Dijital pazarlama ve içerik",
    text: "Gayrimenkul iletişimi, sosyal medya içerikleri, dijital sunumlar ve marka görünürlüğü çalışmaları.",
  },
];

export default function JoinOurTeamPage() {
  return (
    <main className="join-page">
      <header className="join-header">
        <Link className="join-brand" href="/" aria-label="YESA Realty ana sayfa">
          YESA <span>REALTY</span>
        </Link>
        <nav aria-label="Ekibimize katılın menüsü">
          <Link href="/portfoy">Portföyümüz</Link>
          <Link href="/bolgeler">Bölge Rehberi</Link>
          <Link href="/site-yasam-rehberi">Site & Yaşam Rehberi</Link>
          <Link href="/">Ana sayfa</Link>
        </nav>
      </header>

      <section className="join-hero">
        <div className="join-shell join-hero-inner">
          <p className="join-eyebrow">YESA REALTY <span>·</span> TRABZON</p>
          <h1>İyi işler,<br /><em>iyi bir ekiple başlar.</em></h1>
          <p className="join-hero-copy">
            Gayrimenkule özenle yaklaşan, öğrenmeye açık ve güvene dayalı ilişkiler
            kurmayı önemseyen kişilerle tanışmak istiyoruz.
          </p>
          <a className="join-hero-link" href="#basvuru">Birlikte çalışma fikrini konuşalım <span>↘</span></a>
          <div className="join-hero-signature">GAYRİMENKUL DANIŞMANLIĞI <i /> ÖZEN <i /> GÜVEN</div>
        </div>
        <div className="join-hero-orbit" aria-hidden="true" />
      </section>

      <section className="join-shell join-intro">
        <div>
          <p className="join-eyebrow join-eyebrow-dark">BİZİ TANIYIN</p>
          <h2>Birlikte değer<br /><em>üretelim.</em></h2>
        </div>
        <div className="join-intro-copy">
          <p>
            YESA Realty&apos;de gayrimenkul danışmanlığını yalnızca alım, satım ve kiralama
            işlemlerinden ibaret görmüyoruz. Doğru bilgiyi, özenli sunumu ve güvene
            dayalı iletişimi bir araya getiren bir çalışma kültürü oluşturmayı hedefliyoruz.
          </p>
          <p>
            Trabzon gayrimenkul piyasasını tanımak, insanlarla güçlü iletişim kurmak ve
            birlikte gelişmek isteyen kişilerle tanışmaya açığız.
          </p>
        </div>
      </section>

      <section className="join-values">
        <div className="join-shell">
          <div className="join-section-heading">
            <p className="join-eyebrow">ÇALIŞMA ANLAYIŞIMIZ</p>
            <h2>Birlikte çalışırken<br /><em>önemsediğimiz değerler.</em></h2>
          </div>
          <div className="join-principle-grid">
            {principles.map((item) => (
              <article className="join-principle" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="join-shell join-opportunities">
        <div className="join-section-heading join-opportunities-heading">
          <p className="join-eyebrow join-eyebrow-dark">OLASI İŞ BİRLİĞİ ALANLARI</p>
          <h2>Yeteneğiniz için<br /><em>bir yer açalım.</em></h2>
          <p>İlgi alanınıza ve deneyiminize göre değerlendirebileceğimiz çalışma başlıkları:</p>
        </div>
        <div className="join-opportunity-list">
          {opportunities.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <span className="join-opportunity-mark">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="join-process">
        <div className="join-shell join-process-inner">
          <div>
            <p className="join-eyebrow">TANIŞMA SÜRECİ</p>
            <h2>Önce tanışalım,<br /><em>sonra birlikte planlayalım.</em></h2>
          </div>
          <ol>
            <li><span>01</span><div><strong>Kendinizi tanıtın</strong><p>Deneyiminizi, ilgi alanlarınızı ve nasıl bir iş birliği düşündüğünüzü paylaşın.</p></div></li>
            <li><span>02</span><div><strong>Tanışma görüşmesi</strong><p>Beklentileri, çalışma biçimini ve karşılıklı uygunluğu birlikte değerlendirelim.</p></div></li>
            <li><span>03</span><div><strong>Uygun yol haritası</strong><p>Karşılıklı mutabakat sağlanırsa sonraki adımları ve çalışma koşullarını netleştirelim.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="join-shell join-application" id="basvuru">
        <div>
          <p className="join-eyebrow join-eyebrow-dark">İLK ADIM</p>
          <h2>Hikâyenizi<br /><em>dinlemek isteriz.</em></h2>
          <p>
            Kısaca kendinizden ve YESA Realty ile nasıl bir çalışma düşündüğünüzden
            bahsederek bizimle iletişime geçin.
          </p>
        </div>
        <div className="join-contact-note">
          <span>YESA REALTY · TRABZON</span>
          <p>Bu sayfa bir ön tanışma davetidir; belirli bir pozisyonun şu anda açık olduğu anlamına gelmez. Başvurular, ihtiyaçlar ve karşılıklı uygunluk doğrultusunda değerlendirilir.</p>
          <Link href="/#iletisim">İletişim bölümüne geçin <span>↗</span></Link>
        </div>
      </section>

      <footer className="join-footer">
        <Link className="join-brand join-brand-light" href="/">YESA <span>REALTY</span></Link>
        <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
        <Link href="/">Ana sayfaya dön ↗</Link>
      </footer>
    </main>
  );
}
