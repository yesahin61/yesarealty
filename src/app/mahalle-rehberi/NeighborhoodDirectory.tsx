"use client";

import { useMemo, useState } from "react";
import type { District } from "../bolgeler/districts";

type NeighborhoodDirectoryProps = {
  districts: District[];
};

export default function NeighborhoodDirectory({ districts }: NeighborhoodDirectoryProps) {
  const [query, setQuery] = useState("");
  const [districtFilter, setDistrictFilter] = useState("all");

  const filteredDistricts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("tr-TR");
    return districts
      .filter((district) => districtFilter === "all" || district.slug === districtFilter)
      .map((district) => ({
        ...district,
        neighborhoods: district.neighborhoods.filter((name) =>
          name.toLocaleLowerCase("tr-TR").includes(normalizedQuery),
        ),
      }))
      .filter((district) => district.neighborhoods.length > 0);
  }, [districts, districtFilter, query]);

  const resultCount = filteredDistricts.reduce(
    (total, district) => total + district.neighborhoods.length,
    0,
  );

  return (
    <main className="neighborhood-directory">
      <header className="nd-header">
        <a className="nd-brand" href="/" aria-label="YESA Realty ana sayfa">
          YESA <span>REALTY</span>
        </a>
        <nav aria-label="Mahalle rehberi menüsü">
          <a href="/bolgeler">Bölge Rehberi</a>
          <a href="/portfoy">Portföyümüz</a>
          <a href="/site-yasam-rehberi">Site & Yaşam Rehberi</a>
          <a href="/emlak-sozlugu">Emlak Sözlüğü</a>
          <a href="/mulkumu-satmak-istiyorum">Mülkünüzü Bize Emanet Edin</a>
        </nav>
      </header>

      <section className="nd-hero">
        <div className="nd-shell nd-hero-inner">
          <p className="nd-eyebrow">YESA REALTY <span>·</span> TRABZON YAŞAM REHBERİ</p>
          <h1>Mahalleleri tanıyın,<br /><em>yaşamı keşfedin.</em></h1>
          <p className="nd-hero-copy">
            Trabzon’un altı çalışma ilçesindeki mahalleleri tek yerde inceleyin.
            Aradığınız çevreyi bulun; gayrimenkul kararınızı yalnızca mülke değil,
            konumuna ve günlük yaşamınıza göre de değerlendirin.
          </p>
          <div className="nd-hero-meta" aria-label="Rehber kapsamı">
            <div><strong>06</strong><span>ÇALIŞMA İLÇESİ</span></div>
            <div><strong>55</strong><span>MAHALLE KAYDI</span></div>
            <div><strong>01</strong><span>TRABZON ODAKLI REHBER</span></div>
          </div>
        </div>
      </section>

      <section className="nd-content nd-shell">
        <div className="nd-section-heading">
          <div>
            <p className="nd-eyebrow">ARAMA VE KEŞİF</p>
            <h2>Size yakın <em>yaşam çevresi.</em></h2>
          </div>
          <p>
            Mahalle adını arayın veya ilçe seçerek listeyi daraltın. Bir mahallede
            ilgilendiğiniz mülk varsa talebinizi YESA Realty’ye iletebilirsiniz.
          </p>
        </div>

        <div className="nd-filters">
          <input
            className="nd-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Mahalle adıyla arayın…"
            aria-label="Mahalle adıyla ara"
          />
          <select
            className="nd-select"
            value={districtFilter}
            onChange={(event) => setDistrictFilter(event.target.value)}
            aria-label="İlçeye göre filtrele"
          >
            <option value="all">Tüm ilçeler</option>
            {districts.map((district) => (
              <option value={district.slug} key={district.slug}>{district.name}</option>
            ))}
          </select>
        </div>

        <div className="nd-results-line" aria-live="polite">
          <span><strong>{resultCount}</strong> mahalle bulundu</span>
          <span>{filteredDistricts.length} ilçede listeleniyor</span>
        </div>

        {filteredDistricts.length > 0 ? filteredDistricts.map((district) => (
          <section className="nd-district-block" key={district.slug}>
            <div className="nd-district-heading">
              <h3>{district.name}</h3>
              <span>{String(district.neighborhoods.length).padStart(2, "0")} MAHALLE</span>
            </div>
            <div className="nd-neighborhood-grid">
              {district.neighborhoods.map((neighborhood, index) => (
                <a
                  className="nd-neighborhood-card"
                  href={`/mulk-ariyorum?district=${encodeURIComponent(district.name)}&neighborhood=${encodeURIComponent(neighborhood)}`}
                  key={neighborhood}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{neighborhood}</strong>
                  <i aria-hidden="true">↗</i>
                </a>
              ))}
            </div>
          </section>
        )) : (
          <div className="nd-empty">
            <strong>Aramanızla eşleşen mahalle bulunamadı.</strong>
            Arama kelimesini değiştirebilir veya tüm ilçeleri seçebilirsiniz.
          </div>
        )}

        <div className="nd-note">
          <strong>Bilgilendirme:</strong> Bu rehber mahalle adlarını ve çalışma bölgelerimizi
          bir araya getirir. Okul, sağlık kuruluşu, toplu taşıma, ulaşım süresi ve benzeri
          çevre bilgileri mülkün tam adresine göre ayrıca doğrulanmalıdır; doğrulanmamış
          mesafe veya olanak bilgisi sunulmaz.
        </div>
      </section>

      <footer className="nd-footer">
        <a className="nd-brand" href="/">YESA <span>REALTY</span></a>
        <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
        <a href="/bolgeler">Bölge Rehberine dön ↗</a>
      </footer>
    </main>
  );
}
