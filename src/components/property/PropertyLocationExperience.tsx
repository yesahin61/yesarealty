"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import type { NearbyPlace } from "@/components/map/MapCanvas";

const MapCanvas = dynamic(() => import("@/components/map/MapCanvas"), {
  ssr: false,
  loading: () => <div className="yp-nearby-loading">Harita yükleniyor…</div>,
});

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

type Props = {
  latitude: number;
  longitude: number;
};

export default function PropertyLocationExperience({ latitude, longitude }: Props) {
  const point: [number, number] = [latitude, longitude];
  const [radius, setRadius] = useState("1500");
  const [places, setPlaces] = useState<NearbyPlace[]>([]);
  const [category, setCategory] = useState("Tümü");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("Yakın çevre kayıtları aranıyor…");
  const [dataTimestamp, setDataTimestamp] = useState("");

  const visiblePlaces = useMemo(
    () => places.filter((place) => category === "Tümü" || place.category === category),
    [places, category],
  );

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;

    async function loadNearby() {
      setLoading(true);
      setMessage("Yakın çevredeki harita kayıtları sorgulanıyor…");
      setPlaces([]);
      setDataTimestamp("");
      const radiusMeters = Number(radius);
      const query = `[out:json][timeout:25];(
        nwr(around:${radiusMeters},${latitude},${longitude})["amenity"~"hospital|clinic|doctors|dentist|pharmacy|school|kindergarten|college|university|marketplace|bus_station|restaurant|cafe"];
        nwr(around:${radiusMeters},${latitude},${longitude})["shop"~"supermarket|convenience|mall"];
        nwr(around:${radiusMeters},${latitude},${longitude})["highway"="bus_stop"];
        nwr(around:${radiusMeters},${latitude},${longitude})["public_transport"~"platform|station"];
        nwr(around:${radiusMeters},${latitude},${longitude})["railway"~"station|tram_stop"];
      );out center;`;

      try {
        const response = await fetch("https://overpass-api.de/api/interpreter", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: `data=${encodeURIComponent(query)}`,
          signal: controller.signal,
        });
        if (!response.ok) {
          if (response.status === 429 || response.status === 504) {
            throw new Error("Harita servisi şu anda yoğun. Biraz sonra yeniden deneyebilirsiniz.");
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
          return [{
            id: `${element.type}-${element.id}`,
            name: tags.name || tags.official_name || tags.amenity || tags.shop || tags.highway || "Harita noktası",
            category: placeCategory,
            lat: pointLat,
            lon: pointLon,
            distanceM: haversineMeters([latitude, longitude], [pointLat, pointLon]),
          }];
        });
        const unique = Array.from(new Map(found.map((place) => [place.id, place])).values());
        unique.sort((a, b) => a.distanceM - b.distanceM);
        if (cancelled) return;
        setPlaces(unique.slice(0, 100));
        setDataTimestamp(data.osm3s?.timestamp_osm_base ?? "");
        setMessage(unique.length
          ? `${unique.length} yakın çevre kaydı bulundu. Mesafeler kuş uçuşu hesaplanmıştır.`
          : "Bu yarıçapta eşleşen kayıt bulunamadı. Daha geniş bir yarıçap deneyebilirsiniz.");
      } catch (error) {
        if (cancelled || (error instanceof Error && error.name === "AbortError")) return;
        setMessage(error instanceof Error ? error.message : "Yakın çevre verileri alınamadı.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadNearby();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [latitude, longitude, radius]);

  return (
    <div className="yp-nearby">
      <div className="yp-nearby-topline">
        <div>
          <p className="yp-eyebrow">KONUM VE YAKIN ÇEVRE</p>
          <h2>Çevresini <em>keşfedin.</em></h2>
          <p className="yp-nearby-intro">Harita, yönetim panelinde seçilen mülk koordinatını gösterir. Yakındaki kayıtlar OpenStreetMap verilerinden alınır.</p>
        </div>
        <label className="yp-radius"><span>Arama yarıçapı</span>
          <select value={radius} onChange={(event) => setRadius(event.target.value)}>
            <option value="500">500 metre</option>
            <option value="1000">1 kilometre</option>
            <option value="1500">1,5 kilometre</option>
            <option value="2000">2 kilometre</option>
          </select>
        </label>
      </div>
      <div className="yp-nearby-map">
        <MapCanvas center={point} selected={point} places={visiblePlaces} onSelect={() => undefined} />
      </div>
      <p className="yp-map-attribution">Harita © OpenStreetMap contributors. Kayıtların eksik veya güncel olmaması mümkündür.</p>
      <div className="yp-nearby-results-head">
        <div><span>YAKIN ÇEVRE NOKTALARI</span><strong>{visiblePlaces.length} nokta</strong></div>
        {dataTimestamp && <small>OSM veri zamanı: {dataTimestamp}</small>}
      </div>
      {places.length > 0 && (
        <div className="yp-category-filters">
          {CATEGORIES.map((item) => <button key={item} type="button" className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      )}
      {message && <p className="yp-nearby-message" role="status">{loading ? "◌ " : ""}{message}</p>}
      {visiblePlaces.length > 0 ? (
        <div className="yp-place-list">
          {visiblePlaces.slice(0, 35).map((place) => (
            <article className="yp-place" key={place.id}>
              <div><strong>{place.name}</strong><span>{place.category}</span></div>
              <b>{distanceText(place.distanceM)}<small>kuş uçuşu</small></b>
            </article>
          ))}
          {visiblePlaces.length > 35 && <p className="yp-nearby-footnote">Haritada {visiblePlaces.length} nokta gösteriliyor; listede en yakın 35 nokta yer alıyor.</p>}
        </div>
      ) : !loading ? (
        <div className="yp-nearby-empty"><strong>Bu yarıçapta listelenecek nokta bulunamadı.</strong><p>Arama yarıçapını artırabilir veya harita verilerinin güncellenmesini bekleyebilirsiniz.</p></div>
      ) : null}
      <p className="yp-distance-note">Mesafeler mülk koordinatı ile harita kaydı arasındaki kuş uçuşu mesafedir; yürüme veya araç rotası değildir.</p>
    </div>
  );
}
