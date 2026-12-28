"use client";

import Link from "next/link";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import type { NearbyPlace } from "./MapCanvas";

const MapCanvas = dynamic(() => import("./MapCanvas"), {
  ssr: false,
  loading: () => <div className="yesa-map-loading">Harita yükleniyor…</div>,
});

const DEFAULT_CENTER: [number, number] = [41.0055, 39.7301];
const CATEGORIES = ["Tümü", "Sağlık", "Eğitim", "Alışveriş", "Ulaşım", "Sosyal yaşam"];

type OSMElement = {
  type: string;
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

type OSMResponse = {
  elements?: OSMElement[];
  osm3s?: { timestamp_osm_base?: string };
};

function categoryFor(tags: Record<string, string>) {
  const amenity = tags.amenity ?? "";
  const shop = tags.shop ?? "";
  const highway = tags.highway ?? "";
  const publicTransport = tags.public_transport ?? "";
  const railway = tags.railway ?? "";

  if (["hospital", "clinic", "doctors", "dentist", "pharmacy"].includes(amenity)) return "Sağlık";
  if (["school", "kindergarten", "college", "university"].includes(amenity)) return "Eğitim";
  if (["supermarket", "convenience", "mall"].includes(shop) || amenity === "marketplace") return "Alışveriş";
  if (highway === "bus_stop" || ["platform", "station"].includes(publicTransport) || ["station", "tram_stop"].includes(railway) || amenity === "bus_station") return "Ulaşım";
  if (["restaurant", "cafe"].includes(amenity)) return "Sosyal yaşam";
  return null;
}

function haversineMeters(a: [number, number], b: [number, number]) {
  const radians = (value: number) => (value * Math.PI) / 180;
  const earthRadius = 6371000;
  const dLat = radians(b[0] - a[0]);
  const dLon = radians(b[1] - a[1]);
  const lat1 = radians(a[0]);
  const lat2 = radians(b[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(h));
}

function distanceText(distanceM: number) {
  return distanceM < 1000 ? `${Math.round(distanceM)} m` : `${(distanceM / 1000).toFixed(1)} km`;
}

export default function MapExperience() {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>(DEFAULT_CENTER);
  const [radius, setRadius] = useState("1500");
  const [places, setPlaces] = useState<NearbyPlace[]>([]);
  const [category, setCategory] = useState("Tümü");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [dataTimestamp, setDataTimestamp] = useState("");

  const visiblePlaces = useMemo(
    () => places.filter((place) => category === "Tümü" || place.category === category),
    [places, category],
  );

  function selectLocation(lat: number, lon: number) {
    setLatitude(lat.toFixed(6));
    setLongitude(lon.toFixed(6));
    setSelected([lat, lon]);
    setMapCenter([lat, lon]);
    setPlaces([]);
    setDataTimestamp("");
    setMessage("Konum seçildi. Yakın çevre noktalarını görmek için analizi başlatın.");
  }

  function applyCoordinates() {
    const lat = Number(latitude);
    const lon = Number(longitude);
    if (!latitude.trim() || !longitude.trim() || !Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      setMessage("Geçerli bir enlem ve boylam girin.");
      return;
    }
    selectLocation(lat, lon);
  }

  async function loadNearby() {
    if (!selected) {
      setMessage("Önce haritaya tıklayarak veya koordinat girerek mülk konumunu seçin.");
      return;
    }

    setLoading(true);
    setMessage("Yakın çevredeki harita kayıtları sorgulanıyor…");
    setPlaces([]);
    const [lat, lon] = selected;
    const radiusMeters = Number(radius);
    const query = `[out:json][timeout:25];(
      nwr(around:${radiusMeters},${lat},${lon})["amenity"~"hospital|clinic|doctors|dentist|pharmacy|school|kindergarten|college|university|marketplace|bus_station|restaurant|cafe"];
      nwr(around:${radiusMeters},${lat},${lon})["shop"~"supermarket|convenience|mall"];
      nwr(around:${radiusMeters},${lat},${lon})["highway"="bus_stop"];
      nwr(around:${radiusMeters},${lat},${lon})["public_transport"~"platform|station"];
      nwr(around:${radiusMeters},${lat},${lon})["railway"~"station|tram_stop"];
    );out center;`;

    try {
      const response = await fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: `data=${encodeURIComponent(query)}`,
        signal: AbortSignal.timeout(30000),
      });
      if (!response.ok) {
        if (response.status === 429 || response.status === 504) {
          throw new Error("Harita servisi şu anda yoğun. Lütfen biraz bekleyip yeniden deneyin.");
        }
        throw new Error(`Harita servisi yanıt vermedi (HTTP ${response.status}).`);
      }
      const data = (await response.json()) as OSMResponse;
      const found: NearbyPlace[] = (data.elements ?? []).flatMap((element) => {
        const tags = element.tags ?? {};
        const placeCategory = categoryFor(tags);
        const pointLat = element.lat ?? element.center?.lat;
        const pointLon = element.lon ?? element.center?.lon;
        if (!placeCategory || typeof pointLat !== "number" || typeof pointLon !== "number") return [];
        const distanceM = haversineMeters(selected, [pointLat, pointLon]);
        return [{
          id: `${element.type}-${element.id}`,
          name: tags.name || tags.official_name || tags.amenity || tags.shop || tags.highway || "Harita noktası",
          category: placeCategory,
          lat: pointLat,
          lon: pointLon,
          distanceM,
        }];
      });
      const unique = Array.from(new Map(found.map((place) => [place.id, place])).values());
      unique.sort((a, b) => a.distanceM - b.distanceM);
      setPlaces(unique.slice(0, 100));
      setDataTimestamp(data.osm3s?.timestamp_osm_base ?? "");
      setMessage(unique.length ? `${unique.length} yakın çevre kaydı bulundu. Mesafeler kuş uçuşu hesaplanmıştır.` : "Bu yarıçapta eşleşen bir harita kaydı bulunamadı. Daha geniş bir yarıçap deneyebilir veya konumu kontrol edebilirsiniz.");
    } catch (error) {
      const text = error instanceof Error ? error.message : "Yakın çevre verileri alınamadı.";
      setMessage(text);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="yesa-map-page">
      <header className="yesa-map-header">
        <Link href="/" className="yesa-map-brand"><span>YESA</span><small>REALTY</small></Link>
        <nav><Link href="/">Ana sayfa</Link><Link href="/bolgeler">Bölgeler</Link><Link href="/hesaplama-merkezi">Hesaplama merkezi</Link></nav>
      </header>

      <section className="yesa-map-hero">
        <div className="yesa-map-shell">
          <p className="yesa-map-eyebrow">YESA REALTY · KONUM VE ÇEVRE ANALİZİ</p>
          <h1>Bir mülkün değeri,<br /><em>çevresiyle tamamlanır.</em></h1>
          <p>Konumu seçin; çevresindeki sağlık, eğitim, alışveriş ve ulaşım noktalarını harita üzerinde inceleyin.</p>
        </div>
      </section>

      <section className="yesa-map-shell yesa-map-workspace">
        <div className="yesa-map-main-column">
          <div className="yesa-map-instruction"><span>01</span><div><strong>Mülkün konumunu seçin</strong><p>Haritaya tıklayın veya enlem ve boylam değerlerini girin. Başlangıç görünümü Trabzon merkezidir; bu nokta herhangi bir mülkün konumu olarak işaretlenmemiştir.</p></div></div>
          <div className="yesa-map-frame">
            <MapCanvas center={mapCenter} selected={selected} places={visiblePlaces} onSelect={selectLocation} />
          </div>
          <div className="yesa-map-attribution-note">Harita verisi © OpenStreetMap contributors. Haritada bulunmayan veya güncel olmayan noktalar olabilir.</div>
          <div className="yesa-map-disclaimer"><strong>Mesafe bilgisi hakkında</strong><p>Gösterilen mesafeler seçilen konum ile kayıtlı nokta arasındaki kuş uçuşu mesafedir. Araç veya yürüme rotası, trafik süresi ya da erişilebilirlik bilgisi değildir.</p></div>
        </div>

        <aside className="yesa-map-panel">
          <p className="yesa-map-eyebrow">KONUM AYARLARI</p>
          <h2>Yakın çevreyi inceleyin.</h2>
          <p className="yesa-map-panel-intro">Konum seçildikten sonra çevredeki kayıtlı noktaları sorgulayabilirsiniz.</p>
          <div className="yesa-map-coordinate-grid">
            <label><span>Enlem</span><input inputMode="decimal" value={latitude} onChange={(event) => setLatitude(event.target.value)} placeholder="41.005500" /></label>
            <label><span>Boylam</span><input inputMode="decimal" value={longitude} onChange={(event) => setLongitude(event.target.value)} placeholder="39.730100" /></label>
          </div>
          <button type="button" className="yesa-map-secondary-button" onClick={applyCoordinates}>Koordinatı haritada göster</button>
          <label className="yesa-map-radius"><span>Arama yarıçapı</span><select value={radius} onChange={(event) => setRadius(event.target.value)}><option value="500">500 metre</option><option value="1000">1 kilometre</option><option value="1500">1,5 kilometre</option><option value="2000">2 kilometre</option></select></label>
          <button type="button" className="yesa-map-primary-button" onClick={loadNearby} disabled={loading}>{loading ? "Noktalar aranıyor…" : "Yakın çevreyi getir"}<span>↗</span></button>
          {message && <p className="yesa-map-message" role="status">{message}</p>}
          {selected && <div className="yesa-map-selected"><span>SEÇİLİ KONUM</span><strong>{selected[0].toFixed(6)}, {selected[1].toFixed(6)}</strong></div>}

          <div className="yesa-map-results-heading"><div><span>YAKIN ÇEVRE</span><strong>{visiblePlaces.length} nokta</strong></div>{dataTimestamp && <small>OSM veri zamanı: {dataTimestamp}</small>}</div>
          {places.length > 0 && <div className="yesa-map-category-filters">{CATEGORIES.map((item) => <button type="button" key={item} className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>}
          {visiblePlaces.length > 0 ? (
            <div className="yesa-map-place-list">
              {visiblePlaces.slice(0, 35).map((place) => <article className="yesa-map-place" key={place.id}><div><strong>{place.name}</strong><span>{place.category}</span></div><b>{distanceText(place.distanceM)}<small>kuş uçuşu</small></b></article>)}
              {visiblePlaces.length > 35 && <p className="yesa-map-more-note">Haritada toplam {visiblePlaces.length} nokta gösteriliyor; listede en yakın 35 nokta yer alıyor.</p>}
            </div>
          ) : (
            <div className="yesa-map-empty"><span>⌖</span><strong>Henüz yakın çevre sonucu yok.</strong><p>Konum seçip analizi başlattığınızda OpenStreetMap kayıtları burada listelenir.</p></div>
          )}
        </aside>
      </section>

      <footer className="yesa-map-footer"><Link href="/">YESA REALTY</Link><span>Konum bilgileri ve yakın çevre · Trabzon</span><a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noreferrer">Harita verisi hakkında geri bildirim ↗</a></footer>
    </main>
  );
}
