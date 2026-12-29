"use client";

/* eslint-disable @next/next/no-img-element -- These gallery images are browser-local FileReader data URLs from the IndexedDB preview flow; they are rendered directly instead of being sent to the remote image optimizer. */

import Link from "next/link";
import { loadPreviewProperty } from "@/lib/property-preview-storage";
import type { PropertyListing } from "@/lib/property-listing";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import PropertyLocationExperience from "@/components/property/PropertyLocationExperience";

type PreviewProperty = PropertyListing;

const STORAGE_PREFIX = "yesa-realty-preview-property-v1:";
const DETAIL_LABELS: Record<string, string> = {
  rooms: "Oda sayısı", grossNet: "Brüt / net alan", buildingAge: "Bina yaşı", floor: "Bulunduğu kat",
  totalFloors: "Kat sayısı", floors: "Kat sayısı", heating: "Isıtma", bathrooms: "Banyo sayısı",
  balcony: "Balkon", parking: "Otopark", furnished: "Eşya durumu", landArea: "Arsa alanı",
  zoning: "İmar durumu", taks: "TAKS", kaks: "KAKS / emsal", parcel: "Ada / parsel",
  road: "Yol durumu", frontage: "Cephe bilgisi", infrastructure: "Altyapı", titleDeed: "Tapu durumu",
  garden: "Bahçe", pool: "Havuz", commercialType: "Ticari kullanım türü",
};

export default function PropertyPreviewPage() {
  const params = useParams<{ id: string }>();
  const id = String(params.id ?? "");
  const [property, setProperty] = useState<PreviewProperty | null>(null);
  const [checked, setChecked] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxDialogRef = useRef<HTMLDivElement>(null);
  const lightboxCloseButtonRef = useRef<HTMLButtonElement>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);
  const isLightboxOpen = lightboxIndex !== null;

  useEffect(() => {
    let cancelled = false;

    async function readPreview() {
      let storedProperty: PreviewProperty | null = null;

      try {
        storedProperty = await loadPreviewProperty<PreviewProperty>(id);
      } catch (error) {
        console.warn("YESA Realty IndexedDB preview read failed; checking legacy session storage.", error);
      }

      // Backward compatibility for previews created before IndexedDB was introduced.
      if (!storedProperty) {
        try {
          const raw = sessionStorage.getItem(`${STORAGE_PREFIX}${id}`);
          if (raw) {
            const parsed = JSON.parse(raw) as PreviewProperty;
            if (String(parsed.id) === id && typeof parsed.title === "string") {
              storedProperty = parsed;
            }
          }
        } catch {
          storedProperty = null;
        }
      }

      if (!cancelled) {
        if (storedProperty && String(storedProperty.id) === id && typeof storedProperty.title === "string") {
          setProperty(storedProperty);
        } else {
          setProperty(null);
        }
        setChecked(true);
      }
    }

    void readPreview();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const photos = useMemo(() => {
    const all = (property?.photos ?? []).filter((photo) => typeof photo === "string" && photo.length > 0);
    if (!all.length) return [];
    const cover = Math.min(property?.coverIndex ?? 0, all.length - 1);
    return [all[cover], ...all.filter((_, index) => index !== cover)];
  }, [property]);

  const galleryLayout =
    photos.length === 1 ? "single-photo"
    : photos.length === 2 ? "two-photos"
    : photos.length === 3 ? "three-photos"
    : photos.length > 3 ? "many-photos"
    : "empty-gallery";

  const detailEntries = useMemo(() => Object.entries(property?.details ?? {}).filter(([, value]) => value.trim()), [property]);
  const hasCoordinates = typeof property?.latitude === "number" && Number.isFinite(property.latitude)
    && typeof property?.longitude === "number" && Number.isFinite(property.longitude);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const dialog = lightboxDialogRef.current;
    if (!dialog) return;
    const dialogElement: HTMLDivElement = dialog;

    lightboxCloseButtonRef.current?.focus();

    function keepFocusInside(event: KeyboardEvent) {
      if (event.key !== "Tab") return;

      const focusable = Array.from(
        dialogElement.querySelectorAll<HTMLButtonElement>("button:not([disabled])"),
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialogElement.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusIsOutside = !dialogElement.contains(document.activeElement);

      if (focusIsOutside) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    dialogElement.addEventListener("keydown", keepFocusInside);
    return () => {
      dialogElement.removeEventListener("keydown", keepFocusInside);
      if (lightboxTriggerRef.current?.isConnected) {
        lightboxTriggerRef.current.focus();
      }
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleGalleryKeys(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight" && photos.length > 1) {
        setLightboxIndex((current) => current === null ? null : (current + 1) % photos.length);
      }
      if (event.key === "ArrowLeft" && photos.length > 1) {
        setLightboxIndex((current) => current === null ? null : (current - 1 + photos.length) % photos.length);
      }
    }

    window.addEventListener("keydown", handleGalleryKeys);
    return () => {
      window.removeEventListener("keydown", handleGalleryKeys);
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxIndex, photos.length]);

  if (!checked) {
    return <main className="yp-preview-page"><div className="yp-preview-loading">Portföy önizlemesi hazırlanıyor…</div></main>;
  }

  if (!property) {
    return (
      <main className="yp-preview-page">
        <section className="yp-preview-missing">
          <p className="yp-eyebrow">YESA REALTY · ÖNİZLEME</p>
          <h1>Önizleme kaydı bulunamadı.</h1>
          <p>Bu kayıt, oluşturulduğu tarayıcının yerel depolama alanında bulunur. Aynı tarayıcı profilinde yönetim panelinden yeniden önizleme başlatın.</p>
          <Link href="/yonetim">Yönetim paneline dön ↗</Link>
        </section>
      </main>
    );
  }

  const location = [property.neighborhood, property.district || property.location].filter(Boolean).join(", ");

  return (
    <main className="yp-preview-page">
      <div className="yp-preview-shell">
        <header className="yp-preview-header">
          <Link href="/" className="yp-preview-brand"><span>YESA</span><small>REALTY</small></Link>
          <nav><Link href="/bolgeler">Bölgeler</Link><Link href="/hesaplama-merkezi">Hesaplama merkezi</Link></nav>
          <Link href="/yonetim" className="yp-back-admin">Yönetim paneline dön ↗</Link>
        </header>

        <div className="yp-preview-notice"><span>YÖNETİM ÖNİZLEMESİ</span><p>Bu portföy henüz yayımlanmadı. İçerik yalnızca bu tarayıcıdaki yerel önizleme içindir.</p></div>

        <section className="yp-preview-heading">
          <div><p className="yp-eyebrow">YESA REALTY SEÇKİSİ <span>·</span> {property.operation.toLocaleUpperCase("tr-TR")} · {property.type.toLocaleUpperCase("tr-TR")}</p>
            <h1>{property.title}</h1>
            <p className="yp-location-line">⌖ {location || "Trabzon"}</p>
          </div>
          <div className="yp-price-block"><span>İLAN FİYATI</span><strong>{property.price}</strong><small>{property.area}</small></div>
        </section>

        <section className={`yp-gallery ${photos.length ? "has-photos" : "no-photos"} ${galleryLayout}`} aria-label="Portföy fotoğraf galerisi">
          {photos.length > 0 ? (
            <>
              <div className="yp-gallery-main">
                <button
                  type="button"
                  className="yp-gallery-trigger yp-gallery-main-trigger"
                  onClickCapture={(event) => event.preventDefault()}
                  onClick={(event) => { event.preventDefault(); event.stopPropagation(); lightboxTriggerRef.current = event.currentTarget; setLightboxIndex(0); }}
                  aria-label="Kapak fotoğrafını görüntüle"
                >
                  <img src={photos[0]} alt={`${property.title} — kapak fotoğrafı`} />
                  <span className="yp-gallery-cover-meta" aria-hidden="true">
                    <span>KAPAK FOTOĞRAFI</span>
                    <small>01 / {String(photos.length).padStart(2, "0")}</small>
                  </span>
                </button>
              </div>
              {photos.length > 1 && (
                <div className="yp-gallery-side">
                  {photos.slice(1, 4).map((photo, index) => (
                    <button
                      type="button"
                      className="yp-gallery-trigger"
                      key={`${index}-${photo.slice(0, 24)}`}
                      onClickCapture={(event) => event.preventDefault()}
                      onClick={(event) => { event.preventDefault(); event.stopPropagation(); lightboxTriggerRef.current = event.currentTarget; setLightboxIndex(index + 1); }}
                      aria-label={`Fotoğraf ${index + 2} / ${photos.length} görüntüle`}
                    >
                      <img src={photo} alt={`${property.title} — fotoğraf ${index + 2}`} />
                      <span className="yp-gallery-photo-index" aria-hidden="true">{String(index + 2).padStart(2, "0")}</span>
                      {index === 2 && photos.length > 4 && <span className="yp-gallery-more">+{photos.length - 4} fotoğraf</span>}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="yp-gallery-empty">
              <span>YESA REALTY</span>
              <strong>Portföy görselleri henüz eklenmedi.</strong>
              <small>Yönetim panelinden fotoğraf eklediğinizde burada görüntülenir.</small>
            </div>
          )}
        </section>

        {lightboxIndex !== null && photos.length > 0 && (
          <div ref={lightboxDialogRef} className="yp-lightbox" role="dialog" tabIndex={-1} aria-modal="true" aria-label="Portföy fotoğraf galerisi" onClick={() => setLightboxIndex(null)}>
            <button ref={lightboxCloseButtonRef} type="button" className="yp-lightbox-close" onClick={(event) => { event.stopPropagation(); setLightboxIndex(null); }} aria-label="Galeriyi kapat">×</button>
            {photos.length > 1 && (
              <button type="button" className="yp-lightbox-nav yp-lightbox-prev" onClick={(event) => { event.stopPropagation(); setLightboxIndex((current) => current === null ? null : (current - 1 + photos.length) % photos.length); }} aria-label="Önceki fotoğraf">‹</button>
            )}
            <figure className="yp-lightbox-figure" onClick={(event) => event.stopPropagation()}>
              <img src={photos[lightboxIndex]} alt={`${property.title} — fotoğraf ${lightboxIndex + 1}`} />
              <figcaption>{property.title}<span>{String(lightboxIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</span></figcaption>
            </figure>
            {photos.length > 1 && (
              <button type="button" className="yp-lightbox-nav yp-lightbox-next" onClick={(event) => { event.stopPropagation(); setLightboxIndex((current) => current === null ? null : (current + 1) % photos.length); }} aria-label="Sonraki fotoğraf">›</button>
            )}
          </div>
        )}
        <div className="yp-content-grid">
          <div className="yp-main-content">
            <section className="yp-section">
              <p className="yp-eyebrow">PORTFÖY HAKKINDA</p>
              <h2>Gayrimenkulün <em>ayrıntıları.</em></h2>
              <p className="yp-description">{property.description?.trim() || "Bu portföy için henüz açıklama eklenmedi."}</p>
            </section>

            {detailEntries.length > 0 && <section className="yp-section yp-details-section">
              <p className="yp-eyebrow">GAYRİMENKUL ÖZELLİKLERİ</p>
              <h2>Öne çıkan <em>bilgiler.</em></h2>
              <div className="yp-detail-grid">{detailEntries.map(([key, value], index) => <div className="yp-detail" key={key}><span>0{index + 1}</span><div><small>{DETAIL_LABELS[key] ?? key}</small><strong>{value}</strong></div></div>)}</div>
            </section>}

            <section className="yp-location-section">
              {hasCoordinates ? <>
                <PropertyLocationExperience latitude={property.latitude!} longitude={property.longitude!} />
              </> : <div className="yp-no-location">
                <p className="yp-eyebrow">KONUM VE YAKIN ÇEVRE</p>
                <h2>Konum bilgisi <em>henüz seçilmedi.</em></h2>
                <p>Bu portföy için yönetim panelinde harita konumu seçildiğinde harita ve yakın çevre analizi burada gösterilir.</p>
              </div>}
            </section>
          </div>

          <aside className="yp-aside">
            <div className="yp-contact-card"><p className="yp-eyebrow">YESA REALTY <span>·</span> TRABZON</p><h2>Bu portföyü <em>yakından</em> değerlendirelim.</h2><p>Portföyün güncel durumu ve yerinde görüntüleme hakkında bilgi almak için bizimle iletişime geçin.</p><Link href="/#iletisim">İletişime geçin ↗</Link><small>Bu ekran yönetim amaçlı önizlemedir; henüz herkese açık ilan değildir.</small></div>
            <div className="yp-owner-card"><p className="yp-eyebrow">MÜLK SAHİPLERİNE</p><h3>Gayrimenkulünüzü YESA Realty ile değerlendirin.</h3><Link href="/ucretsiz-degerleme">Ücretsiz ön değerlendirme ↗</Link></div>
          </aside>
        </div>
        <footer className="yp-preview-footer"><Link href="/">YESA <span>REALTY</span></Link><p>Gayrimenkulde zarif bir yaklaşım. Trabzon, Türkiye.</p><Link href="/yonetim">Yönetim paneli ↗</Link></footer>
      </div>
    </main>
  );
}
