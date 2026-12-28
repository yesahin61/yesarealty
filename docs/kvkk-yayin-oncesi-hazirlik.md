# YESA Realty — KVKK ve gizlilik yayına hazırlık dosyası

> **Dahili çalışma notudur. Kamuya açık aydınlatma metni, gizlilik politikası veya hukuki görüş değildir.** Bu dosya siteye yayımlanmamalıdır. Gerçek şirket bilgileri, veri işleme amaçları, hukuki sebepler, hizmet sağlayıcılar ve saklama süreleri doğrulanmadan hazır bir KVKK metni oluşturulmayacaktır.

**Kontrol tarihi:** 28 Aralık 2026  
**İncelenen dal:** `main`  
**İncelenen son ana dal commit'i:** `29eb8280967cce67c076de5b68ae54e3d1e6cce2`

## 1. Mevcut kodda doğrulanabilenler

### Başvuru formları

- `src/components/SellPropertyForm.tsx`: gönderim olayı varsayılan tarayıcı davranışını durduruyor ve yalnızca önizleme durumunu açıyor.
- `src/components/ValuationRequestForm.tsx`: gönderim olayı yalnızca önizleme durumunu açıyor.
- `src/components/PropertySearchForm.tsx`: bütçe aralığını tarayıcıda kontrol ediyor ve yalnızca önizleme durumunu açıyor.
- Bu üç formun mevcut arayüzünde bilgilerin gönderilmediği veya saklanmadığı açıkça yazıyor.
- İncelenen bu form bileşenlerinde bir sunucuya başvuru iletimi veya kalıcı başvuru kaydı oluşturan bir işlem bulunmuyor.

**Sınır:** Bu tespit yalnızca mevcut form bileşenlerinin davranışını kapsar. Barındırma sağlayıcısının erişim kayıtları, sunucu günlükleri, güvenlik kayıtları, tarayıcı eklentileri veya altyapı seviyesindeki veri işleme faaliyetleri bu kod incelemesiyle doğrulanmış değildir.

### Yönetim ve örnek portföy önizlemesi

- Yönetim ekranındaki portföy önizleme kayıtları tarayıcıdaki IndexedDB/localStorage alanlarında tutulur; merkezi bir başvuru/veri tabanı olarak çalışmaz.
- Fotoğraf önizlemeleri tarayıcıda işlenir; bu akışta sunucuya dosya yüklemesi doğrulanmamıştır.
- `/yonetim` ve `/portfoy/oncesleme/*` için geliştirme dışındaki dağıtımlarda geçici Basic Auth kapısı vardır. Kalıcı kullanıcı/rol sistemi değildir.
- Yönetim ekranındaki temsili başvuru kayıtları gerçek müşteri başvurusu değildir.

### Harici kaynaklar

Kod incelemesinde aşağıdaki harici kaynaklar görüldü:

- Google Fonts: `src/app/globals.css` içindeki CSS `@import`.
- Unsplash ve Pexels: sayfa ve stil dosyalarındaki görsel URL'leri.
- Akçaabat Belediyesi alan adı: en az bir görsel kaynağı.

Bu kaynakların her biri için hangi sayfada yüklendiği, yüklemenin kullanıcı etkileşimine bağlı olup olmadığı ve ilgili hizmet sağlayıcının hangi teknik verileri alabileceği ayrıca envanterlenmelidir. Harici görsel/font kullanımı tek başına belirli bir çerez veya takip teknolojisinin kullanıldığını kanıtlamaz.

**Henüz doğrulanmayanlar:** Canlı barındırma sağlayıcısı ve bölgesi, erişim/güvenlik logları, DNS/CDN/WAF, e-posta sağlayıcısı, analitik/ reklam etiketleri, harita kutucukları/jeokodlama uçları, çerezler ve tarayıcı depolama davranışlarının tümü için uçtan uca ağ taraması yapılmış değildir. Bu dosya bunların kullanılmadığını iddia etmez.

## 2. Kamuya açık metinlerden önce tamamlanması gereken bilgiler

Aşağıdaki alanlar gerçek işletme kayıtları ve fiilî süreçlerle doldurulmalıdır. Tahminî bilgi kullanılmamalıdır.

### Veri sorumlusu kimliği
- [ ] Veri sorumlusunun tam ve resmî unvanı
- [ ] İşletmenin hukuki statüsü ve varsa temsilci bilgisi
- [ ] Tebligata/başvuruya elverişli açık adres
- [ ] Kişisel veri başvuruları için izlenen e-posta veya diğer resmî iletişim kanalı
- [ ] VERBİS kayıt yükümlülüğünün veya istisnasının işletme özelinde değerlendirilmesi

### Veri ve amaç envanteri
Her işlem amacı ayrı satırda değerlendirilmelidir:

- [ ] Mülkünü satmak/kiralamak isteyenlerin taleplerini almak ve yanıtlamak
- [ ] Mülk arayan kişilerin tercihlerini almak ve uygun seçenekleri araştırmak
- [ ] Ücretsiz ön değerlendirme taleplerini incelemek
- [ ] Randevu, gösterim, teklif ve işlem sürecini koordine etmek
- [ ] İş birliği/ekip başvurularını değerlendirmek
- [ ] Pazarlama veya kampanya iletişimi (varsa; diğer amaçlardan ayrı değerlendirilmelidir)
- [ ] Web sitesi güvenliği, hata takibi ve teknik işletim

Her amaç için asgari olarak şunlar belirlenmelidir: işlenen veri kategorileri, amaç, 6698 sayılı Kanun'daki uygun işleme şartı/hukuki sebep, toplama yöntemi, erişebilen roller, alıcı/alıcılara aktarım ve somut saklama-imha ölçütü.

### Hizmet sağlayıcı ve aktarım envanteri
- [ ] Web sitesi barındırma ve dağıtım sağlayıcısı
- [ ] DNS, CDN, WAF ve güvenlik hizmetleri
- [ ] E-posta, form, CRM ve dosya depolama hizmetleri (kullanılacaksa)
- [ ] Harita, adres arama ve coğrafi veri sağlayıcıları (kullanılacaksa)
- [ ] Google Fonts, Unsplash, Pexels ve diğer harici medya/font kaynakları
- [ ] Analitik, reklam, sosyal medya gömme bileşenleri ve etiket yöneticileri (varsa)
- [ ] Her sağlayıcının rolü, işlenen veri, erişim/aktarımı, saklama koşulu ve yurt dışı bağlantısı
- [ ] Yurt dışına veri aktarımı söz konusuysa, güncel mevzuata göre ayrıca hukuki mekanizma ve bilgilendirme değerlendirmesi

### Saklama ve güvenlik
- [ ] Her başvuru türü için saklama süresi veya süreyi belirleyen somut kriter
- [ ] Başvuru sonuçlandığında, geri çekildiğinde veya işlem amacı sona erdiğinde uygulanacak silme/yok etme/anonimleştirme süreci
- [ ] Gerçek müşteri verisi için merkezi ve güvenli sunucu tarafı kayıt altyapısı
- [ ] Kalıcı kimlik doğrulama, rol bazlı erişim ve erişim kayıtları
- [ ] Yedekleme, ihlal müdahalesi, yetki gözden geçirme ve çalışan gizlilik süreçleri
- [ ] Gerçek başvurularda gerekmeyen kimlik belgesi veya özel nitelikli kişisel veri alanlarının toplanmaması

## 3. Aydınlatma ve açık rıza birbirinden ayrılmalı

Kişisel Verileri Koruma Kurumunun aydınlatma yükümlülüğüne ilişkin açıklamalarında; veri sorumlusunun kimliği, işleme amaçları, aktarım alıcıları ve amaçları, veri toplama yöntemi ve hukuki sebep ile ilgili kişi haklarının açıklanması gerektiği belirtilir.

Kurumun Aralık 2026'da yayımlanan güncel kamuoyu duyurusunda ayrıca:
- Aydınlatmanın kişisel verinin elde edildiği sırada yapılması ve ispatının veri sorumlusunca sağlanması,
- Aydınlatma metni ile açık rızanın tek bir onay işleminde birleştirilmemesi,
- Aydınlatma yapıldığını göstermek için zorunlu bir “onay/rıza” kutusu istenmemesi ve böyle bir onayın verilmemesi nedeniyle hizmetin engellenmemesi

hususlarına dikkat çekilmektedir.

Bu nedenle:
- “KVKK metnini kabul ediyorum” şeklinde genel ve zorunlu bir kutu eklenmemelidir.
- Aydınlatma bağlantısı, ilgili formda kişisel veri alınmadan önce görünür olmalıdır.
- Açık rıza gerçekten gerekli olan belirli bir işlem için gerekiyorsa, amacı açıkça yazılmalı; aydınlatmadan ayrı, özgür iradeyle verilebilir ve varsayılan olarak işaretli olmayan ayrı bir seçim olmalıdır.
- Pazarlama iletişimi, hizmet talebini yanıtlamak için gereken iletişimden ayrı değerlendirilmelidir.

## 4. YESA Realty için önerilen yayın mimarisi

Metinler işletme ve veri envanteri doğrulandıktan sonra hazırlanmalıdır:

1. **Genel gizlilik/çerez açıklaması:** Web sitesinin genel teknik işleyişi, gerçekten kullanılan çerez/benzer teknolojiler ve harici hizmet sağlayıcılar.
2. **Mülk sahibi başvuru aydınlatması:** Satış/kiralama talebinde alınan alanlara ve işleme amaçlarına özgü.
3. **Mülk arama başvurusu aydınlatması:** Tercihler, bütçe ve iletişim alanlarına özgü.
4. **Ücretsiz ön değerlendirme aydınlatması:** Mülk/konum bilgileri ve değerlendirme sürecine özgü.
5. **Ekip/iş birliği başvurusu aydınlatması:** Bu form gerçekten kişisel veri toplamaya açılacaksa ayrı süreç.
6. **Açık rıza metinleri:** Yalnızca somut ve gerekli bir işleme faaliyeti için hukuki değerlendirme sonucu gerekiyorsa.

Her metin versiyonlanmalı; hangi formda, hangi tarihte ve hangi sürümle gösterildiği denetlenebilir olmalıdır. Aydınlatma metninin gösterilmesi, kişiden açık rıza alındığı anlamına getirilmemelidir.

## 5. Uygulama sırası ve yayın engelleri

- [ ] İşletmenin gerçek veri sorumlusu bilgilerini doğrula.
- [ ] Form alanları ve amaçlar için veri envanterini tamamla.
- [ ] Barındırma, e-posta, harita, font/görsel ve diğer sağlayıcıların listesini doğrula.
- [ ] Çerez ve üçüncü taraf isteklerini canlı ortamda tarayıcı ağ kayıtlarıyla incele.
- [ ] Saklama/imha süreleri ile erişim ve güvenlik düzenini kararlaştır.
- [ ] Faaliyet bazlı aydınlatma metinlerini ve gerekiyorsa ayrı açık rıza metinlerini hukuk uzmanı incelemesinden geçir.
- [ ] Metin bağlantılarını ilgili formlara ekle.
- [ ] Gerçek başvuru altyapısı, kalıcı erişim kontrolü ve sunucu güvenliği tamamlanmadan formları gerçek veri toplayacak biçimde etkinleştirme.
- [ ] Canlıya çıkmadan önce başvuru, aydınlatma gösterimi, rıza ayrımı, silme talepleri ve erişim yetkileri uçtan uca test edilsin.

**Önemli:** Supabase veya başka bir veri tabanı bu kontrol listesiyle kendiliğinden kurulmuş sayılmaz. Gerçek başvuru altyapısının seçimi ve devreye alınması ayrı bir aşamadır.

## 6. Resmî kaynaklar

- KVKK — [Aydınlatma Yükümlülüğü](https://www.kvkk.gov.tr/Icerik/2033/Aydinlatma-Yukumlulugu-)
- KVKK — [Aydınlatma Yükümlülüğünün Yerine Getirilmesi Hakkında Kamuoyu Duyurusu](https://www.kvkk.gov.tr/Icerik/6765/AYDINLATMA-YUKUMLULUGUNUN-YERINE-GETIRILMESI-HAKKINDA-KAMUOYU-DUYURUSU)
- KVKK — [İlgili Kişinin Hakları](https://www.kvkk.gov.tr/Icerik/2036/Ilgili-Kisinin-Haklari)
- KVKK — [Başvuru Hakkı](https://www.kvkk.gov.tr/Icerik/2062/Basvuru-Hakki)

Bu çalışma, mevzuata uygunluk garantisi veya hukuki danışmanlık yerine geçmez. Nihai metinler ve uygulama, işletmenin gerçek faaliyetleri üzerinden yetkin bir hukuk uzmanıyla değerlendirilmelidir.
