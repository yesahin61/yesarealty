"use client";

import styles from "./PropertyFieldSheet.module.css";

function Field({ label }: { label: string }) {
  return (
    <div className={styles.field}>
      <span>{label}</span>
      <i aria-hidden="true" />
    </div>
  );
}

function Check({ label }: { label: string }) {
  return (
    <span className={styles.check}>
      <i aria-hidden="true" />
      {label}
    </span>
  );
}

function SectionHeading({ number, title, note }: { number: string; title: string; note?: string }) {
  return (
    <div className={styles.sectionHeading}>
      <span>{number}</span>
      <div>
        <h2>{title}</h2>
        {note && <small>{note}</small>}
      </div>
    </div>
  );
}

export default function PropertyFieldSheet() {
  return (
    <section className={styles.root} aria-labelledby="yd-field-sheet-heading">
      <div className={styles.toolbar}>
        <div>
          <p className={styles.eyebrow}>SAHA ÇALIŞMASI</p>
          <h2 id="yd-field-sheet-heading">Portföy bilgi formu</h2>
          <p>İlk görüşme ve mülk keşfi sırasında kullanılmak üzere hazırlanmış boş form şablonu.</p>
        </div>
        <button type="button" onClick={() => window.print()}>
          <span aria-hidden="true">⌑</span> Yazdır / PDF kaydet
        </button>
      </div>

      <div className={styles.screenNotice}>
        <strong>Boş form şablonu</strong>
        <p>Bu ekranda bilgi girişi veya kayıt yapılmaz. Yazdır / PDF kaydet seçeneğiyle formu kâğıda aktarın. Basılı formlardaki kişisel bilgileri şirketinizin güvenli saklama prosedürlerine göre koruyun. Bu şablon bir hukuki onay veya yetkilendirme belgesi değildir.</p>
      </div>

      <div className={styles.printRoot}>
        <article className={styles.paper} aria-label="Portföy saha formu, birinci sayfa">
          <header className={styles.paperHeader}>
            <div className={styles.wordmark}><strong>YESA</strong><span>REALTY</span></div>
            <span>TRABZON · GAYRİMENKUL DANIŞMANLIĞI</span>
          </header>

          <div className={styles.titleBlock}>
            <p>PORTFÖY EDİNİMİ · SAHA KEŞFİ</p>
            <h1>Portföy bilgi <em>formu.</em></h1>
            <span>01 / 02</span>
          </div>

          <section className={styles.formSection}>
            <SectionHeading number="01" title="Görüşme ve iletişim" note="İlk temas bilgileri" />
            <div className={styles.fieldGrid}>
              <Field label="Görüşme tarihi" />
              <Field label="Danışman" />
              <Field label="Mülk sahibi / yetkili" />
              <Field label="Telefon" />
            </div>
          </section>

          <section className={styles.formSection}>
            <SectionHeading number="02" title="Mülkün temel bilgileri" note="İşlem ve konum" />
            <div className={styles.checkRows}>
              <div><b>İşlem</b><Check label="Satılık" /><Check label="Kiralık" /><Check label="Diğer" /></div>
              <div><b>Tür</b><Check label="Konut" /><Check label="Müstakil" /><Check label="Arsa" /><Check label="Ticari" /></div>
            </div>
            <div className={styles.fieldGrid}>
              <Field label="İlçe" />
              <Field label="Mahalle" />
              <Field label="Açık adres / konum tarifi" />
              <Field label="Talep edilen fiyat / kira" />
              <Field label="Brüt alan (m²)" />
              <Field label="Net alan (m²)" />
              <Field label="Oda planı / kullanım" />
              <Field label="Tapu niteliği" />
            </div>
          </section>

          <section className={styles.formSection}>
            <SectionHeading number="03" title="Konut, bina ve site bilgileri" note="Uygun olan alanları doldurun" />
            <div className={styles.fieldGrid}>
              <Field label="Bina yaşı" />
              <Field label="Bulunduğu kat / toplam kat" />
              <Field label="Isıtma sistemi" />
              <Field label="Banyo sayısı" />
              <Field label="Aidat (varsa)" />
              <Field label="Site / bina adı" />
            </div>
            <div className={styles.checkRows}>
              <div><b>Öne çıkan özellikler</b><Check label="Asansör" /><Check label="Otopark" /><Check label="Balkon" /><Check label="Bahçe" /></div>
              <div><b>Diğer olanaklar</b><Check label="Güvenlik" /><Check label="Havuz" /><Check label="Depo" /><Check label="Jeneratör" /></div>
            </div>
          </section>

          <footer className={styles.paperFooter}>
            <span>YESA REALTY · PORTFÖY SAHA FORMU</span>
            <span>1 / 2</span>
          </footer>
        </article>

        <article className={styles.paper} aria-label="Portföy saha formu, ikinci sayfa">
          <header className={styles.paperHeader}>
            <div className={styles.wordmark}><strong>YESA</strong><span>REALTY</span></div>
            <span>TRABZON · GAYRİMENKUL DANIŞMANLIĞI</span>
          </header>

          <div className={styles.titleBlock}>
            <p>TEKNİK İNCELEME · SUNUM HAZIRLIĞI</p>
            <h1>Detaylar ve <em>kontrol.</em></h1>
            <span>02 / 02</span>
          </div>

          <section className={styles.formSection}>
            <SectionHeading number="04" title="Arsa ve imar bilgileri" note="Arsa, arazi ve müstakil mülkler için" />
            <div className={styles.fieldGrid}>
              <Field label="Ada" />
              <Field label="Parsel" />
              <Field label="Tapu yüzölçümü (m²)" />
              <Field label="Tapu vasfı" />
              <Field label="İmar fonksiyonu" />
              <Field label="TAKS" />
              <Field label="KAKS / emsal" />
              <Field label="Yapılaşma yüksekliği / kat" />
              <Field label="Yola cephe / yol durumu" />
              <Field label="Elektrik, su ve kanalizasyon" />
              <Field label="İmar belgesi tarihi" />
              <Field label="Diğer plan notları" />
            </div>
          </section>

          <section className={styles.formSection}>
            <SectionHeading number="05" title="Belge ve bilgi kontrolü" note="Belgenin varlığını ve güncelliğini ayrıca doğrulayın" />
            <div className={styles.checkGrid}>
              <Check label="Güncel tapu kaydı / takyidat incelendi" />
              <Check label="Malik ve temsil yetkisi kontrol edildi" />
              <Check label="İmar durumu / plan notları incelendi" />
              <Check label="Yapı kullanma izin belgesi soruldu" />
              <Check label="Onaylı proje / bağımsız bölüm bilgisi soruldu" />
              <Check label="Yönetim planı ve aidat bilgisi soruldu" />
              <Check label="Vergi, ipotek ve diğer kayıtlar not edildi" />
              <Check label="Eksik belge ve takip konusu belirlendi" />
            </div>
          </section>

          <section className={styles.formSection}>
            <SectionHeading number="06" title="Fotoğraf ve sunum planı" note="İlan hazırlığında gerekli görseller" />
            <div className={styles.checkGrid}>
              <Check label="Dış cephe / bina girişi" />
              <Check label="Salon ve yaşam alanları" />
              <Check label="Mutfak ve banyolar" />
              <Check label="Manzara / cephe yönü" />
              <Check label="Bahçe, otopark ve ortak alanlar" />
              <Check label="Arsa sınırı ve çevre görünümü" />
              <Check label="Kat planı / kroki (varsa)" />
              <Check label="Video çekimi / ek görsel ihtiyacı" />
            </div>
          </section>

          <section className={styles.notesSection}>
            <SectionHeading number="07" title="Danışman notları ve sonraki adım" />
            <div className={styles.noteLines}><i /><i /><i /></div>
            <div className={styles.fieldGrid}>
              <Field label="Takip tarihi" />
              <Field label="Planlanan sonraki adım" />
            </div>
          </section>

          <footer className={styles.paperFooter}>
            <span>YESA REALTY · PORTFÖY SAHA FORMU</span>
            <span>2 / 2</span>
          </footer>
        </article>
      </div>
    </section>
  );
}
