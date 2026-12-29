"use client";

import Image from "next/image";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "./PropertySearchForm.module.css";
import FormPreviewNotice from "./FormPreviewNotice";
import { NON_WHITESPACE_PATTERN, NON_WHITESPACE_TITLE, TURKISH_MOBILE_PHONE_PATTERN, TURKISH_MOBILE_PHONE_TITLE } from "@/lib/form-validation";

const districts = ["Ortahisar", "Akçaabat", "Yomra", "Çarşıbaşı", "Vakfıkebir", "Beşikdüzü", "Diğer"];
const types = ["Daire", "Villa / Müstakil", "Arsa", "Tarla / Arazi", "İş yeri", "Diğer"];
const operations = ["Satılık", "Kiralık"];

export default function PropertySearchForm() {
  const searchParams = useSearchParams();
  const requestedDistrict = searchParams.get("district")?.trim() ?? "";
  const selectedDistrict = districts.includes(requestedDistrict) ? requestedDistrict : "";
  const requestedNeighborhood = searchParams.get("neighborhood")?.trim() ?? "";
  const requestedOperation = searchParams.get("operation")?.trim() ?? "";
  const selectedOperation = operations.includes(requestedOperation) ? requestedOperation : "Satılık";
  const requestedPropertyType = searchParams.get("propertyType")?.trim() ?? "";
  const selectedPropertyType = types.includes(requestedPropertyType) ? requestedPropertyType : "";
  const hasPrefilledPreferences = Boolean(
    selectedDistrict || requestedNeighborhood || operations.includes(requestedOperation) || selectedPropertyType,
  );
  const [previewed, setPreviewed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const minimumBudget = String(formData.get("budgetMin") ?? "").trim();
    const maximumBudget = String(formData.get("budgetMax") ?? "").trim();
    const maximumBudgetField = form.elements.namedItem("budgetMax");

    if (maximumBudgetField instanceof HTMLInputElement) {
      maximumBudgetField.setCustomValidity("");
    }

    if (
      minimumBudget !== "" &&
      maximumBudget !== "" &&
      Number(minimumBudget) > Number(maximumBudget)
    ) {
      if (maximumBudgetField instanceof HTMLInputElement) {
        maximumBudgetField.setCustomValidity(
          "Maksimum bütçe, minimum bütçeden düşük olamaz.",
        );
        maximumBudgetField.reportValidity();
      }
      return;
    }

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
          <p className={styles.eyebrow}>ALICI VE KİRACILARA ÖZEL · TRABZON</p>
          <h1>Aradığınız yer,<br /><em>doğru yaklaşımla.</em></h1>
          <p className={styles.heroText}>
            Nasıl bir yaşam alanı aradığınızı anlatın. Önceliklerinizi birlikte netleştirelim,
            size uygun gayrimenkulleri değerlendirmek için ilk adımı atalım.
          </p>
          <a className={styles.heroCta} href="#talep">Arayışınızı anlatın <span aria-hidden="true">↗</span></a>
          <div className={styles.heroFoot}>İHTİYACINIZI ANLARIZ <i /> SEÇENEKLERİ DEĞERLENDİRİRİZ <i /> YANINIZDA OLURUZ</div>
        </div>
        <div className={styles.heroVisual} role="img" aria-label="Modern ve aydınlık bir yaşam alanı">
          <div className={styles.visualCaption}><span>YESA REALTY</span><strong>Yeni bir başlangıç<br />doğru seçimle başlar.</strong></div>
          <div className={styles.visualIndex}>01 <span>/</span> GAYRİMENKUL ARAYIŞI</div>
        </div>
      </section>

      <section className={styles.process} aria-label="Arayış süreci">
        <div className={styles.processItem}><span>01</span><div><strong>Sizi tanıyalım</strong><p>İhtiyaçlarınızı ve önceliklerinizi öğrenelim.</p></div></div>
        <div className={styles.processItem}><span>02</span><div><strong>Seçenekleri belirleyelim</strong><p>Bütçenize ve beklentinize uygun alternatifleri ele alalım.</p></div></div>
        <div className={styles.processItem}><span>03</span><div><strong>Birlikte değerlendirelim</strong><p>Karar sürecinizde size eşlik edelim.</p></div></div>
      </section>

      <section className={styles.content} id="talep">
        <aside className={styles.sideContent}>
          <p className={styles.eyebrow}>SİZİN İÇİN ÖNEMLİ OLAN</p>
          <h2>Doğru mülk,<br /><em>doğru ihtiyaçla</em><br />başlar.</h2>
          <p className={styles.sideText}>
            Aradığınız mülkün her ayrıntısını bugün bilmeniz gerekmiyor.
            Konum, bütçe ve önceliklerinizi paylaşmanız, birlikte doğru yönde ilerlememiz için yeterli.
          </p>
          <div className={styles.sideNote}><span className={styles.noteMark}>“</span><p>Size yalnızca seçenek sunmak değil, kararınızı güvenle verebileceğiniz bir süreç sağlamak istiyoruz.</p></div>
          <Link href="/portfoy" className={styles.secondaryLink}>Mevcut portföyleri inceleyin <span aria-hidden="true">↗</span></Link>
        </aside>

        <div className={styles.formCard}>
          <div className={styles.formHeader}>
            <div><p className={styles.eyebrow}>ARAMA TERCİHLERİNİZ</p><h2>Nasıl bir mülk arıyorsunuz?</h2><p>Yıldız (*) işaretli alanlar zorunludur.</p></div>
            <span className={styles.previewTag}>FORM ÖNİZLEMESİ</span>
          </div>

          <FormPreviewNotice />

          {hasPrefilledPreferences && (
            <p className={styles.formNotice}>
              Bağlantı üzerinden gelen arama tercihleriniz forma aktarıldı. Dilerseniz değiştirebilirsiniz.
            </p>
          )}

          {previewed ? (
            <div className={styles.successPanel} role="status">
              <span className={styles.successIcon}>✓</span>
              <h3>Talep formu önizlemesi tamamlandı.</h3>
              <p>Bu form şu anda deneme amaçlıdır. Girdiğiniz bilgiler kaydedilmedi ve herhangi bir yere gönderilmedi. Gerçek talep kaydını site yayına alınmadan önce etkinleştireceğiz.</p>
              <button type="button" onClick={() => setPreviewed(false)} className={styles.resetButton}>Formu yeniden incele</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.fieldGrid}>
                <div className={styles.field}><label htmlFor="search-intent">İşlem türü *</label><select id="search-intent" name="intent" required defaultValue={selectedOperation}><option>Satılık</option><option>Kiralık</option></select></div>
                <div className={styles.field}><label htmlFor="search-type">Gayrimenkul türü *</label><select id="search-type" name="propertyType" required defaultValue={selectedPropertyType}><option value="" disabled>Seçiniz</option>{types.map((type) => <option key={type}>{type}</option>)}</select></div>
                <div className={styles.field}><label htmlFor="search-district">Tercih ettiğiniz ilçe *</label><select id="search-district" name="district" required defaultValue={selectedDistrict}><option value="" disabled>İlçe seçiniz</option>{districts.map((district) => <option key={district}>{district}</option>)}</select></div>
                <div className={styles.field}><label htmlFor="search-neighborhood">Mahalle tercihi</label><input id="search-neighborhood" name="neighborhood" maxLength={120} defaultValue={requestedNeighborhood} placeholder="Varsa mahalle adı" /></div>
                <div className={styles.field}><label htmlFor="search-area">Minimum / yaklaşık alan (m²)</label><input id="search-area" name="area" type="number" min="1" placeholder="Örn. 100" /></div>
                <div className={styles.field}><label htmlFor="search-rooms">Oda sayısı</label><select id="search-rooms" name="rooms" defaultValue=""><option value="">Fark etmez</option><option>1+1</option><option>2+1</option><option>3+1</option><option>4+1</option><option>5+1 ve üzeri</option></select></div>
                <div className={styles.field}><label htmlFor="search-budget-min">Minimum bütçe (TL)</label><input id="search-budget-min" name="budgetMin" type="number" min="1" placeholder="İsteğe bağlı" onChange={(event) => event.currentTarget.setCustomValidity("")} /></div>
                <div className={styles.field}><label htmlFor="search-budget-max">Maksimum bütçe (TL) *</label><input id="search-budget-max" name="budgetMax" type="number" min="1" required placeholder="Bütçe üst sınırınız" onChange={(event) => event.currentTarget.setCustomValidity("")} /></div>
                <div className={styles.field}><label htmlFor="search-name">Adınız soyadınız *</label><input id="search-name" name="name" autoComplete="name" maxLength={100} pattern={NON_WHITESPACE_PATTERN} title={NON_WHITESPACE_TITLE} required placeholder="Adınız soyadınız" /></div>
                <div className={styles.field}><label htmlFor="search-phone">Telefon numaranız *</label><input id="search-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern={TURKISH_MOBILE_PHONE_PATTERN} title={TURKISH_MOBILE_PHONE_TITLE} maxLength={20} required placeholder="05XX XXX XX XX" /></div>
              </div>
              <div className={styles.field}><label htmlFor="search-notes">Diğer tercihleriniz</label><textarea id="search-notes" name="notes" rows={4} maxLength={1500} placeholder="Site, kat, manzara, ulaşım veya sizin için önemli diğer ayrıntılar..." /></div>
              <p className={styles.formNotice}>Bu aşamada form yalnızca tasarım önizlemesidir. Bilgileriniz gönderilmez veya saklanmaz.</p>
              <button type="submit" className={styles.submitButton}>TALEP FORMUNU ÖNİZLE <span aria-hidden="true">↗</span></button>
            </form>
          )}
        </div>
      </section>

      <footer className={styles.footer}><Link href="/" className={styles.footerBrand}>YESA REALTY</Link><span>TRABZON · TÜRKİYE</span><Link href="/" className={styles.footerHome}>Ana sayfa</Link></footer>
    </main>
  );
}
