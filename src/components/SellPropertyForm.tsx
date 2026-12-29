"use client";

import Image from "next/image";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./SellPropertyForm.module.css";
import FormPreviewNotice from "./FormPreviewNotice";
import { NON_WHITESPACE_PATTERN, NON_WHITESPACE_TITLE, TURKISH_MOBILE_PHONE_PATTERN, TURKISH_MOBILE_PHONE_TITLE } from "@/lib/form-validation";

const districts = [
  "Ortahisar",
  "Akçaabat",
  "Yomra",
  "Çarşıbaşı",
  "Vakfıkebir",
  "Beşikdüzü",
  "Diğer",
];

const propertyTypes = [
  "Daire",
  "Villa / Müstakil",
  "Arsa",
  "Tarla / Arazi",
  "İş yeri",
  "Diğer",
];

export default function SellPropertyForm({ initialDistrict }: { initialDistrict?: string }) {
  const selectedDistrict = districts.find((district) => district === initialDistrict) ?? "";
  const [previewed, setPreviewed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewed(true);
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="YESA Realty ana sayfa">
          <Image
            src="/yesa-realty-logo.webp"
            alt="YESA Realty logosu"
            width={64}
            height={64}
            className={styles.logo}
          />
          <span className={styles.brandText}>
            <strong>YESA</strong>
            <small>R E A L T Y</small>
          </span>
        </Link>
        <nav className={styles.headerNav} aria-label="Sayfa bağlantıları">
          <Link href="/portfoy">Portföyler</Link>
          <Link href="/bolgeler">Bölgeler</Link>
          <Link href="/">Ana sayfa</Link>
        </nav>
        <Link href="/" className={styles.backLink}>← Ana sayfaya dön</Link>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>MÜLK SAHİPLERİNE ÖZEL · TRABZON</p>
          <h1>
            Mülkünüz için
            <br />
            <em>doğru başlangıç.</em>
          </h1>
          <p className={styles.heroText}>
            Bir gayrimenkulün doğru alıcıya ulaşması, doğru hazırlıkla başlar.
            Mülkünüzü ve beklentinizi tanıyalım; size uygun yol haritasını birlikte oluşturalım.
          </p>
          <a className={styles.heroCta} href="#basvuru">
            Mülkünüzü tanıtın <span aria-hidden="true">↗</span>
          </a>
          <div className={styles.heroFoot}>YEREL UZMANLIK <i /> GÜVEN <i /> ÖZENLİ SUNUM</div>
        </div>
        <div className={styles.heroVisual} role="img" aria-label="Trabzon'da modern bir konutun mimari görünümü">
          <div className={styles.visualCaption}>
            <span>YESA REALTY</span>
            <strong>Değerini doğru<br />anlatan bir yaklaşım.</strong>
          </div>
          <div className={styles.visualIndex}>01 <span>/</span> MÜLK DANIŞMANLIĞI</div>
        </div>
      </section>

      <section className={styles.process} aria-label="Başvuru süreci">
        <div className={styles.processItem}>
          <span>01</span>
          <div><strong>Tanıyalım</strong><p>Mülkünüzü ve beklentinizi öğrenelim.</p></div>
        </div>
        <div className={styles.processItem}>
          <span>02</span>
          <div><strong>Değerlendirelim</strong><p>Konum ve özellikleri birlikte ele alalım.</p></div>
        </div>
        <div className={styles.processItem}>
          <span>03</span>
          <div><strong>Yol haritası oluşturalım</strong><p>Satış veya kiralama yaklaşımını planlayalım.</p></div>
        </div>
      </section>

      <section className={styles.content} id="basvuru">
        <aside className={styles.sideContent}>
          <p className={styles.eyebrow}>İLK ADIMI ATIN</p>
          <h2>Her mülk,<br /><em>kendine özgü</em><br />bir yaklaşım ister.</h2>
          <p className={styles.sideText}>
            Mülkünüzün konumunu, özelliklerini ve sizin için önemli olan noktaları
            öğrenerek başlayalım. İlk tanışma için tüm ayrıntıların hazır olması gerekmez.
          </p>
          <div className={styles.sideNote}>
            <span className={styles.noteMark}>“</span>
            <p>Amacımız yalnızca bir ilan hazırlamak değil; mülkünüzü doğru şekilde konumlandırmak.</p>
          </div>
          <Link href="/ucretsiz-degerleme" className={styles.secondaryLink}>
            Ücretsiz ön değerlendirme hakkında <span aria-hidden="true">↗</span>
          </Link>
        </aside>

        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <div>
              <p className={styles.eyebrow}>MÜLKÜNÜZÜ ANLATIN</p>
              <h2>Başvuru bilgileri</h2>
              <p>Yıldız (*) işaretli alanlar zorunludur.</p>
            </div>
            <span className={styles.previewTag}>FORM ÖNİZLEMESİ</span>
          </div>

          <FormPreviewNotice />

          {selectedDistrict && (
            <p className={styles.formNotice}>
              Bölge rehberinden geldiğiniz için {selectedDistrict} ilçesi seçildi. Dilerseniz değiştirebilirsiniz.
            </p>
          )}

          {previewed ? (
            <div className={styles.successPanel} role="status">
              <span className={styles.successIcon}>✓</span>
              <h3>Form önizlemesi tamamlandı.</h3>
              <p>
                Bu form şu anda deneme amaçlıdır. Girdiğiniz bilgiler kaydedilmedi
                ve herhangi bir yere gönderilmedi. Gerçek başvuru kaydını site
                yayına alınmadan önce etkinleştireceğiz.
              </p>
              <button type="button" onClick={() => setPreviewed(false)} className={styles.resetButton}>
                Formu yeniden incele
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formSectionHeading}>
                <span>01</span>
                <div>
                  <strong>Mülk bilgileri</strong>
                  <small>Satış veya kiralama talebinizi ve gayrimenkulünüzü tanıyalım.</small>
                </div>
              </div>
              <div className={styles.fieldGrid}>
                <div className={styles.field}>
                  <label htmlFor="transaction">Talebiniz *</label>
                  <select id="transaction" name="transaction" required defaultValue="Satış">
                    <option>Satış</option>
                    <option>Kiralama</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="propertyType">Gayrimenkul türü *</label>
                  <select id="propertyType" name="propertyType" required defaultValue="">
                    <option value="" disabled>Seçiniz</option>
                    {propertyTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="district">İlçe *</label>
                  <select id="district" name="district" required defaultValue={selectedDistrict}>
                    <option value="" disabled>İlçe seçiniz</option>
                    {districts.map((district) => <option key={district}>{district}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="neighborhood">Mahalle</label>
                  <input id="neighborhood" name="neighborhood" maxLength={120} placeholder="Mahalle adı" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="area">Yaklaşık alan (m²)</label>
                  <input id="area" name="area" type="number" min="1" placeholder="Örn. 120" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="rooms">Oda sayısı</label>
                  <input id="rooms" name="rooms" maxLength={30} placeholder="Örn. 3+1" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="expectedPrice">Beklenti fiyatı (TL)</label>
                  <input id="expectedPrice" name="expectedPrice" type="number" min="1" placeholder="İsteğe bağlı" />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="notes">Mülkünüz hakkında eklemek istedikleriniz</label>
                <textarea id="notes" name="notes" rows={4} maxLength={1500} placeholder="Mülkünüzün özellikleri veya sizin için önemli ayrıntılar..." />
              </div>

              <div className={styles.formSectionHeading}>
                <span>02</span>
                <div>
                  <strong>İletişim bilgileriniz</strong>
                  <small>Size ulaşabilmemiz için temel bilgilerinizi paylaşın.</small>
                </div>
              </div>
              <div className={styles.fieldGrid}>
                <div className={styles.field}>
                  <label htmlFor="name">Adınız soyadınız *</label>
                  <input id="name" name="name" autoComplete="name" maxLength={100} pattern={NON_WHITESPACE_PATTERN} title={NON_WHITESPACE_TITLE} required placeholder="Adınız soyadınız" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="phone">Telefon numaranız *</label>
                  <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern={TURKISH_MOBILE_PHONE_PATTERN} title={TURKISH_MOBILE_PHONE_TITLE} maxLength={20} required placeholder="05XX XXX XX XX" />
                </div>
              </div>

              <p className={styles.formNotice}>
                Bu aşamada form yalnızca tasarım önizlemesidir. Bilgileriniz gönderilmez veya saklanmaz.
              </p>
              <button type="submit" className={styles.submitButton}>
                FORMU ÖNİZLE <span aria-hidden="true">↗</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className={styles.footer}>
        <Link href="/" className={styles.footerBrand}>YESA REALTY</Link>
        <span>TRABZON · TÜRKİYE</span>
        <Link href="/" className={styles.footerHome}>Ana sayfa</Link>
      </footer>
    </main>
  );
}
