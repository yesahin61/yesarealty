"use client";

import { useState } from "react";
import styles from "./SharePortfolioButton.module.css";

type SharePortfolioButtonProps = {
  title: string;
  description: string;
};

export default function SharePortfolioButton({
  title,
  description,
}: SharePortfolioButtonProps) {
  const [feedback, setFeedback] = useState("");
  const [fallbackUrl, setFallbackUrl] = useState("");

  async function copyLink(url: string) {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API is unavailable.");
      }
      await navigator.clipboard.writeText(url);
      setFallbackUrl("");
      setFeedback("Bağlantı panoya kopyalandı.");
    } catch {
      setFallbackUrl(url);
      setFeedback("Bağlantıyı aşağıdaki alandan seçip kopyalayabilirsiniz.");
    }
  }

  async function sharePage() {
    const url = window.location.href;
    setFeedback("");
    setFallbackUrl("");

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: description, url });
        setFeedback("Paylaşım isteği tamamlandı.");
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }

    await copyLink(url);
  }

  return (
    <div className={styles.wrapper}>
      <button type="button" className={styles.button} onClick={sharePage}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 15V3m0 0L7.5 7.5M12 3l4.5 4.5" />
          <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" />
        </svg>
        Sayfayı paylaş
      </button>
      {feedback && <p className={styles.feedback} role="status" aria-live="polite">{feedback}</p>}
      {fallbackUrl && (
        <input
          className={styles.fallback}
          type="text"
          readOnly
          value={fallbackUrl}
          aria-label="Kopyalanabilir portföy bağlantısı"
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
    </div>
  );
}
