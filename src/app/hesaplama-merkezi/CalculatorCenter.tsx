"use client";

import Link from "next/link";

import { useState } from "react";

type ToolId = "mortgage" | "deed" | "yield" | "rent" | "commission";
type CommissionMode = "sale" | "lease";
type Values = Record<string, string>;

const tools: { id: ToolId; title: string; short: string }[] = [
  { id: "mortgage", title: "Konut kredisi", short: "Aylık taksit ve toplam geri ödeme" },
  { id: "deed", title: "Tapu masrafı", short: "Alıcı ve satıcı harç hesabı" },
  { id: "yield", title: "Kira getirisi", short: "Brüt ve net yıllık getiri" },
  { id: "rent", title: "Kira artışı", short: "Yeni kira ve artış tutarı" },
  { id: "commission", title: "Emlak komisyonu", short: "Satış veya kiralama hizmet bedeli" },
];

const initialValues: Values = {
  loan: "", monthlyRate: "", term: "120",
  deedValue: "", buyerRate: "2", sellerRate: "2",
  purchasePrice: "", monthlyRent: "", annualExpenses: "",
  currentRent: "", increaseRate: "",
  salePrice: "", saleCommissionRate: "4", saleVat: "20",
  leaseRent: "", leaseMonths: "1", leaseVat: "20",
};

function toNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function isPercentageValid(value: string, maximum = 100): boolean {
  const parsed = Number(value);
  return value.trim() !== "" && Number.isFinite(parsed) && parsed >= 0 && parsed <= maximum;
}

function money(value: number): string {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

function percent(value: number): string {
  return `${new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(value)}%`;
}

function NumberField({
  id, label, value, onChange, placeholder, suffix, step = "1", min = "0", max,
}: {
  id: string; label: string; value: string; onChange: (value: string) => void;
  placeholder?: string; suffix?: string; step?: string; min?: string; max?: string;
}) {
  return (
    <label className="yc-field" htmlFor={id}>
      <span>{label}</span>
      <div className="yc-input-wrap">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          value={value}
          placeholder={placeholder ?? "0"}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix && <small>{suffix}</small>}
      </div>
    </label>
  );
}

function ResultRow({ label, value, note, featured = false }: {
  label: string; value: string; note?: string; featured?: boolean;
}) {
  return (
    <div className={`yc-result-row ${featured ? "is-featured" : ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
      {note && <small>{note}</small>}
    </div>
  );
}

export default function CalculatorCenter() {
  const [activeTool, setActiveTool] = useState<ToolId>("mortgage");
  const [values, setValues] = useState<Values>(initialValues);
  const [commissionMode, setCommissionMode] = useState<CommissionMode>("sale");

  function update(key: string, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  const n = (key: string) => toNumber(values[key] ?? "");

  const principal = n("loan");
  const monthlyInterest = n("monthlyRate") / 100;
  const monthlyRateValid = isPercentageValid(values.monthlyRate);
  const months = Math.floor(n("term"));
  const mortgagePayment = principal > 0 && months > 0
    ? monthlyInterest === 0
      ? principal / months
      : principal * monthlyInterest / (1 - Math.pow(1 + monthlyInterest, -months))
    : 0;
  const mortgageTotal = mortgagePayment * months;

  const deedValue = n("deedValue");
  const deedRatesValid = isPercentageValid(values.buyerRate) && isPercentageValid(values.sellerRate);
  const buyerDeed = deedValue * n("buyerRate") / 100;
  const sellerDeed = deedValue * n("sellerRate") / 100;

  const purchasePrice = n("purchasePrice");
  const annualRent = n("monthlyRent") * 12;
  const annualExpenses = n("annualExpenses");
  const grossYield = purchasePrice > 0 ? annualRent / purchasePrice * 100 : 0;
  const netYield = purchasePrice > 0 ? (annualRent - annualExpenses) / purchasePrice * 100 : 0;

  const currentRent = n("currentRent");
  const increaseRate = n("increaseRate");
  const increaseRateValid = isPercentageValid(values.increaseRate, 1000);
  const increaseAmount = currentRent * increaseRate / 100;
  const renewedRent = currentRent + increaseAmount;

  const salePrice = n("salePrice");
  const saleCommissionRate = Number(values.saleCommissionRate);
  const saleCommissionRateValid =
    values.saleCommissionRate.trim() !== "" &&
    Number.isFinite(saleCommissionRate) &&
    saleCommissionRate >= 0 &&
    saleCommissionRate <= 4;
  const saleFeeBase = salePrice * n("saleCommissionRate") / 100;
  const saleVatValid = isPercentageValid(values.saleVat);
  const saleVatAmount = saleFeeBase * n("saleVat") / 100;
  const leaseRent = n("leaseRent");
  const leaseMonths = Number(values.leaseMonths);
  const leaseMonthsValid =
    values.leaseMonths.trim() !== "" &&
    Number.isFinite(leaseMonths) &&
    leaseMonths >= 0 &&
    leaseMonths <= 1;
  const leaseVatValid = isPercentageValid(values.leaseVat);
  const leaseFeeBase = leaseRent * n("leaseMonths");
  const leaseVatAmount = leaseFeeBase * n("leaseVat") / 100;
  const termValue = Number(values.term);
  const termValid =
    values.term.trim() !== "" &&
    Number.isInteger(termValue) &&
    termValue >= 1 &&
    termValue <= 360;

  const currentTool = tools.find((tool) => tool.id === activeTool)!;

  return (
    <main className="yc-page">
      <header className="yc-header">
        <Link className="yc-brand" href="/" aria-label="YESA Realty ana sayfa">
          <span>YESA</span><small>REALTY</small>
        </Link>
        <Link className="yc-back" href="/">Ana sayfaya dön <span>↗</span></Link>
      </header>

      <section className="yc-hero">
        <div className="yc-hero-inner">
          <div>
            <p className="yc-eyebrow">YESA REALTY <i>·</i> ÜCRETSİZ ARAÇLAR</p>
            <h1>Gayrimenkul kararlarınızı<br /><em>rakamlarla netleştirin.</em></h1>
            <p className="yc-hero-copy">Alım, satım, kiralama ve yatırım süreçleriniz için hazırlanan hesaplama araçlarını ücretsiz kullanın.</p>
          </div>
          <div className="yc-hero-aside"><span>HESAPLAMA ARAÇLARI</span><i>Alım · Satım · Kiralama · Yatırım</i></div>
        </div>
      </section>

      <section className="yc-content">
        <div className="yc-intro-row">
          <div><p className="yc-eyebrow">HESAPLAMA MERKEZİ</p><h2>İhtiyacınız olan aracı <em>seçin.</em></h2></div>
          <p>Değerleri girin; sonuçlar anında güncellensin. Tüm hesaplamalar bilgilendirme amaçlıdır.</p>
        </div>

        <nav className="yc-tool-nav" aria-label="Hesaplama araçları">
          {tools.map((tool) => (
            <button key={tool.id} type="button" className={activeTool === tool.id ? "is-active" : ""} onClick={() => setActiveTool(tool.id)} aria-pressed={activeTool === tool.id}>
              
              <strong>{tool.title}</strong>
              <small>{tool.short}</small>
              <i>↗</i>
            </button>
          ))}
        </nav>

        <div className="yc-workspace">
          <section className="yc-form-panel">
            <div className="yc-panel-heading">
              <p className="yc-eyebrow">HESAPLAMA ARACI</p>
              <h3>{currentTool.title}</h3>
              <p>{currentTool.short}</p>
            </div>

            {activeTool === "mortgage" && (
              <div className="yc-fields">
                <NumberField id="yc-loan" label="Kullanılacak kredi tutarı" value={values.loan} onChange={(v) => update("loan", v)} placeholder="Örn. 2.000.000" suffix="TL" />
                <NumberField id="yc-monthly-rate" label="Aylık faiz oranı" value={values.monthlyRate} onChange={(v) => update("monthlyRate", v)} placeholder="Örn. 2,89" suffix="%" step="0.01" max="100" />
                <NumberField id="yc-term" label="Vade" value={values.term} onChange={(v) => update("term", v)} placeholder="120" suffix="Ay" min="1" max="360" />
                <div className="yc-field-note">Faiz oranını bankanızın teklif ettiği aylık oran olarak girin. Dosya masrafı, sigorta ve diğer banka giderleri hesaba dahil değildir.</div>
              </div>
            )}

            {activeTool === "deed" && (
              <div className="yc-fields">
                <NumberField id="yc-deed-value" label="Beyan edilen satış bedeli" value={values.deedValue} onChange={(v) => update("deedValue", v)} placeholder="Örn. 4.000.000" suffix="TL" />
                <div className="yc-field-pair">
                  <NumberField id="yc-buyer-rate" label="Alıcı harç oranı" value={values.buyerRate} onChange={(v) => update("buyerRate", v)} placeholder="2" suffix="%" step="0.01" max="100" />
                  <NumberField id="yc-seller-rate" label="Satıcı harç oranı" value={values.sellerRate} onChange={(v) => update("sellerRate", v)} placeholder="2" suffix="%" step="0.01" max="100" />
                </div>
                <div className="yc-field-note">Genel uygulamada alıcı ve satıcı için ayrı ayrı binde 20 tapu harcı esas alınır. Beyan bedeli emlak vergisi değerinden düşük olamaz; döner sermaye ve diğer masraflar dahil değildir.</div>
              </div>
            )}

            {activeTool === "yield" && (
              <div className="yc-fields">
                <NumberField id="yc-purchase-price" label="Gayrimenkulün alış / yatırım bedeli" value={values.purchasePrice} onChange={(v) => update("purchasePrice", v)} placeholder="Örn. 3.500.000" suffix="TL" />
                <NumberField id="yc-monthly-rent" label="Aylık kira geliri" value={values.monthlyRent} onChange={(v) => update("monthlyRent", v)} placeholder="Örn. 22.000" suffix="TL" />
                <NumberField id="yc-annual-expenses" label="Yıllık giderler (isteğe bağlı)" value={values.annualExpenses} onChange={(v) => update("annualExpenses", v)} placeholder="Örn. 18.000" suffix="TL" />
                <div className="yc-field-note">Net getiri hesabında yalnızca girdiğiniz yıllık giderler düşülür. Boş bırakılan vergi, bakım, boş kalma süresi ve finansman giderleri hesaba katılmaz.</div>
              </div>
            )}

            {activeTool === "rent" && (
              <div className="yc-fields">
                <NumberField id="yc-current-rent" label="Mevcut aylık kira" value={values.currentRent} onChange={(v) => update("currentRent", v)} placeholder="Örn. 15.000" suffix="TL" />
                <NumberField id="yc-increase-rate" label="Uygulanacak artış oranı" value={values.increaseRate} onChange={(v) => update("increaseRate", v)} placeholder="Örn. güncel oran" suffix="%" step="0.01" max="1000" />
                <div className="yc-field-note">Konut ve çatılı işyeri kiralarında genel kural, TBK m.344 uyarınca yenilenen kira dönemindeki artışın bir önceki kira yılının TÜFE on iki aylık ortalama değişim oranını aşmamasıdır. Beş yılı aşan kira ilişkilerinde kira bedeli ayrıca emsal ve hakkaniyet ölçütleriyle değerlendirilebilir. Oranı kontrol ederek girin; araç güncel yasal oranı otomatik çekmez.</div>
              </div>
            )}

            {activeTool === "commission" && (
              <div className="yc-fields">
                <div className="yc-mode-switch" role="group" aria-label="Komisyon türü">
                  <button type="button" className={commissionMode === "sale" ? "is-active" : ""} onClick={() => setCommissionMode("sale")}>Satış</button>
                  <button type="button" className={commissionMode === "lease" ? "is-active" : ""} onClick={() => setCommissionMode("lease")}>Kiralama</button>
                </div>
                {commissionMode === "sale" ? (
                  <>
                    <NumberField id="yc-sale-price" label="Satış bedeli" value={values.salePrice} onChange={(v) => update("salePrice", v)} placeholder="Örn. 5.000.000" suffix="TL" />
                    <div className="yc-field-pair">
                      <NumberField id="yc-sale-rate" label="Toplam komisyon oranı" value={values.saleCommissionRate} onChange={(v) => update("saleCommissionRate", v)} placeholder="4" suffix="%" step="0.1" max="4" />
                      <NumberField id="yc-sale-vat" label="KDV oranı" value={values.saleVat} onChange={(v) => update("saleVat", v)} placeholder="20" suffix="%" step="0.1" max="100" />
                    </div>
                    <div className="yc-field-note">Satış aracılık hizmet bedeli, sözleşmedeki satış bedelinin KDV hariç toplam %4&apos;ünü aşamaz. Sözleşmede aksi kararlaştırılmadıkça taraflar arasında eşit paylaşım esas alınır.</div>
                  </>
                ) : (
                  <>
                    <NumberField id="yc-lease-rent" label="Aylık kira bedeli" value={values.leaseRent} onChange={(v) => update("leaseRent", v)} placeholder="Örn. 25.000" suffix="TL" />
                    <div className="yc-field-pair">
                      <NumberField id="yc-lease-months" label="Hizmet bedeli (ay)" value={values.leaseMonths} onChange={(v) => update("leaseMonths", v)} placeholder="1" suffix="Ay" step="0.1" max="1" />
                      <NumberField id="yc-lease-vat" label="KDV oranı" value={values.leaseVat} onChange={(v) => update("leaseVat", v)} placeholder="20" suffix="%" step="0.1" max="100" />
                    </div>
                    <div className="yc-field-note">Kiralamaya aracılık hizmet bedeli KDV hariç en fazla bir aylık kira tutarıdır. Sözleşmede aksi kararlaştırılmadıkça taraflar arasında eşit paylaşım esas alınır.</div>
                  </>
                )}
              </div>
            )}
          </section>

          <aside className="yc-result-panel" aria-live="polite">
            <p className="yc-result-kicker">HESAPLAMA SONUCU</p>
            {activeTool === "mortgage" && (
              <>
                <h3>Aylık ödeme planı</h3>
                {!termValid ? (
                  <div className="yc-validation-note" role="alert">
                    Vade 1 ile 360 ay arasında tam sayı olmalıdır. Geçerli bir vade girerek yeniden hesaplayın.
                  </div>
                ) : !monthlyRateValid ? (
                  <div className="yc-validation-note" role="alert">
                    Aylık faiz oranını %0 ile %100 arasında girin. Faizsiz hesaplama için %0 değerini açıkça yazın.
                  </div>
                ) : (
                  <>
                    <ResultRow label="Aylık taksit" value={mortgagePayment > 0 ? money(mortgagePayment) : "—"} featured />
                    <ResultRow label="Toplam geri ödeme" value={mortgageTotal > 0 ? money(mortgageTotal) : "—"} />
                    <ResultRow label="Toplam faiz" value={mortgageTotal > 0 ? money(mortgageTotal - principal) : "—"} />
                    <ResultRow label="Vade" value={months > 0 ? `${months} ay` : "—"} />
                  </>
                )}
              </>
            )}
            {activeTool === "deed" && (
              <>
                <h3>Tapu harcı özeti</h3>
                {!deedRatesValid ? (
                  <div className="yc-validation-note" role="alert">
                    Alıcı ve satıcı tapu harç oranlarını ayrı ayrı %0 ile %100 arasında girin.
                  </div>
                ) : <>
                <ResultRow label="Alıcı tapu harcı" value={deedValue > 0 ? money(buyerDeed) : "—"} featured />
                <ResultRow label="Satıcı tapu harcı" value={deedValue > 0 ? money(sellerDeed) : "—"} />
                <ResultRow label="Toplam tapu harcı" value={deedValue > 0 ? money(buyerDeed + sellerDeed) : "—"} />
                <ResultRow label="Beyan edilen bedel" value={deedValue > 0 ? money(deedValue) : "—"} />
                </>}
              </>
            )}
            {activeTool === "yield" && (
              <>
                <h3>Yıllık kira getirisi</h3>
                <ResultRow label="Brüt kira getirisi" value={purchasePrice > 0 && annualRent > 0 ? percent(grossYield) : "—"} featured />
                <ResultRow label="Net kira getirisi" value={purchasePrice > 0 && annualRent > 0 ? percent(netYield) : "—"} />
                <ResultRow label="Yıllık kira geliri" value={annualRent > 0 ? money(annualRent) : "—"} />
                <ResultRow label="Gider sonrası yıllık gelir" value={annualRent > 0 ? money(annualRent - annualExpenses) : "—"} />
              </>
            )}
            {activeTool === "rent" && (
              <>
                <h3>Yeni kira tutarı</h3>
                {!increaseRateValid ? (
                  <div className="yc-validation-note" role="alert">
                    Uygulanacak kira artış oranını %0 ile %1.000 arasında girin. Yasal sınırı sözleşme yenileme dönemi için ayrıca kontrol edin.
                  </div>
                ) : <>
                <ResultRow label="Yeni aylık kira" value={currentRent > 0 ? money(renewedRent) : "—"} featured />
                <ResultRow label="Aylık artış tutarı" value={currentRent > 0 ? money(increaseAmount) : "—"} />
                <ResultRow label="Yıllık yeni kira toplamı" value={currentRent > 0 ? money(renewedRent * 12) : "—"} />
                <ResultRow label="Uygulanan oran" value={currentRent > 0 ? percent(increaseRate) : "—"} />
                </>}
              </>
            )}
            {activeTool === "commission" && commissionMode === "sale" && (
              <>
                <h3>Satış hizmet bedeli</h3>
                {!saleCommissionRateValid || !saleVatValid ? (
                  <div className="yc-validation-note" role="alert">
                    Komisyon oranını %0 ile %4, KDV oranını %0 ile %100 arasında girin. Boş veya sınır dışındaki oranlarla sonuç hesaplanmaz.
                  </div>
                ) : (
                  <>
                    <ResultRow label="Komisyon (KDV hariç)" value={salePrice > 0 ? money(saleFeeBase) : "—"} featured />
                    <ResultRow label="Hesaplanan KDV" value={salePrice > 0 ? money(saleVatAmount) : "—"} />
                    <ResultRow label="KDV dahil toplam" value={salePrice > 0 ? money(saleFeeBase + saleVatAmount) : "—"} />
                    <ResultRow label="Taraf başına eşit pay" value={salePrice > 0 ? money((saleFeeBase + saleVatAmount) / 2) : "—"} note="Sözleşmede aksi kararlaştırılmadığı varsayımıyla." />
                  </>
                )}
              </>
            )}
            {activeTool === "commission" && commissionMode === "lease" && (
              <>
                <h3>Kiralama hizmet bedeli</h3>
                {!leaseMonthsValid || !leaseVatValid ? (
                  <div className="yc-validation-note" role="alert">
                    Hizmet bedelini 0 ile 1 ay, KDV oranını %0 ile %100 arasında girin. Boş veya sınır dışındaki oranlarla sonuç hesaplanmaz.
                  </div>
                ) : (
                  <>
                    <ResultRow label="Komisyon (KDV hariç)" value={leaseRent > 0 ? money(leaseFeeBase) : "—"} featured />
                    <ResultRow label="Hesaplanan KDV" value={leaseRent > 0 ? money(leaseVatAmount) : "—"} />
                    <ResultRow label="KDV dahil toplam" value={leaseRent > 0 ? money(leaseFeeBase + leaseVatAmount) : "—"} />
                    <ResultRow label="Taraf başına eşit pay" value={leaseRent > 0 ? money((leaseFeeBase + leaseVatAmount) / 2) : "—"} note="Sözleşmede aksi kararlaştırılmadığı varsayımıyla." />
                  </>
                )}
              </>
            )}
            <div className="yc-result-footnote">Sonuçlar girdiğiniz değerlere göre anında hesaplanır. Resmî işlem, banka teklifi ve sözleşme koşulları farklılık gösterebilir.</div>
          </aside>
        </div>

        <div className="yc-disclaimer">
          <strong>Bilgilendirme</strong>
          <p>Bu araçlar ön hesaplama içindir; resmî belge, hukuki görüş, banka teklifi veya vergi danışmanlığı yerine geçmez. Tapu harcı hesabında beyan edilen bedelin emlak vergisi değerinden düşük olmaması gerekir. Komisyon ve kira artışında yürürlükteki mevzuat ile taraflar arasındaki sözleşme ayrıca kontrol edilmelidir.</p>
          <div className="yc-source-links">
            <a href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6098.htm" target="_blank" rel="noreferrer">Mevzuat · Türk Borçlar Kanunu m.344 ↗</a>
            <a href="https://www.gib.gov.tr/yardim-ve-kaynaklar/yararli-bilgiler/tapu-harci" target="_blank" rel="noreferrer">GİB · Tapu harcı bilgisi ↗</a>
            <a href="https://www.mevzuat.gov.tr/anasayfa/MevzuatFihristDetayIframe?MevzuatNo=24645&MevzuatTertip=5&MevzuatTur=7" target="_blank" rel="noreferrer">Mevzuat · Taşınmaz Ticareti Yönetmeliği ↗</a>
            <a href="https://www.gib.gov.tr/yardim-ve-kaynaklar/yararli-bilgiler/kdv-oranlari" target="_blank" rel="noreferrer">GİB · KDV oranları ↗</a>
          </div>
        </div>
      </section>

      <footer className="yc-footer"><Link href="/">YESA REALTY</Link><span>Gayrimenkulde zarif bir yaklaşım · Trabzon</span><Link href="/#iletisim">Bizimle iletişime geçin ↗</Link></footer>
    </main>
  );
}
