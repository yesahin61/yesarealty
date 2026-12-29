import styles from "./FormPreviewNotice.module.css";

export default function FormPreviewNotice() {
  return (
    <aside className={styles.notice} role="note" aria-label="Formun kullanım durumu">
      <strong className={styles.title}>ŞU ANDA GERÇEK BAŞVURU ALINMIYOR</strong>
      <p className={styles.copy}>
        Bu form yalnızca tasarım önizlemesidir. Başvurunuz YESA Realty&apos;ye iletilmez
        ve bilgileriniz kaydedilmez. Lütfen gerçek kişisel veya mülk bilgilerinizi girmeyin.
      </p>
    </aside>
  );
}
