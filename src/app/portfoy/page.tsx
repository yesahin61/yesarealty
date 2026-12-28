"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Listing = {
  slug: string;
  title: string;
  category: "Konut" | "Müstakil" | "Arsa";
  operation: "Satılık" | "Kiralık";
  location: string;
  image: string;
  description: string;
};

const listings: Listing[] = [
  {
    slug: "ornek-konut",
    title: "Modern yaşam için seçkin bir adres",
    category: "Konut",
    operation: "Satılık",
    location: "Trabzon · Ortahisar",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=94",
    description: "Aydınlık yaşam alanları ve yalın mimari detaylarla hazırlanmış örnek konut sunumu.",
  },
  {
    slug: "ornek-villa",
    title: "Size ait, sakin ve özel bir yaşam",
    category: "Müstakil",
    operation: "Satılık",
    location: "Trabzon",
    image: "https://images.pexels.com/photos/13752348/pexels-photo-13752348.jpeg?auto=compress&cs=tinysrgb&w=2400&q=94",
    description: "Bağımsız yaşam fikrini öne çıkaran örnek müstakil konut sunumu.",
  },
  {
    slug: "ornek-arsa",
    title: "Geleceğe değer katacak bir alan",
    category: "Arsa",
    operation: "Satılık",
    location: "Trabzon",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2400&q=94",
    description: "Konum ve imar bilgilerinin doğrulanarak sunulacağı örnek arsa portföyü.",
  },
];

const categories = ["Tümü", "Konut", "Müstakil", "Arsa"] as const;
const operations = ["Tümü", "Satılık", "Kiralık"] as const;

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

export default function PortfolioPage() {
  const [category, setCategory] = useState<(typeof categories)[number]>("Tümü");
  const [operation, setOperation] = useState<(typeof operations)[number]>("Tümü");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const requestedOperation = params.get("operation");
    const requestedDistrict = params.get("district");
    const requestedCategory = params.get("category");

    const operationMatch = operations.find((item) => item === requestedOperation);
    const categoryMatch = categories.find((item) => item === requestedCategory);

    if (operationMatch) setOperation(operationMatch);
    if (categoryMatch) setCategory(categoryMatch);
    if (requestedDistrict && requestedDistrict !== "Tümü") {
      setSearch(requestedDistrict);
    }
  }, []);

  const filteredListings = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("tr-TR");
    return listings.filter((listing) => {
      const matchesCategory = category === "Tümü" || listing.category === category;
      const matchesOperation = operation === "Tümü" || listing.operation === operation;
      const searchableText = [listing.title, listing.location, listing.category].join(" ").toLocaleLowerCase("tr-TR");
      const matchesSearch = !query || searchableText.includes(query);
      return matchesCategory && matchesOperation && matchesSearch;
    });
  }, [category, operation, search]);

  function clearFilters() {
    setCategory("Tümü");
    setOperation("Tümü");
    setSearch("");
  }

  return (
    <main className="portfolio-catalogue">
      <header className="portfolio-catalogue-header">
        <Link href="/" className="portfolio-catalogue-brand" aria-label="YESA Realty ana sayfa">
          <img src="/yesa-logo-petrol.png" alt="" />
          <span>YESA <small>REALTY</small></span>
        </Link>
        <nav aria-label="Ana menü">
          <Link href="/">Ana Sayfa</Link>
          <Link href="/yeni-yasam-projeleri">Yeni Yaşam Projeleri</Link>
          <Link href="/bolgeler">Bölgeler</Link>
          <Link href="/emlak-sozlugu">Emlak Sözlüğü</Link>
        </nav>
        <Link href="/mulkumu-satmak-istiyorum" className="portfolio-catalogue-contact">
          Mülkünüzü Bize Emanet Edin <Arrow />
        </Link>
      </header>

      <section className="portfolio-catalogue-hero">
        <div className="portfolio-catalogue-hero-image" aria-hidden="true" />
        <div className="portfolio-catalogue-hero-shade" aria-hidden="true" />
        <div className="portfolio-catalogue-hero-inner">
          <p className="portfolio-catalogue-eyebrow">YESA REALTY · TRABZON</p>
          <h1>Gayrimenkulde<br /><em>doğru yaşam alanı.</em></h1>
          <p>
            Konut, müstakil yaşam ve arsa seçeneklerini inceleyin.
            Her gayrimenkulü özellikleri ve konumuyla tanımak için doğru yerdesiniz.
          </p>
          <div className="portfolio-catalogue-hero-actions">
            <a href="#portfoy-listesi" className="portfolio-catalogue-primary">Portföyü İnceleyin <Arrow /></a>
            <Link href="/mulk-ariyorum" className="portfolio-catalogue-secondary">Mülk Arama Talebi Oluşturun</Link>
          </div>
        </div>
        <div className="portfolio-catalogue-hero-caption">
          <span>YESA REALTY</span><i /> GAYRİMENKUL PORTFÖYÜ
        </div>
      </section>

      <section className="portfolio-catalogue-intro">
        <div className="portfolio-catalogue-intro-mark">
          <span>01</span><i />
          <p>TRABZON<br />GAYRİMENKUL</p>
        </div>
        <div className="portfolio-catalogue-intro-copy">
          <p className="portfolio-catalogue-eyebrow">PORTFÖYÜMÜZ</p>
          <h2>Yaşam ve yatırım için<br /><em>farklı seçenekler.</em></h2>
        </div>
        <p className="portfolio-catalogue-intro-text">
          İhtiyacınıza uygun gayrimenkulü daha kolay bulabilmeniz için portföyleri
          türlerine ve işlem durumlarına göre inceleyebilirsiniz.
        </p>
      </section>

      <section className="portfolio-catalogue-content" id="portfoy-listesi" aria-label="Gayrimenkul portföyü">
        <div className="portfolio-catalogue-toolbar">
          <div>
            <p className="portfolio-catalogue-eyebrow">GAYRİMENKUL ARAMA</p>
            <h2>Aradığınız mülkü <em>bulun.</em></h2>
          </div>
          <label className="portfolio-catalogue-search">
            <span aria-hidden="true">⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="İlçe, konum veya başlık ara"
              aria-label="Portföy ara"
            />
          </label>
        </div>

        <div className="portfolio-catalogue-filters">
          <div className="portfolio-catalogue-filter-row">
            <span className="portfolio-catalogue-filter-label">İŞLEM TÜRÜ</span>
            <div className="portfolio-filter-group" aria-label="İlan türü">
              {operations.map((item) => (
                <button key={item} type="button" className={operation === item ? "is-active" : ""} aria-pressed={operation === item} onClick={() => setOperation(item)}>
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="portfolio-catalogue-filter-row">
            <span className="portfolio-catalogue-filter-label">GAYRİMENKUL TÜRÜ</span>
            <div className="portfolio-filter-group portfolio-category-filters" aria-label="Gayrimenkul türü">
              {categories.map((item) => (
                <button key={item} type="button" className={category === item ? "is-active" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>
                  {item === "Müstakil" ? "Villa & Müstakil" : item === "Arsa" ? "Arsa & Arazi" : item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="portfolio-catalogue-resultline">
          <span>{filteredListings.length.toString().padStart(2, "0")} ÖRNEK SUNUM</span>
          <span>TRABZON · YESA REALTY</span>
        </div>

        {filteredListings.length > 0 ? (
          <div className="portfolio-catalogue-grid">
            {filteredListings.map((listing, index) => (
              <article className={index === 0 ? "portfolio-catalogue-card is-featured" : "portfolio-catalogue-card"} key={listing.slug}>
                <Link href={"/portfoy/" + listing.slug} className="portfolio-catalogue-image" aria-label={listing.title + " detay tasarım örneğini incele"}>
                  <img src={listing.image} alt={listing.title} loading="lazy" decoding="async" />
                  <span className="portfolio-catalogue-demo">TASARIM ÖRNEĞİ</span>
                  <span className="portfolio-catalogue-image-arrow"><Arrow /></span>
                  <span className="portfolio-catalogue-image-title">{listing.title}</span>
                </Link>
                <div className="portfolio-catalogue-card-body">
                  <div className="portfolio-catalogue-card-meta">
                    <span>{listing.operation} <i /> {listing.category}</span>
                    <span>{listing.location}</span>
                  </div>
                  <h3>{listing.title}</h3>
                  <p>{listing.description}</p>
                  <div className="portfolio-catalogue-card-bottom">
                    <span>Örnek sunum · Gerçek ilan değildir</span>
                    <Link href={"/portfoy/" + listing.slug}>Detayları incele <Arrow /></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="portfolio-catalogue-empty">
            <strong>Aramanızla eşleşen portföy bulunamadı.</strong>
            <p>Arama kelimesini veya filtreleri değiştirerek yeniden deneyebilirsiniz.</p>
            <button type="button" onClick={clearFilters}>Filtreleri temizle <Arrow /></button>
          </div>
        )}

        <div className="portfolio-catalogue-disclaimer">
          <span className="portfolio-catalogue-disclaimer-mark">i</span>
          <p>
            Bu sayfadaki üç kayıt, katalog tasarımını ve filtreleme deneyimini göstermek için
            hazırlanmış örnek sunumlardır. Gerçek satılık veya kiralık ilan değildir.
            Doğrulanmış YESA Realty portföyleri yayına hazır olduğunda burada listelenecektir.
          </p>
        </div>
      </section>

      <section className="portfolio-catalogue-cta">
        <div>
          <p className="portfolio-catalogue-eyebrow">ARADIĞINIZI BULAMADINIZ MI?</p>
          <h2>Size özel bir <em>portföy arayalım.</em></h2>
          <p>İhtiyaçlarınızı paylaşın; aradığınız mülkü ve beklentilerinizi birlikte değerlendirelim.</p>
          <Link href="/mulk-ariyorum">Mülk arama talebi oluşturun <Arrow /></Link>
        </div>
        <div className="portfolio-catalogue-cta-owner">
          <span>GAYRİMENKUL SAHİPLERİNE</span>
          <strong>Mülkünüzü YESA Realty portföyüne eklemek için bizimle görüşün.</strong>
          <Link href="/mulkumu-satmak-istiyorum">Mülkünüzü bize emanet edin <Arrow /></Link>
        </div>
      </section>

      <footer className="portfolio-catalogue-footer">
        <Link href="/" className="portfolio-catalogue-brand">
          <img src="/yesa-logo-ivory.png" alt="" />
          <span>YESA <small>REALTY</small></span>
        </Link>
        <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
        <Link href="/ucretsiz-degerleme">İletişim <Arrow /></Link>
      </footer>
    </main>
  );
}
