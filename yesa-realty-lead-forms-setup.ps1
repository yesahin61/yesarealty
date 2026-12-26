$ErrorActionPreference = 'Stop'

$root = (Get-Location).Path
if (!(Test-Path (Join-Path $root 'package.json')) -or !(Test-Path (Join-Path $root 'src\app'))) {
    throw 'Bu komutu YESA Realty proje klasorunun icinde calistir.'
}

function Write-Utf8File([string]$RelativePath, [string]$Content) {
    $fullPath = Join-Path $root $RelativePath
    $directory = Split-Path $fullPath -Parent
    if (!(Test-Path $directory)) {
        New-Item -ItemType Directory -Path $directory -Force | Out-Null
    }
    if (Test-Path $fullPath) {
        throw "Dosya zaten var; ustune yazilmadi: $RelativePath"
    }
    $encoding = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText($fullPath, $Content, $encoding)
    Write-Host "Olusturuldu: $RelativePath" -ForegroundColor Green
}

$component = @'
"use client";

import { useState, type FormEvent } from "react";

type LeadFormMode = "sell" | "valuation" | "search";

const inputClass = "w-full rounded-sm border border-[#d9d5cb] bg-white px-4 py-3 text-[15px] text-[#26362f] outline-none transition focus:border-[#315d4d] focus:ring-2 focus:ring-[#315d4d]/10";
const labelClass = "mb-2 block text-[13px] font-medium tracking-[0.08em] text-[#59665e]";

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
        <div className="mb-10 flex items-center justify-between border-b border-[#dedbd2] pb-5">
          <a href="/" className="text-[15px] font-semibold tracking-[0.22em] text-[#173f34]">YESA REALTY</a>
          <a href="/" className="text-sm text-[#5d6a61] transition hover:text-[#173f34]">← Ana sayfaya dön</a>
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <section className="pt-2 lg:pt-8">
            <p className="mb-5 text-[11px] font-semibold tracking-[0.25em] text-[#8b806e]">YESA REALTY · GAYRİMENKUL DANIŞMANLIĞI</p>
            <h1 className="max-w-xl text-4xl leading-[1.12] tracking-[-0.025em] text-[#173f34] sm:text-5xl" style={{ fontFamily: "'Cormorant Garamond', 'EB Garamond', Georgia, serif" }}>
              {title}
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-8 text-[#647067]">{intro}</p>
            <div className="mt-10 border-l border-[#b9a98b] pl-5">
              <p className="text-sm leading-7 text-[#647067]">Her gayrimenkulün ve her ihtiyacın kendine özgü olduğunu biliyoruz. Talebinizi dikkatle değerlendirmek için buradayız.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3 text-[12px] tracking-[0.08em] text-[#6c776f]">
              <span className="border border-[#dedbd2] px-3 py-2">GÜVEN</span>
              <span className="border border-[#dedbd2] px-3 py-2">ŞEFFAFLIK</span>
              <span className="border border-[#dedbd2] px-3 py-2">PROFESYONEL DANIŞMANLIK</span>
            </div>
          </section>

          <section className="border border-[#e1ddd4] bg-[#fbfaf7] p-5 shadow-[0_18px_60px_rgba(36,50,42,0.05)] sm:p-8 lg:p-10">
            <div className="mb-8">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9a8868]">TALEP FORMU</p>
              <h2 className="mt-2 text-2xl text-[#173f34]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                {isSearch ? "Arama kriterleriniz" : isValuation ? "Gayrimenkul bilgileri" : "Mülkünüz hakkında"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#7a827b]">Yıldız (*) işaretli alanların doldurulması yeterlidir.</p>
            </div>

            {submitted ? (
              <div className="border border-[#d9d5cb] bg-[#f4f1e9] p-5" role="status">
                <p className="text-lg text-[#173f34]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Önizleme tamamlandı.</p>
                <p className="mt-2 text-sm leading-6 text-[#647067]">Bu form henüz veritabanına bağlı değil. Girdiğiniz bilgiler kaydedilmedi ve herhangi bir yere gönderilmedi. Gerçek başvuru kaydı için Supabase bağlantısını daha sonra kuracağız.</p>
                <button type="button" onClick={() => setSubmitted(false)} className="mt-5 border border-[#315d4d] px-5 py-2.5 text-sm text-[#315d4d] transition hover:bg-[#315d4d] hover:text-white">Formu yeniden incele</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {isSearch ? (
                    <div>
                      <label className={labelClass} htmlFor="transaction">İşlem türü *</label>
                      <select id="transaction" name="transaction" className={inputClass} required defaultValue="Satılık">
                        <option>Satılık</option><option>Kiralık</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label className={labelClass} htmlFor="intent">Talebiniz *</label>
                      <select id="intent" name="intent" className={inputClass} required defaultValue={isValuation ? "Değerleme" : "Satış"}>
                        <option>Satış</option><option>Kiralama</option><option>Değerleme</option>
                      </select>
                    </div>
                  )}
                  <div>
                    <label className={labelClass} htmlFor="propertyType">Gayrimenkul türü *</label>
                    <select id="propertyType" name="propertyType" className={inputClass} required defaultValue="">
                      <option value="" disabled>Seçiniz</option>
                      <option>Daire</option><option>Villa / Müstakil</option><option>Arsa</option><option>Tarla / Arazi</option><option>İş yeri</option><option>Diğer</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass} htmlFor="district">İlçe *</label>
                    <select id="district" name="district" className={inputClass} required defaultValue="">
                      <option value="" disabled>İlçe seçiniz</option>
                      <option>Ortahisar</option><option>Akçaabat</option><option>Yomra</option><option>Çarşıbaşı</option><option>Vakfıkebir</option><option>Beşikdüzü</option><option>Diğer</option>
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
                          <option value="">Fark etmez</option><option>1+1</option><option>2+1</option><option>3+1</option><option>4+1</option><option>5+1 ve üzeri</option>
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
                  <textarea id="notes" name="notes" rows={4} className={inputClass + " resize-y"} placeholder={isSearch ? "Tercih ettiğiniz özellikleri yazabilirsiniz." : "Mülkünüz veya talebiniz hakkında ek bilgi..."} />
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

                <p className="text-xs leading-5 text-[#858b84]">Bu aşamada form yalnızca tasarım önizlemesidir. Bilgiler gönderilmez veya saklanmaz.</p>
                <button type="submit" className="w-full bg-[#173f34] px-6 py-4 text-[13px] font-semibold tracking-[0.14em] text-white transition hover:bg-[#285746]">
                  {isSearch ? "ARAMA TALEBİNİ ÖNİZLE" : isValuation ? "ÜCRETSİZ DEĞERLENDİRME TALEBİNİ ÖNİZLE" : "MÜLK TALEBİNİ ÖNİZLE"}
                </button>
              </form>
            )}
          </section>
        </div>

        <footer className="mt-14 border-t border-[#dedbd2] pt-5 text-center text-xs tracking-[0.08em] text-[#8a918a]">YESA REALTY · TRABZON</footer>
      </div>
    </main>
  );
}
'@

$sellPage = @'
import type { Metadata } from "next";
import LeadRequestForm from "../../components/LeadRequestForm";

export const metadata: Metadata = {
  title: "Mülkümü Satmak İstiyorum | YESA Realty",
  description: "Gayrimenkulünüzü satmak veya kiralamak için YESA Realty'ye talep iletin.",
};

export default function SellPropertyPage() {
  return <LeadRequestForm mode="sell" />;
}
'@

$valuationPage = @'
import type { Metadata } from "next";
import LeadRequestForm from "../../components/LeadRequestForm";

export const metadata: Metadata = {
  title: "Ücretsiz Gayrimenkul Değerlendirme | YESA Realty",
  description: "Gayrimenkulünüz için YESA Realty'den ücretsiz ön değerlendirme talep edin.",
};

export default function ValuationPage() {
  return <LeadRequestForm mode="valuation" />;
}
'@

$searchPage = @'
import type { Metadata } from "next";
import LeadRequestForm from "../../components/LeadRequestForm";

export const metadata: Metadata = {
  title: "Mülk Arıyorum | YESA Realty",
  description: "Aradığınız gayrimenkulün kriterlerini YESA Realty ile paylaşın.",
};

export default function PropertySearchPage() {
  return <LeadRequestForm mode="search" />;
}
'@

Write-Utf8File 'src\components\LeadRequestForm.tsx' $component
Write-Utf8File 'src\app\mulkumu-satmak-istiyorum\page.tsx' $sellPage
Write-Utf8File 'src\app\ucretsiz-degerleme\page.tsx' $valuationPage
Write-Utf8File 'src\app\mulk-ariyorum\page.tsx' $searchPage

Write-Host ''
Write-Host 'YESA Realty basvuru sayfalari hazirlandi.' -ForegroundColor Green
Write-Host 'Onizleme adresleri:' -ForegroundColor Cyan
Write-Host '  http://localhost:3000/mulkumu-satmak-istiyorum'
Write-Host '  http://localhost:3000/ucretsiz-degerleme'
Write-Host '  http://localhost:3000/mulk-ariyorum'
Write-Host 'Not: Formlar su anda onizleme modundadir; bilgiler kaydedilmez veya gonderilmez.' -ForegroundColor Yellow
