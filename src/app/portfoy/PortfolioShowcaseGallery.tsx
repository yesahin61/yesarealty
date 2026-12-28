"use client";

import { useEffect, useState } from "react";

type GalleryPhoto = {
  url: string;
  alt: string;
};

type PortfolioShowcaseGalleryProps = {
  photos: GalleryPhoto[];
  title: string;
};

export default function PortfolioShowcaseGallery({
  photos,
  title,
}: PortfolioShowcaseGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => current === null ? null : (current + 1) % photos.length);
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((current) => current === null ? null : (current - 1 + photos.length) % photos.length);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length]);

  if (photos.length === 0) return null;

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  return (
    <>
      <section className="property-showcase-gallery" aria-label="Gayrimenkul fotoğraf galerisi">
        <button
          type="button"
          className="property-showcase-gallery-main"
          aria-label={`Fotoğrafı büyüt: ${photos[0].alt}`}
          onClick={() => setActiveIndex(0)}
          style={{ backgroundImage: `url("${photos[0].url}")` }}
        >
          <span className="property-showcase-photo-count">
            01 <i>/</i> {String(photos.length).padStart(2, "0")}
          </span>
          <span className="property-showcase-gallery-open">Fotoğrafları görüntüle ↗</span>
        </button>
        <div className="property-showcase-gallery-side">
          {photos.slice(1, 3).map((photo, index) => (
            <button
              type="button"
              className="property-showcase-gallery-tile"
              key={photo.url}
              aria-label={`Fotoğrafı büyüt: ${photo.alt}`}
              onClick={() => setActiveIndex(index + 1)}
              style={{ backgroundImage: `url("${photo.url}")` }}
            >
              <span>0{index + 2}</span>
            </button>
          ))}
        </div>
      </section>

      {activePhoto && activeIndex !== null ? (
        <div
          className="property-showcase-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} fotoğraf galerisi`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            type="button"
            className="property-showcase-lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Galeriyi kapat"
          >
            ×
          </button>
          <button
            type="button"
            className="property-showcase-lightbox-arrow property-showcase-lightbox-previous"
            onClick={() => setActiveIndex((activeIndex - 1 + photos.length) % photos.length)}
            aria-label="Önceki fotoğraf"
          >
            ‹
          </button>
          <div
            className="property-showcase-lightbox-image"
            role="img"
            aria-label={activePhoto.alt}
            style={{ backgroundImage: `url("${activePhoto.url}")` }}
          />
          <button
            type="button"
            className="property-showcase-lightbox-arrow property-showcase-lightbox-next"
            onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
            aria-label="Sonraki fotoğraf"
          >
            ›
          </button>
          <div className="property-showcase-lightbox-caption">
            <span>{activePhoto.alt}</span>
            <small>{String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}</small>
          </div>
        </div>
      ) : null}
    </>
  );
}
