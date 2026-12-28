"use client";

import Link from "next/link";

import { useState, type FormEvent } from "react";

type LeadFormMode = "sell" | "valuation" | "search";

const inputClass = "w-full rounded-sm border border-[#d9d5cb] bg-white px-4 py-3 text-[16px] text-[#26362f] outline-none transition focus:border-[#315d4d] focus:ring-2 focus:ring-[#315d4d]/10";
const labelClass = "mb-2 block text-[14px] font-medium tracking-[0.04em] text-[#59665e]";

type Props = { mode: LeadFormMode };

export default function LeadRequestForm({ mode }: Props) {
  const [submitted, setSubmitted] = useState(false);

  const isSearch = mode === "search";
  const isValuation = mode === "valuation";

  const title = isSearch
    ? "Aradığınız gayrimenkulü birlikte bulalım."
    : isValuation
      ? "Gayrimenkulünüz için ücretsiz ön değerlendirme isteyin."
      : "Gayrimenkulünüzü YESA Realty'ye emanet edin.";

  const intro = isSearch
    ? "İhtiyaçlarınızı ve tercihlerinizi paylaşın. Size uygun portföyleri değerlendirelim."
    : isValuation
      ? "Gayrimenkulünüzün temel bilgilerini iletin. Ekibimiz ön inceleme için sizinle iletişime geçsin."
      : "Satış veya kiralama talebinizi bize iletin. Süreci şeffaf ve profesyonel biçimde birlikte planlayalım.";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-[#f7f5f0] px-5 py-10 text-[#25372f] sm:px-8 lg:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10 flex items-center justify-between border-b border-[#dedbd2] pb-5">
          <Link href="/" className="text-[17px] font-semibold tracking-[0.22em] text-[#173f34]">
            YESA REALTY
          </Link>
          <Link href="/" className="text-[15px] text-[#5d6a61] transition hover:text-[#173f34]">
            ← Ana sayfaya dön
          </Link>
        </header>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <section className="pt-2 lg:pt-8">
            <p className="mb-5 text-[12px] font-semibold tracking-[0.2em] text-[#8b806e]">
              YESA REALTY · GAYRİMENKUL DANIŞMANLIĞI
            </p>

            <h1
              className="max-w-xl text-4xl leading-[1.12] tracking-[-0.025em] text-[#173f34] sm:text-5xl"
              style={{ fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif" }}
            >
              {title}
            </h1>

            <p className="mt-6 max-w-lg text-[17px] leading-8 text-[#647067]">
              {intro}
            </p>

            <div className="mt-10 border-l border-[#b9a98b] pl-5">
              <p className="text-[16px] leading-8 text-[#647067]">
                Her gayrimenkulün ve her ihtiyacın kendine özgü olduğunu biliyoruz.
                Talebinizi dikkatle değerlendirmek için buradayız.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3 text-[13px] tracking-[0.06em] text-[#6c776f]">
              <span className="border border-[#dedbd2] px-3 py-2">GÜVEN</span>
              <span className="border border-[#dedbd2] px-3 py-2">ŞEFFAFLIK</span>
              <span className="border border-[#dedbd2] px-3 py-2">PROFESYONEL DANIŞMANLIK</span>
            </div>
          </section>

          <section className="border border-[#e1ddd4] bg-[#fbfaf7] p-5 shadow-[0_18px_60px_rgba(36,50,42,0.05)] sm:p-8 lg:p-10">
            <div className="mb-8">
              <p className="text-[12px] font-semibold tracking-[0.2em] text-[#9a8868]">
                TALEP FORMU
              </p>

              <h2
                className="mt-2 text-2xl text-[#173f34]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {isSearch
                  ? "Arama kriterleriniz"
                  : isValuation
                    ? "Gayrimenkul bilgileri"
                    : "Mülkünüz hakkında"}
              </h2>

              <p className="mt-2 text-[15px] leading-6 text-[#7a827b]">
                Yıldız (*) işaretli alanların doldurulması yeterlidir.
              </p>
            </div>

            {submitted ? (
              <div className="border border-[#d9d5cb] bg-[#f4f1e9] p-5" role="status">
                <p
                  className="text-xl text-[#173f34]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Önizleme tamamlandı.
                </p>

                <p className="mt-2 text-[15px] leading-7 text-[#647067]">
                  Bu form henüz veritabanına bağlı değil. Girdiğiniz bilgiler
                  kaydedilmedi ve herhangi bir yere gönderilmedi. Gerçek başvuru
                  kaydı için Supabase bağlantısını daha sonra kuracağız.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-5 border border-[#315d4d] px-5 py-3 text-[15px] text-[#315d4d] transition hover:bg-[#315d4d] hover:text-white"
                >
                  Formu yeniden incele
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="intent">
                      {isSearch ? "İşlem türü *" : "Talebiniz *"}
                    </label>
                    <select
                      id="intent"
                      name="intent"
                      className={inputClass}
                      required
                      defaultValue={isSearch ? "Satılık" : isValuation ? "Ön değerlendirme" : "Satış"}
                    >
                      {isSearch ? (
                        <>
                          <option>Satılık</option>
                          <option>Kiralık</option>
                        </>
                      ) : (
                        <>
                          <option>Satış</option>
                          <option>Kiralama</option>
                          <option>Ön değerlendirme</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="propertyType">
                      Gayrimenkul türü *
                    </label>
                    <select id="propertyType" name="propertyType" className={inputClass} required defaultValue="">
                      <option value="" disabled>Seçiniz</option>
                      <option>Daire</option>
                      <option>Villa / Müstakil</option>
                      <option>Arsa</option>
                      <option>Tarla / Arazi</option>
                      <option>İş yeri</option>
                      <option>Diğer</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="district">İlçe *</label>
                    <select id="district" name="district" className={inputClass} required defaultValue="">
                      <option value="" disabled>İlçe seçiniz</option>
                      <option>Ortahisar</option>
                      <option>Akçaabat</option>
                      <option>Yomra</option>
                      <option>Çarşıbaşı</option>
                      <option>Vakfıkebir</option>
                      <option>Beşikdüzü</option>
                      <option>Diğer</option>
                    </select>
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="neighborhood">Mahalle</label>
                    <input id="neighborhood" name="neighborhood" className={inputClass} placeholder="Mahalle adı" />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="area">Yaklaşık metrekare</label>
                    <input id="area" name="area" type="number" min="1" className={inputClass} placeholder="Örn. 120" />
                  </div>

                  {isSearch ? (
                    <>
                      <div>
                        <label className={labelClass} htmlFor="rooms">Oda sayısı</label>
                        <select id="rooms" name="rooms" className={inputClass} defaultValue="">
                          <option value="">Fark etmez</option>
                          <option>1+1</option>
                          <option>2+1</option>
                          <option>3+1</option>
                          <option>4+1</option>
                          <option>5+1 ve üzeri</option>
                        </select>
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="budget">Maksimum bütçe (TL)</label>
                        <input id="budget" name="budget" type="number" min="0" className={inputClass} placeholder="Örn. 5000000" />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className={labelClass} htmlFor="rooms">Oda sayısı</label>
                        <input id="rooms" name="rooms" className={inputClass} placeholder="Örn. 3+1" />
                      </div>

                      <div>
                        <label className={labelClass} htmlFor="price">Beklenen fiyat (TL)</label>
                        <input id="price" name="price" type="number" min="0" className={inputClass} placeholder="İsteğe bağlı" />
                      </div>
                    </>
                  )}
                </div>

                <div>
                  <label className={labelClass} htmlFor="notes">Eklemek istedikleriniz</label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    className={inputClass + " resize-y"}
                    placeholder={isSearch ? "Tercih ettiğiniz özellikleri yazabilirsiniz." : "Mülkünüz veya talebiniz hakkında ek bilgi..."}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass} htmlFor="name">Adınız soyadınız *</label>
                    <input id="name" name="name" autoComplete="name" required className={inputClass} placeholder="Adınız soyadınız" />
                  </div>

                  <div>
                    <label className={labelClass} htmlFor="phone">Telefon numaranız *</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" required className={inputClass} placeholder="05XX XXX XX XX" />
                  </div>
                </div>

                <p className="text-[13px] leading-6 text-[#858b84]">
                  Bu aşamada form yalnızca tasarım önizlemesidir. Bilgiler gönderilmez veya saklanmaz.
                </p>

                <button
                  type="submit"
                  className="w-full bg-[#173f34] px-6 py-4 text-[14px] font-semibold tracking-[0.08em] text-white transition hover:bg-[#285746]"
                >
                  {isSearch
                    ? "ARAMA TALEBİNİ ÖNİZLE"
                    : isValuation
                      ? "ÜCRETSİZ DEĞERLENDİRME TALEBİNİ ÖNİZLE"
                      : "MÜLK TALEBİNİ ÖNİZLE"}
                </button>
              </form>
            )}
          </section>
        </div>

        <footer className="mt-14 border-t border-[#dedbd2] pt-5 text-center text-[13px] tracking-[0.08em] text-[#8a918a]">
          YESA REALTY · TRABZON
        </footer>
      </div>
    </main>
  );
}