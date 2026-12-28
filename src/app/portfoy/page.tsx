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
  specs: string[];
};

const listings: Listing[] = [
  {
    slug: "ornek-konut",
    title: "Modern yaşam için seçkin bir adres",
    category: "Konut",
    operation: "Satılık",
    location: "Trabzon · Ortahisar",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    description: "Aydınlık yaşam alanları ve yalın mimari detaylarla hazırlanmış örnek konut sunumu.",
    specs: ["Konut", "Detaylar örnek"],
  },
  {
    slug: "ornek-villa",
    title: "Size ait, sakin ve özel bir yaşam",
    category: "Müstakil",
    operation: "Satılık",
    location: "Trabzon",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    description: "Bağımsız yaşam fikrini öne çıkaran örnek müstakil konut sunumu.",
    specs: ["Müstakil", "Detaylar örnek"],
  },
  {
    slug: "ornek-arsa",
    title: "Geleceğe değer katacak bir alan",
    category: "Arsa",
    operation: "Satılık",
    location: "Trabzon",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
    description: "Konum ve imar bilgilerinin doğrulanarak sunulacağı örnek arsa portföyü.",
    specs: ["Arsa", "Detaylar örnek"],
  },
];

const categories = ["Tümü", "Konut", "Müstakil", "Arsa"] as const;
const operations = ["Tümü", "Satılık", "Kiralık"] as const;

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
      const matchesSearch = !query || `${listing.title} ${listing.location} ${listing.category}`.toLocaleLowerCase("tr-TR").includes(query);
      return matchesCategory && matchesOperation && matchesSearch;
    });
  }, [category, operation, search]);

  return (
    <main className="portfolio-catalogue">
      <header className="portfolio-catalogue-header">
        <Link href="/" className="portfolio-catalogue-brand" aria-label="YESA Realty ana sayfa">
          <span>YESA</span><small>REALTY</small>
        </Link>
        <nav aria-label="Ana menü">
          <Link href="/">Ana Sayfa</Link>
          <Link href="/bolgeler">Bölgeler</Link>
          <Link href="/hesaplama-merkezi">Hesaplama Merkezi</Link>
        </nav>
        <Link href="/ucretsiz-degerleme" className="portfolio-catalogue-contact">İletişime geçin ↗</Link>
      </header>

      <section className="portfolio-catalogue-hero">
        <p className="portfolio-catalogue-eyebrow">YESA REALTY · TRABZON</p>
        <h1>Özenle seçilmiş<br /><em>gayrimenkuller.</em></h1>
        <p>Yeni bir yaşam alanı veya doğru yatırım için portföy seçkimizi keşfedin.</p>
        <span className="portfolio-catalogue-index">PORTFÖYLER / 2026</span>
      </section>

      <section className="portfolio-catalogue-content" aria-label="Portföy listesi">
        <div className="portfolio-catalogue-toolbar">
          <div>
            <p className="portfolio-catalogue-eyebrow">PORTFÖY SEÇKİSİ</p>
            <h2>Size uygun mülkü <em>bulun.</em></h2>
          </div>
          <label className="portfolio-catalogue-search">
            <span aria-hidden="true">⌕</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Başlık veya konum ara" aria-label="Portföy ara" />
          </label>
        </div>

        <div className="portfolio-catalogue-filters">
          <div className="portfolio-filter-group" aria-label="İlan türü">
            {operations.map((item) => (
              <button key={item} type="button" className={operation === item ? "is-active" : ""} onClick={() => setOperation(item)}>{item}</button>
            ))}
          </div>
          <div className="portfolio-filter-group portfolio-category-filters" aria-label="Gayrimenkul türü">
            {categories.map((item) => (
              <button key={item} type="button" className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        </div>

        <div className="portfolio-catalogue-resultline">
          <span>{filteredListings.length.toString().padStart(2, "0")} PORTFÖY</span>
          <span>SEÇKİ · TRABZON</span>
        </div>

        {filteredListings.length > 0 ? (
          <div className="portfolio-catalogue-grid">
            {filteredListings.map((listing, index) => (
              <article className={index === 0 ? "portfolio-catalogue-card is-featured" : "portfolio-catalogue-card"} key={listing.slug}>
                <Link href={`/portfoy/${listing.slug}`} className="portfolio-catalogue-image" aria-label={listing.title}>
                  <img src={listing.image} alt={listing.title} />
                  <span className="portfolio-catalogue-demo">TASARIM ÖRNEĞİ</span>
                  <span className="portfolio-catalogue-image-arrow">↗</span>
                </Link>
                <div className="portfolio-catalogue-card-body">
                  <div className="portfolio-catalogue-card-meta"><span>{listing.operation} · {listing.category}</span><span>{listing.location}</span></div>
                  <h3>{listing.title}</h3>
                  <p>{listing.description}</p>
                  <div className="portfolio-catalogue-card-bottom">
                    <span>Örnek sunum · Gerçek ilan değildir</span>
                    <Link href={`/portfoy/${listing.slug}`}>İncele <span aria-hidden="true">↗</span></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="portfolio-catalogue-empty">
            <strong>Aramanızla eşleşen portföy bulunamadı.</strong>
            <p>Filtreleri değiştirerek yeniden deneyebilirsiniz.</p>
            <button type="button" onClick={() => { setCategory("Tümü"); setOperation("Tümü"); setSearch(""); }}>Filtreleri temizle</button>
          </div>
        )}

        <p className="portfolio-catalogue-disclaimer">Bu sayfadaki kayıtlar yalnızca tasarım ve filtreleme deneyimini göstermek için hazırlanmış örneklerdir. Gerçek portföyler doğrulanmış bilgilerle yayına alınacaktır.</p>
      </section>

      <section className="portfolio-catalogue-cta">
        <p className="portfolio-catalogue-eyebrow">ARADIĞINIZI BULAMADINIZ MI?</p>
        <h2>Size özel bir <em>portföy arayalım.</em></h2>
        <p>İhtiyaçlarınızı paylaşın; aradığınız mülkü birlikte değerlendirelim.</p>
        <Link href="/mulk-ariyorum">Mülk arama talebi oluşturun ↗</Link>
      </section>

      <footer className="portfolio-catalogue-footer">
        <Link href="/" className="portfolio-catalogue-brand"><span>YESA</span><small>REALTY</small></Link>
        <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
        <Link href="/ucretsiz-degerleme">İletişim ↗</Link>
      </footer>
    </main>
  );
}
