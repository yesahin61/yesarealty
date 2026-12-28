"use client";

import Link from "next/link";

import { useMemo, useState } from "react";

type GuideEntry = {
  category: string;
  title: string;
  summary: string;
  points: string[];
  questions: string[];
};

const guides: GuideEntry[] = [
  {
    category: "Aidat ve giderler",
    title: "Aidat neleri kapsar?",
    summary: "Aidat tutarını değerlendirirken yalnızca aylık rakama değil, hangi hizmetlerin bu bedele dahil olduğuna ve giderlerin nasıl paylaştırıldığına bakın.",
    points: [
      "Temizlik, güvenlik, peyzaj, asansör ve ortak alan elektrik giderlerinin kapsama dahil olup olmadığını öğrenin.",
      "Isıtma, sıcak su, su veya jeneratör gibi ortak tüketimlerin aidata dahil olup olmadığını ayrı ayrı sorun.",
      "Son dönem işletme bütçesini, gerçekleşen giderleri ve varsa ek ödeme kararlarını inceleyin.",
      "Aidatın daireler arasında hangi ölçüte göre paylaştırıldığını yönetim planından ve ilgili belgelerden kontrol edin."
    ],
    questions: ["Güncel aidat ne kadar ve hangi hizmetleri kapsıyor?", "Yakın dönemde planlanan büyük bakım veya ek ödeme var mı?"]
  },
  {
    category: "Yönetim ve belgeler",
    title: "Site yönetimini tanıyın",
    summary: "Düzenli yönetim, ortak alanların bakımı ve giderlerin şeffaf takibi yaşam kalitesini doğrudan etkileyebilir.",
    points: [
      "Yönetim planını ve güncel işletme projesini talep edin.",
      "Son kat malikleri kurulu kararlarını ve toplantı tutanaklarını inceleyin.",
      "Devam eden bakım, onarım, uyuşmazlık veya tahsilat sorunları bulunup bulunmadığını sorun.",
      "Yönetici veya yönetim şirketinin iletişim ve acil durum süreçlerini öğrenin."
    ],
    questions: ["Yönetim planı ve son toplantı kararları görülebilir mi?", "Devam eden önemli bir bakım, dava veya borç konusu var mı?"]
  },
  {
    category: "Bina ve teknik özellikler",
    title: "Binayı yalnızca yaşına göre değerlendirmeyin",
    summary: "Yapım yılı tek başına binanın güvenliğini veya teknik durumunu göstermez. Belgeler, bakım geçmişi ve uzman incelemesi birlikte değerlendirilmelidir.",
    points: [
      "Yapı ruhsatı, yapı kullanma izin belgesi ve mevcut proje bilgilerini ilgili kayıtlar üzerinden kontrol edin.",
      "Taşıyıcı sistem, tadilat geçmişi, bodrum ve otoparkta gözle görülür nem veya hasar gibi konuları uzmanla inceleyin.",
      "Asansör, yangın algılama, jeneratör, hidrofor ve tesisatların bakım kayıtlarını sorun.",
      "Deprem performansı veya taşıyıcı sistem güvenliği konusunda yalnızca yetkili uzmanların teknik değerlendirmelerine güvenin."
    ],
    questions: ["Binaya ilişkin hangi teknik ve resmi belgeler mevcut?", "Son kapsamlı bakım veya teknik inceleme ne zaman yapıldı?"]
  },
  {
    category: "Ortak alanlar ve olanaklar",
    title: "Ortak alanların gerçek kullanımını inceleyin",
    summary: "Havuz, spor alanı, çocuk oyun alanı, otopark veya sosyal alanların varlığı kadar çalışma durumu, kullanım koşulları ve giderleri de önemlidir.",
    points: [
      "Tanıtımda belirtilen olanakların fiilen mevcut ve kullanıma açık olup olmadığını yerinde görün.",
      "Kullanım saatlerini, rezervasyon veya misafir kurallarını öğrenin.",
      "Otopark yerinin daireye tahsisli mi yoksa ortak kullanım mı olduğunu belgelerden doğrulayın.",
      "Ortak alanların bakım sıklığını ve yenileme giderlerinin nasıl karşılandığını sorun."
    ],
    questions: ["Hangi ortak alanlar aktif olarak kullanılıyor?", "Otopark ve sosyal alanların kullanım kuralları neler?"]
  },
  {
    category: "Güvenlik ve erişim",
    title: "Günlük güvenlik düzenini değerlendirin",
    summary: "Güvenlik hizmetinin kapsamı, bina girişleri ve acil durum hazırlığı konutun günlük kullanımında dikkate alınmalıdır.",
    points: [
      "Güvenlik personeli veya kamera sisteminin kapsamını ve çalışma saatlerini öğrenin.",
      "Ziyaretçi, teslimat ve araç giriş-çıkış prosedürlerini sorun.",
      "Yangın merdiveni, acil çıkış, yangın ekipmanı ve toplanma düzeninin durumunu inceleyin.",
      "Engelli erişimi, rampa, asansör ve bina girişlerinin kullanım uygunluğunu kontrol edin."
    ],
    questions: ["Güvenlik hizmeti günün hangi saatlerinde sunuluyor?", "Acil durum ve tahliye planı mevcut mu?"]
  },
  {
    category: "Satın alma ve kiralama",
    title: "Karar vermeden önce son kontrol",
    summary: "Mülkü farklı saatlerde görmek, belgeleri incelemek ve kullanım koşullarını yazılı olarak netleştirmek daha sağlıklı karar vermenize yardımcı olur.",
    points: [
      "Mülkü mümkünse farklı saatlerde ziyaret ederek gün ışığı, gürültü, trafik ve çevre koşullarını gözlemleyin.",
      "Tapu kaydı, bağımsız bölüm niteliği, kullanım durumu ve varsa takyidatları yetkili kanallardan kontrol edin.",
      "Satın alma veya kiralama öncesinde aidat, depozito, ortak alan kullanımı ve teslim koşullarını yazılı netleştirin.",
      "Gerekli gördüğünüz durumlarda avukat, teknik uzman veya ilgili resmi kurumlardan destek alın."
    ],
    questions: ["Mülkün ve bağımsız bölümün resmi bilgileri ilanla uyumlu mu?", "Aidat, teslim ve kullanım koşulları yazılı olarak net mi?"]
  }
];

const categories = ["Tüm başlıklar", ...guides.map((guide) => guide.category)];

export default function SiteLifeGuide() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tüm başlıklar");

  const filteredGuides = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("tr-TR");
    return guides.filter((guide) => {
      const matchesCategory = category === "Tüm başlıklar" || guide.category === category;
      const searchable = [guide.category, guide.title, guide.summary, ...guide.points, ...guide.questions]
        .join(" ")
        .toLocaleLowerCase("tr-TR");
      return matchesCategory && searchable.includes(normalized);
    });
  }, [query, category]);

  return (
    <main className="site-life-page">
      <header className="sl-header">
        <Link className="sl-brand" href="/" aria-label="YESA Realty ana sayfa">YESA <span>REALTY</span></Link>
        <nav aria-label="Site ve yaşam rehberi menüsü">
          <Link href="/bolgeler">Bölge Rehberi</Link>
          <Link href="/mahalle-rehberi">Mahalle Rehberi</Link>
          <Link href="/portfoy">Portföyümüz</Link>
          <Link href="/emlak-sozlugu">Emlak Sözlüğü</Link>
        </nav>
      </header>

      <section className="sl-hero">
        <div className="sl-shell">
          <p className="sl-eyebrow">YESA REALTY <span>·</span> KONUT VE YAŞAM REHBERİ</p>
          <h1>Bir binayı değil,<br /><em>yaşamın bütününü</em><br />değerlendirin.</h1>
          <p className="sl-hero-copy">
            Aidattan bina özelliklerine, ortak alanlardan yönetime kadar bir konutu
            ve yaşam çevresini incelerken bilmeniz gereken başlıkları keşfedin.
          </p>
          <div className="sl-hero-meta">
            <div><strong>06</strong><span>REHBER BAŞLIĞI</span></div>
            <div><strong>01</strong><span>DAHA BİLİNÇLİ KARAR</span></div>
            <div><strong>YESA</strong><span>TRABZON · GAYRİMENKUL</span></div>
          </div>
        </div>
      </section>

      <section className="sl-shell sl-content">
        <div className="sl-intro">
          <div>
            <p className="sl-eyebrow">İNCELEME REHBERİ</p>
            <h2>Doğru sorular,<br /><em>güçlü kararlar.</em></h2>
          </div>
          <p>
            Bir konutun değeri yalnızca metrekaresi ve görünümüyle sınırlı değildir.
            Yönetim düzeni, bakım geçmişi, ortak giderler ve günlük kullanım koşulları
            da karar sürecinin parçasıdır.
          </p>
        </div>

        <div className="sl-tools">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Aidat, otopark, asansör veya başka bir konu arayın…"
            aria-label="Rehber başlıklarında ara"
          />
          <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Konuya göre filtrele">
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        <div className="sl-results" aria-live="polite">
          <span><strong>{filteredGuides.length}</strong> rehber başlığı</span>
          <span>Aradığınız konuyu seçerek ayrıntıları açın</span>
        </div>

        {filteredGuides.length ? (
          <div className="sl-guide-grid">
            {filteredGuides.map((guide, index) => (
              <details className="sl-guide-card" key={guide.title}>
                <summary>
                  <span className="sl-card-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="sl-card-heading">
                    <small>{guide.category}</small>
                    <strong>{guide.title}</strong>
                    <span>{guide.summary}</span>
                  </span>
                  <i aria-hidden="true">＋</i>
                </summary>
                <div className="sl-guide-detail">
                  <h3>Nelere dikkat etmelisiniz?</h3>
                  <ul>{guide.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <h3>Sorabileceğiniz sorular</h3>
                  <ul className="sl-question-list">{guide.questions.map((question) => <li key={question}>{question}</li>)}</ul>
                </div>
              </details>
            ))}
          </div>
        ) : (
          <div className="sl-empty">
            <strong>Bu aramayla eşleşen başlık bulunamadı.</strong>
            Arama kelimesini değiştirebilir veya tüm başlıkları seçebilirsiniz.
          </div>
        )}

        <div className="sl-disclaimer">
          <strong>Önemli not:</strong> Bu sayfa genel bilgilendirme ve kontrol listesi niteliğindedir.
          Her binanın ve sitenin koşulları farklıdır. Resmi kayıtlar, yönetim planı, tapu ve teknik
          belgeler ilgili yetkili kaynaklardan doğrulanmalı; yapı güvenliği gibi teknik konularda
          yetkin uzmanlardan görüş alınmalıdır. Bu rehber hukuki veya mühendislik görüşü yerine geçmez.
        </div>

        <div className="sl-bottom-cta">
          <div>
            <p className="sl-eyebrow">YESA REALTY · TRABZON</p>
            <h2>Aradığınız yaşamı<br /><em>birlikte bulalım.</em></h2>
            <p>İhtiyaçlarınızı paylaşın; size uygun gayrimenkul seçeneklerini birlikte değerlendirelim.</p>
          </div>
          <Link href="/mulk-ariyorum">Mülk arama talebi oluştur <span>↗</span></Link>
        </div>
      </section>

      <footer className="sl-footer">
        <Link className="sl-brand" href="/">YESA <span>REALTY</span></Link>
        <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
        <Link href="/mahalle-rehberi">Mahalle Rehberine dön ↗</Link>
      </footer>
    </main>
  );
}
