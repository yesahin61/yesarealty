"use client";

import { useEffect, useRef, useState } from "react";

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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function openGallery(index: number, trigger: HTMLButtonElement) {
    triggerRef.current = trigger;
    setActiveIndex(index);
  }

  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;
    const dialogElement: HTMLDivElement = dialog;

    closeButtonRef.current?.focus();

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
      triggerRef.current?.focus();
    };
  }, [isOpen]);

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
          onClick={(event) => openGallery(0, event.currentTarget)}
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
              onClick={(event) => openGallery(index + 1, event.currentTarget)}
              style={{ backgroundImage: `url("${photo.url}")` }}
            >
              <span>0{index + 2}</span>
            </button>
          ))}
        </div>
      </section>

      {activePhoto && activeIndex !== null ? (
        <div
          ref={dialogRef}
          className="property-showcase-lightbox"
          role="dialog"
          tabIndex={-1}
          aria-modal="true"
          aria-label={`${title} fotoğraf galerisi`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            ref={closeButtonRef}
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
