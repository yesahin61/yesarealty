"use client";

import Image from "next/image";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./ValuationRequestForm.module.css";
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

export default function ValuationRequestForm({ initialDistrict }: { initialDistrict?: string }) {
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
          <Image src="/yesa-realty-logo.webp" alt="YESA Realty logosu" width={64} height={64} className={styles.logo} />
          <span className={styles.brandText}><strong>YESA</strong><small>R E A L T Y</small></span>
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
          <h1>Gayrimenkulünüzün<br /><em>değerini birlikte</em><br />değerlendirelim.</h1>
          <p className={styles.heroText}>
            Konumunu, özelliklerini ve çevresindeki piyasa koşullarını birlikte ele alalım.
            Mülkünüz için gerçekçi bir fiyat aralığına ulaşmanıza yardımcı olalım.
          </p>
          <a className={styles.heroCta} href="#degerleme-talebi">Ücretsiz ön değerlendirme isteyin <span aria-hidden="true">↗</span></a>
          <div className={styles.heroFoot}>YEREL PİYASA BİLGİSİ <i /> ŞEFFAF YAKLAŞIM <i /> GÜVENİLİR DANIŞMANLIK</div>
        </div>
        <div className={styles.heroVisual} role="img" aria-label="Trabzon'da modern mimariye sahip bir konut">
          <div className={styles.visualCaption}>
            <span>YESA REALTY</span>
            <strong>Doğru karar,<br />doğru değerlendirmeyle başlar.</strong>
          </div>
          <div className={styles.visualIndex}>01 <span>/</span> GAYRİMENKUL DEĞERİ</div>
        </div>
      </section>

      <section className={styles.process} aria-label="Ön değerlendirme süreci">
        <div className={styles.processItem}><span>01</span><div><strong>Mülkünüzü tanıyalım</strong><p>Konumunu ve temel özelliklerini öğrenelim.</p></div></div>
        <div className={styles.processItem}><span>02</span><div><strong>Piyasayla karşılaştıralım</strong><p>Bölgedeki benzer gayrimenkulleri dikkate alalım.</p></div></div>
        <div className={styles.processItem}><span>03</span><div><strong>Birlikte değerlendirelim</strong><p>Sonraki adımlar için size yol gösterelim.</p></div></div>
      </section>

      <section className={styles.content} id="degerleme-talebi">
        <aside className={styles.sideContent}>
          <p className={styles.eyebrow}>SAĞLIKLI BİR FİYAT BEKLENTİSİ</p>
          <h2>Her ayrıntı,<br /><em>değeri anlamaya</em><br />yardımcı olur.</h2>
          <p className={styles.sideText}>
            Aynı bölgede bulunan iki mülk; bina yaşı, katı, manzarası, bakım durumu
            ve daha pek çok nedenle farklı değerlere sahip olabilir. Bu nedenle
            yalnızca metrekareye bakarak kesin bir fiyat söylemek doğru değildir.
          </p>
          <div className={styles.sideNote}>
            <span className={styles.noteMark}>“</span>
            <p>Amacımız yüksek bir rakam vaat etmek değil, mülkünüzü piyasa gerçekleri içinde doğru konumlandırmanıza yardımcı olmak.</p>
          </div>
          <div className={styles.disclaimer}>
            <strong>Önemli bilgilendirme</strong>
            <p>Bu çalışma ücretsiz bir ön değerlendirmedir; SPK lisanslı ekspertiz raporu, resmi değerleme veya hukuki görüş yerine geçmez. Nihai fiyat; yerinde inceleme ve güncel piyasa koşullarıyla netleşebilir.</p>
          </div>
          <Link href="/mulkumu-satmak-istiyorum" className={styles.secondaryLink}>
            Satış sürecinizi başlatın <span aria-hidden="true">↗</span>
          </Link>
        </aside>

        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <div>
              <p className={styles.eyebrow}>ÜCRETSİZ ÖN DEĞERLENDİRME</p>
              <h2>Gayrimenkul bilgileri</h2>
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
                Bu form şu anda tasarım önizlemesidir. Girdiğiniz bilgiler kaydedilmedi
                ve herhangi bir yere gönderilmedi. Gerçek başvuru kaydını, siteyi
                yayına almadan önce güvenli altyapıyla etkinleştireceğiz.
              </p>
              <button type="button" onClick={() => setPreviewed(false)} className={styles.resetButton}>
                Formu yeniden incele
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.sectionLabel}>MÜLKÜN TEMEL BİLGİLERİ</div>
              <div className={styles.fieldGrid}>
                <div className={styles.field}>
                  <label htmlFor="valuation-transaction">Değerlendirme amacı *</label>
                  <select id="valuation-transaction" name="transaction" required defaultValue="Satış">
                    <option>Satış</option><option>Kiralama</option><option>Yalnızca piyasa değerini öğrenme</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-type">Gayrimenkul türü *</label>
                  <select id="valuation-type" name="propertyType" required defaultValue="">
                    <option value="" disabled>Seçiniz</option>
                    {propertyTypes.map((type) => <option key={type}>{type}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-district">İlçe *</label>
                  <select id="valuation-district" name="district" required defaultValue={selectedDistrict}>
                    <option value="" disabled>İlçe seçiniz</option>
                    {districts.map((district) => <option key={district}>{district}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-neighborhood">Mahalle *</label>
                  <input id="valuation-neighborhood" name="neighborhood" maxLength={120} pattern={NON_WHITESPACE_PATTERN} title={NON_WHITESPACE_TITLE} required placeholder="Mahalle adı" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-area">Brüt / yaklaşık alan (m²) *</label>
                  <input id="valuation-area" name="area" type="number" min="1" required placeholder="Örn. 125" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-rooms">Oda sayısı</label>
                  <select id="valuation-rooms" name="rooms" defaultValue="">
                    <option value="">Belirtmek istemiyorum</option>
                    <option>1+1</option><option>2+1</option><option>3+1</option><option>4+1</option><option>5+1 ve üzeri</option>
                    <option>Arsa / arazi</option><option>Uygulanamaz</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-age">Bina yaşı</label>
                  <select id="valuation-age" name="buildingAge" defaultValue="">
                    <option value="">Seçiniz</option><option>0 (Yeni / tamamlanmamış)</option><option>1–5</option><option>6–10</option><option>11–15</option><option>16–20</option><option>21 ve üzeri</option><option>Uygulanamaz</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-floor">Bulunduğu kat</label>
                  <input id="valuation-floor" name="floor" maxLength={80} placeholder="Örn. 3. kat / Müstakil" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-condition">Genel durumu</label>
                  <select id="valuation-condition" name="condition" defaultValue="">
                    <option value="">Seçiniz</option><option>Yeni / çok iyi</option><option>İyi</option><option>Bakımlı</option><option>Tadilat gerekiyor</option><option>Arsa / arazi</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-price">Aklınızdaki fiyat (TL)</label>
                  <input id="valuation-price" name="expectedPrice" type="number" min="1" placeholder="İsteğe bağlı" />
                </div>
              </div>

              <div className={styles.sectionLabel}>EK DETAYLAR</div>
              <div className={styles.field}>
                <label htmlFor="valuation-notes">Mülkünüzün özellikleri</label>
                <textarea id="valuation-notes" name="notes" rows={4} maxLength={1500} placeholder="Manzara, cephe, otopark, asansör, site özellikleri, imar bilgisi veya eklemek istediğiniz diğer ayrıntılar..." />
              </div>

              <div className={styles.sectionLabel}>İLETİŞİM BİLGİLERİNİZ</div>
              <div className={styles.fieldGrid}>
                <div className={styles.field}>
                  <label htmlFor="valuation-name">Adınız soyadınız *</label>
                  <input id="valuation-name" name="name" autoComplete="name" maxLength={100} pattern={NON_WHITESPACE_PATTERN} title={NON_WHITESPACE_TITLE} required placeholder="Adınız soyadınız" />
                </div>
                <div className={styles.field}>
                  <label htmlFor="valuation-phone">Telefon numaranız *</label>
                  <input id="valuation-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern={TURKISH_MOBILE_PHONE_PATTERN} title={TURKISH_MOBILE_PHONE_TITLE} maxLength={20} required placeholder="05XX XXX XX XX" />
                </div>
              </div>

              <p className={styles.formNotice}>Bu aşamada form yalnızca tasarım önizlemesidir. Bilgileriniz gönderilmez veya saklanmaz.</p>
              <button type="submit" className={styles.submitButton}>ÜCRETSİZ ÖN DEĞERLENDİRME FORMUNU ÖNİZLE <span aria-hidden="true">↗</span></button>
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
