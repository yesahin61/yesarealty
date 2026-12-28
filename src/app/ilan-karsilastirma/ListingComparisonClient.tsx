"use client";

import Link from "next/link";

import { useMemo, useState, useSyncExternalStore } from "react";

type ComparisonProperty = {
  id: number;
  title: string;
  operation: "Satılık" | "Kiralık";
  type: "Konut" | "Müstakil" | "Arsa" | "Ticari";
  location: string;
  price: string;
  area: string;
  rooms: string;
  age: string;
  heating: string;
  notes: string;
};

type EditableKey = Exclude<keyof ComparisonProperty, "id">;

const COMPARISON_STORAGE_KEY = "yesa-realty-listing-comparison-v1";
const COMPARISON_STORAGE_EVENT = "yesa-realty:comparison-storage";
let fallbackComparisonSnapshot = "";
let comparisonStorageUnavailable = false;

function subscribeToComparison(callback: () => void) {
  const handleStorage = () => {
    comparisonStorageUnavailable = false;
    callback();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(COMPARISON_STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(COMPARISON_STORAGE_EVENT, callback);
  };
}

function getComparisonSnapshot(): string {
  if (comparisonStorageUnavailable) return `unavailable:${fallbackComparisonSnapshot}`;

  try {
    return `available:${window.localStorage.getItem(COMPARISON_STORAGE_KEY) ?? ""}`;
  } catch {
    comparisonStorageUnavailable = true;
    return `unavailable:${fallbackComparisonSnapshot}`;
  }
}

function getServerComparisonSnapshot(): string {
  return "available:";
}

function saveComparison(entries: ComparisonProperty[]): boolean {
  const serialized = JSON.stringify(entries);
  fallbackComparisonSnapshot = serialized;

  let saved = true;
  try {
    window.localStorage.setItem(COMPARISON_STORAGE_KEY, serialized);
    comparisonStorageUnavailable = false;
  } catch {
    comparisonStorageUnavailable = true;
    saved = false;
  }

  window.dispatchEvent(new Event(COMPARISON_STORAGE_EVENT));
  return saved;
}

function isComparisonProperty(value: unknown): value is ComparisonProperty {
  if (typeof value !== "object" || value === null) return false;

  const record = value as Record<string, unknown>;
  return (
    Number.isSafeInteger(record.id) &&
    typeof record.title === "string" && record.title.length <= 120 &&
    (record.operation === "Satılık" || record.operation === "Kiralık") &&
    (record.type === "Konut" || record.type === "Müstakil" || record.type === "Arsa" || record.type === "Ticari") &&
    typeof record.location === "string" && record.location.length <= 160 &&
    typeof record.price === "string" && record.price.length <= 40 &&
    typeof record.area === "string" && record.area.length <= 20 &&
    typeof record.rooms === "string" && record.rooms.length <= 20 &&
    typeof record.age === "string" && record.age.length <= 20 &&
    typeof record.heating === "string" && record.heating.length <= 80 &&
    typeof record.notes === "string" && record.notes.length <= 1000
  );
}

function getSavedComparison(snapshot: string): ComparisonProperty[] {
  const serialized = snapshot.startsWith("unavailable:")
    ? snapshot.slice("unavailable:".length)
    : snapshot.slice("available:".length);
  if (!serialized) return [emptyProperty(1), emptyProperty(2)];

  try {
    const parsed: unknown = JSON.parse(serialized);
    if (!Array.isArray(parsed) || parsed.length < 2 || parsed.length > 3 || !parsed.every(isComparisonProperty)) {
      return [emptyProperty(1), emptyProperty(2)];
    }

    const ids = parsed.map((entry) => entry.id);
    if (new Set(ids).size !== ids.length) return [emptyProperty(1), emptyProperty(2)];

    return parsed;
  } catch {
    return [emptyProperty(1), emptyProperty(2)];
  }
}

function emptyProperty(id: number): ComparisonProperty {
  return {
    id,
    title: "",
    operation: "Satılık",
    type: "Konut",
    location: "",
    price: "",
    area: "",
    rooms: "",
    age: "",
    heating: "",
    notes: "",
  };
}

const rows: { label: string; key: EditableKey }[] = [
  { label: "İşlem türü", key: "operation" },
  { label: "Gayrimenkul türü", key: "type" },
  { label: "Konum", key: "location" },
  { label: "Fiyat", key: "price" },
  { label: "Alan", key: "area" },
  { label: "Oda sayısı", key: "rooms" },
  { label: "Bina yaşı", key: "age" },
  { label: "Isıtma", key: "heating" },
  { label: "Yaklaşık birim fiyat", key: "price" },
  { label: "Notlar", key: "notes" },
];

function parseTurkishNumber(value: string): number | null {
  const normalized = value.trim().replace(/\s/g, "").replace(/(?:₺|TL)$/i, "");
  const isValidFormat = /^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d+)?$/.test(normalized);
  if (!isValidFormat) return null;

  const number = Number(normalized.replace(/\./g, "").replace(",", "."));
  return Number.isFinite(number) && number > 0 ? number : null;
}

function unitPrice(property: ComparisonProperty): string {
  const price = parseTurkishNumber(property.price);
  const area = parseTurkishNumber(property.area);
  if (price === null || area === null) return "—";
  const period = property.operation === "Kiralık" ? " TL / m² / ay" : " TL / m²";
  return `${Math.round(price / area).toLocaleString("tr-TR")}${period}`;
}

export default function ListingComparisonPage() {
  const comparisonSnapshot = useSyncExternalStore(
    subscribeToComparison,
    getComparisonSnapshot,
    getServerComparisonSnapshot,
  );
  const entries = useMemo(() => getSavedComparison(comparisonSnapshot), [comparisonSnapshot]);
  const [notice, setNotice] = useState("");
  const storageUnavailable = comparisonSnapshot.startsWith("unavailable:");

  const completedCount = useMemo(
    () => entries.filter((entry) => [entry.title, entry.location, entry.price, entry.area, entry.rooms, entry.age, entry.heating, entry.notes].some((value) => value.trim().length > 0)).length,
    [entries],
  );

  function saveEntries(nextEntries: ComparisonProperty[]) {
    const saved = saveComparison(nextEntries);
    if (!saved) {
      setNotice("Tarayıcı yerel saklama alanına erişemedi. Bu sekme açıkken karşılaştırmaya devam edebilirsiniz; sayfayı kapatırsanız bilgiler kaybolabilir.");
    }
  }

  function updateEntry(id: number, key: EditableKey, value: string) {
    saveEntries(entries.map((entry) => entry.id === id ? ({ ...entry, [key]: value } as ComparisonProperty) : entry));
  }

  function addEntry() {
    if (entries.length >= 3) return;
    const nextId = Math.max(Date.now(), ...entries.map((entry) => entry.id + 1));
    saveEntries([...entries, emptyProperty(nextId)]);
    setNotice("Yeni karşılaştırma sütunu eklendi.");
  }

  function removeEntry(id: number) {
    if (entries.length <= 2) return;
    saveEntries(entries.filter((entry) => entry.id !== id));
    setNotice("Karşılaştırma seçeneği kaldırıldı.");
  }

  function resetEntries() {
    const resetId = Date.now();
    saveEntries([emptyProperty(resetId), emptyProperty(resetId + 1)]);
    setNotice("Karşılaştırma alanları temizlendi.");
  }

  return (
    <main className="yc-page">
      <header className="yc-header">
        <Link className="yc-brand" href="/" aria-label="YESA Realty ana sayfa">
          <span>YESA</span><small>REALTY</small>
        </Link>
        <nav className="yc-header-nav" aria-label="Sayfa menüsü">
          <Link href="/">Ana sayfa</Link>
          <Link href="/#portfoy-vitrini">Portföyler</Link>
          <Link href="/hesaplama-merkezi">Hesaplama merkezi</Link>
        </nav>
      </header>

      <section className="yc-hero">
        <div className="yc-shell yc-hero-inner">
          <div className="yc-hero-copy">
            <p className="yc-eyebrow">YESA REALTY · KARAR DESTEK MERKEZİ</p>
            <h1>Seçenekleri yan yana görün.<br /><em>Kararınızı güvenle verin.</em></h1>
            <p>İlgilendiğiniz gayrimenkullerin fiyat, konum ve özelliklerini tek ekranda karşılaştırın. Kendi bilgilerinizi girin; hesaplama bu sayfada, cihazınızda yapılır.</p>
          </div>
          <div className="yc-hero-mark" aria-hidden="true"><span>01</span><i /> <span>03</span><small>EN FAZLA ÜÇ SEÇENEK</small></div>
        </div>
      </section>

      <section className="yc-shell yc-workspace">
        <div className="yc-section-heading">
          <div>
            <p className="yc-eyebrow">KARŞILAŞTIRMANIZI OLUŞTURUN</p>
            <h2>Gayrimenkul bilgileri</h2>
            <p>En az iki, en fazla üç seçeneği doldurarak aralarındaki farkları inceleyin.</p>
          </div>
          <div className="yc-heading-actions">
            <button type="button" className="yc-button yc-button-quiet" onClick={resetEntries}>Temizle</button>
            <button type="button" className="yc-button yc-button-primary" onClick={addEntry} disabled={entries.length >= 3}>+ Seçenek ekle <span>{entries.length}/3</span></button>
          </div>
        </div>

        {notice && <p className="yc-notice" role="status">{notice}</p>}

        <div className="yc-entry-grid">
          {entries.map((entry, index) => (
            <article className="yc-entry-card" key={entry.id}>
              <div className="yc-entry-card-top">
                <span className="yc-entry-number">0{index + 1}</span>
                <div><p>SEÇENEK {index + 1}</p><h3>{entry.title.trim() || "Yeni gayrimenkul"}</h3></div>
                {entries.length > 2 && <button type="button" className="yc-remove-entry" onClick={() => removeEntry(entry.id)} aria-label={`${index + 1}. seçeneği kaldır`}>×</button>}
              </div>
              <div className="yc-fields">
                <label className="yc-field yc-field-full"><span>İlan başlığı</span><input value={entry.title} maxLength={120} onChange={(event) => updateEntry(entry.id, "title", event.target.value)} placeholder="Örn. Deniz manzaralı daire" /></label>
                <label className="yc-field"><span>İşlem türü</span><select value={entry.operation} onChange={(event) => updateEntry(entry.id, "operation", event.target.value)}><option>Satılık</option><option>Kiralık</option></select></label>
                <label className="yc-field"><span>Gayrimenkul türü</span><select value={entry.type} onChange={(event) => updateEntry(entry.id, "type", event.target.value)}><option>Konut</option><option>Müstakil</option><option>Arsa</option><option>Ticari</option></select></label>
                <label className="yc-field yc-field-full"><span>İlçe / mahalle</span><input value={entry.location} maxLength={160} onChange={(event) => updateEntry(entry.id, "location", event.target.value)} placeholder="Örn. Ortahisar, Çukurçayır" /></label>
                <label className="yc-field"><span>Fiyat (TL)</span><input inputMode="decimal" value={entry.price} maxLength={40} onChange={(event) => updateEntry(entry.id, "price", event.target.value)} placeholder="Örn. 5.500.000" /></label>
                <label className="yc-field"><span>Alan (m²)</span><input inputMode="decimal" value={entry.area} maxLength={20} onChange={(event) => updateEntry(entry.id, "area", event.target.value)} placeholder="Örn. 145" /></label>
                <label className="yc-field"><span>Oda sayısı</span><input value={entry.rooms} maxLength={20} onChange={(event) => updateEntry(entry.id, "rooms", event.target.value)} placeholder="Örn. 3+1" /></label>
                <label className="yc-field"><span>Bina yaşı</span><input value={entry.age} maxLength={20} onChange={(event) => updateEntry(entry.id, "age", event.target.value)} placeholder="Örn. 5" /></label>
                <label className="yc-field yc-field-full"><span>Isıtma</span><input value={entry.heating} maxLength={80} onChange={(event) => updateEntry(entry.id, "heating", event.target.value)} placeholder="Örn. Doğalgaz kombi" /></label>
                <label className="yc-field yc-field-full"><span>Ek notlar</span><textarea rows={2} value={entry.notes} maxLength={1000} onChange={(event) => updateEntry(entry.id, "notes", event.target.value)} placeholder="Manzara, otopark, ulaşım, imar veya diğer önemli ayrıntılar..." /></label>
              </div>
            </article>
          ))}
        </div>

        <section className="yc-results" aria-labelledby="yc-results-title">
          <div className="yc-results-heading">
            <div><p className="yc-eyebrow">YAN YANA DEĞERLENDİRME</p><h2 id="yc-results-title">Karşılaştırma tablosu</h2><p>{completedCount} seçenekte bilgi girişi başladı.</p></div>
            <span className="yc-results-tag">ANLIK GÜNCELLENİR</span>
          </div>
          <div className="yc-table-wrap">
            <table className="yc-table">
              <thead><tr><th scope="col">KARŞILAŞTIRMA KRİTERİ</th>{entries.map((entry, index) => <th scope="col" key={entry.id}>{entry.title.trim() || `Seçenek ${index + 1}`}</th>)}</tr></thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {entries.map((entry) => <td key={entry.id}>{row.key === "price" && row.label === "Yaklaşık birim fiyat" ? unitPrice(entry) : entry[row.key].trim() || "—"}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="yc-table-note">Satılık mülklerde m² fiyatı, kiralık mülklerde aylık m² kira bedeli fiyat ve alan bilgilerine göre otomatik hesaplanır. Sonuçlar girilen bilgilere dayanır; ilan verileri YESA Realty tarafından doğrulanmış değildir.</p>
        </section>

        <div className="yc-privacy-note">
          <span>i</span>
          <p>
            <strong>Gizlilik ve kayıt</strong>
            {storageUnavailable
              ? "Tarayıcının yerel saklama alanına erişilemedi. Bu durumda sayfayı kapatırsanız karşılaştırma kaybolabilir."
              : "Karşılaştırmanız bu cihazdaki tarayıcı profilinde saklanır; YESA Realty sunucusuna gönderilmez. Aynı tarayıcıdan yeniden açtığınızda kaldığınız yerden devam edebilirsiniz. Tarayıcı verilerini temizlemek kayıtları silebilir."}
          </p>
        </div>
      </section>

      <footer className="yc-footer"><Link href="/" className="yc-brand"><span>YESA</span><small>REALTY</small></Link><span>Gayrimenkulde özenli yaklaşım · Trabzon</span><Link href="/">Ana sayfaya dön ↗</Link></footer>
    </main>
  );
}
