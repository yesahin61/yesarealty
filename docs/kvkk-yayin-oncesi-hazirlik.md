# YESA Realty — KVKK ve gizlilik yayına hazırlık dosyası

> **Dahili çalışma notudur. Kamuya açık aydınlatma metni, gizlilik politikası veya hukuki görüş değildir.** Bu dosya siteye yayımlanmamalıdır. Gerçek şirket bilgileri, veri işleme amaçları, hukuki sebepler, hizmet sağlayıcılar ve saklama süreleri doğrulanmadan hazır bir KVKK metni oluşturulmayacaktır.

**Kontrol tarihi:** 28 Aralık 2026  
**İncelenen dal:** `main`  
**İncelenen son ana dal commit'i:** `d3cea72383a1c9852970a754b3530d6d9c819327`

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


## 7. Kod üzerinden doğrulanan teknik veri akışları

Bu bölüm kaynak kodunun statik incelemesidir; canlı tarayıcı/ağ trafiğinin yerine geçmez.

### Harita kutucukları — OpenStreetMap

- `src/components/map/MapCanvas.tsx` içindeki Leaflet `TileLayer`, `https://tile.openstreetmap.org/{z}/{x}/{y}.png` adresini kullanır.
- Harita bileşeni ekranda açıldığında, görünen harita alanının kutucukları bu hizmetten istenir.
- Haritada OpenStreetMap katkıcı atfı görünür durumdadır.
- OpenStreetMap Foundation, kendi standart kutucuk sunucularının bağışlarla finanse edildiğini, en iyi çaba esasıyla sunulduğunu ve hizmet seviyesi garantisi (SLA) verilmediğini belirtir. Atıf, geçerli Referer, önbellekleme ve kapasite kurallarına uyulmalıdır. Kişisel veya gizli veri bu hizmete gönderilmemelidir.
- Ticari ve yoğun ziyaretçi trafiğine sahip üretim kullanımı öncesinde, OSMF standart kutucuk hizmetini kalıcı ve garantili bir altyapı gibi kabul etmeden lisans/kapasite koşulları uygun bir harita sağlayıcısı veya kendi barındırılan çözüm değerlendirilmelidir.

### Yakın çevre sorguları — Overpass API

İki farklı akış doğrulandı:

1. **`/harita`:** Kullanıcı haritada bir nokta seçer veya koordinat girer. Sadece “Yakın çevreyi getir” düğmesine bastığında `src/components/map/MapExperience.tsx`, `https://overpass-api.de/api/interpreter` adresine POST isteği gönderir. İstek gövdesindeki sorgu seçilen enlem, boylam ve arama yarıçapını içerir.
2. **Yönetim portföy önizlemesi:** `src/components/property/PropertyLocationExperience.tsx`, `src/app/portfoy/oncesleme/[id]/PropertyPreviewClient.tsx` içinde kullanılır. Koordinatları olan bir önizleme açıldığında `useEffect` sorguyu otomatik başlatır; arama yarıçapı değiştiğinde yeniden sorgular. Böylece önizleme mülkünün koordinatları Overpass hizmetine iletilir.
   
**Önemli düzeltme:** Kamuya açık örnek portföy detay sayfası `/portfoy/[slug]` bu harita bileşenini kullanmıyor. Otomatik yakın çevre sorgusu yalnızca koordinatı olan yönetim önizlemesinde doğrulanmıştır. Yönetim/önizleme yolları geliştirme dışı dağıtımlarda mevcut geçici erişim kapısına tabidir; bu, kalıcı çok kullanıcılı hesap sistemi değildir.

Overpass'ın herkese açık örnekleri sınırlı ve paylaşımlı kaynaklardır. Proje dokümantasyonu yüksek trafik alan uygulamaların genel açık örneği tek başına sürekli bir uygulama arka ucu olarak kullanmamasını, ihtiyaca göre kendi örneğini veya sürdürülebilir bir hizmeti değerlendirmesini önerir. Bu nedenle üretime geçiş ve trafik artışı öncesinde servis kapasitesi, kullanım koşulları ve alternatif sağlayıcılar karara bağlanmalıdır.

### Harici font ve görseller

Kaynak kodunda şu harici alan adları bulundu:

- `fonts.googleapis.com`: `src/app/globals.css` içindeki Google Fonts CSS `@import` isteği. Font dosyaları için Google Fonts yanıtının yönlendirdiği ek alan adları ağ panelinde ayrıca doğrulanmalıdır.
- `images.unsplash.com`: CSS ve Next Image kaynaklarında yer alan görseller.
- `images.pexels.com`: CSS ve Next Image kaynaklarında yer alan görseller.
- `www.akcaabat.bel.tr`: en az bir belediye görseli.

Next Image ile yüklenen görsellerin bir kısmı Next.js görsel optimizasyon rotası üzerinden, CSS arka plan görselleri ise tarayıcıdan doğrudan harici kaynağa istek oluşturabilir. Hangi isteğin hangi yoldan gerçekleştiği canlı ağ panelinde kontrol edilmelidir.

### Tarayıcı depolaması ve çerezler

- `src/lib/property-preview-storage.ts`, yönetim portföy önizlemeleri için IndexedDB ve hafif metadata yedeği olarak localStorage kullanır.
- `src/app/portfoy/oncesleme/[id]/PropertyPreviewClient.tsx`, eski önizleme kayıtları için sessionStorage uyumluluk okuması içerir.
- Bunlar tarayıcı depolama API'leridir; HTTP çerezi olarak adlandırılmamalıdır. Önizleme verileri merkezi bir veri tabanına veya ortak sunucu depolamasına gönderilmez.
- İncelenen `package.json` dosyasında bir analitik, reklam veya çerez yönetim paketi bulunmuyor. `src/app/layout.tsx` içinde de açıkça eklenmiş bir üçüncü taraf takip betiği görülmüyor. Bu sınırlı kaynak incelemesi, tüm canlı yanıt başlıklarında veya barındırma/CDN katmanında çerez bulunmadığını kanıtlamaz.
- Uygulamada çerezlerin ve benzer teknolojilerin gerçekten çalışıp çalışmadığı; yeni/geri dönen ziyaretçi senaryolarında, temiz tarayıcı profiliyle, canlı alan adında DevTools Network ve Application/Storage panelleri üzerinden kontrol edilmelidir. `Set-Cookie` yanıtları, birinci/üçüncü taraf çerezleri, localStorage, sessionStorage ve IndexedDB ayrı ayrı kaydedilmelidir.

### Bu aşamadaki sonuç

Statik kod incelemesinde açıkça görülen harita, font, görsel ve tarayıcı depolama akışları yukarıda listelenmiştir. **Henüz yapılmamış işler:** Canlı sitenin tam ağ kaydı; gerçek çerez adları/süreleri/sağlayıcıları; CDN ve barındırma günlükleri; üçüncü taraf isteklerinin tarayıcıya mı yoksa sunucu görsel optimizasyonuna mı gittiği; tüm sayfaların farklı kullanıcı/izin durumlarındaki davranışları. Bunlar doğrulanmadan kesin çerez envanteri veya yurt dışı aktarım listesi tamamlandı denmemelidir.

## 8. Çerezler ve harita hizmetleri için resmî teknik/hukuki kaynaklar

- KVKK — [Çerez Uygulamaları Hakkında Rehber](https://www.kvkk.gov.tr/SharedFolderServer/CMSFiles/fb193dbb-b159-4221-8a7b-3addc083d33f.pdf): çerez bazında amaç, süre, taraf, işleme şartı ve aydınlatma değerlendirmesi.
- KVKK — [23/12/2022 tarihli ve 2022/1358 sayılı Kurul karar özeti](https://www.kvkk.gov.tr/Icerik/7595/2022-1358): zorunlu çerezler ile zorunlu olmayan işlevsel, analitik ve reklam çerezleri arasındaki değerlendirme.
- OpenStreetMap Foundation — [Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/): standart kutucuk hizmetinin atıf, Referer, önbellekleme, kapasite ve gizlilik koşulları.
- Overpass API — [Public instances / Commons](https://dev.overpass-api.de/overpass-doc/en/preface/commons.html): paylaşımlı açık örneklerin kapasite ve aşırı kullanım ilkeleri.


## 9. Harita ve üçüncü taraf istekleri için karar notu — 28 Aralık 2026

Bu bölüm, kaynak kodu üzerinden doğrulanan isteklerin hangi koşulda oluştuğunu daha açık hale getirir. Canlı tarayıcı ağ kaydı yapılmadan çerez adı, sağlayıcı log kapsamı veya kesin yurt dışı aktarım sonucu çıkarılamaz.

| Akış | İstek ne zaman oluşur? | Koda göre gönderilen/verilen bilgi |
|---|---|---|
| OpenStreetMap kutucukları | Harita bileşeni görüntülendiğinde harita alanını çizmek için | Harita kutucuğu isteği ve standart HTTP istek bilgileri; seçilen mülk koordinatının kutucuk sunucusuna ayrıca gönderildiği bu kod incelemesinde doğrulanmadı. |
| Overpass — `/harita` | Ziyaretçi konum seçip “Yakın çevreyi getir” düğmesine bastığında | Seçilen enlem-boylam, yarıçap ve yakın çevre kategorilerini içeren Overpass sorgusu. |
| Overpass — yönetim önizlemesi | Koordinatı olan bir portföy önizlemesi açıldığında ve yarıçap değiştiğinde | Önizleme kaydındaki enlem-boylam, yarıçap ve aynı yakın çevre sorgusu; istek otomatik başlatılır. |
| Google Fonts | Stil dosyasındaki CSS içe aktarımı nedeniyle sayfa stilleri yüklenirken | Tarayıcı Google Fonts CSS/font kaynaklarına istek yapar; gerçek font dosyası alan adları canlı Network kaydında doğrulanmalıdır. |
| Unsplash/Pexels ve belediye görselleri | İlgili sayfa veya görsel yüklendiğinde | Görsel URL'sine yönelik istek; Next Image optimizasyon rotası ve CSS arka planı kullanımı birbirinden ayrılmalıdır. |

### Çerez bildirimi ve izin arayüzü hakkında karar

- Kaynak kodu taramasında uygulamaya eklenmiş bir analitik/reklam etiketi veya çerez yönetim paketi görülmedi.
- Yönetim önizleme akışındaki localStorage, IndexedDB ve sessionStorage kullanımları çerez değildir; bunlar tarayıcı depolama mekanizmalarıdır.
- Bu bulgular, canlı barındırma/CDN katmanında hiç çerez olmadığı veya üçüncü taraf isteklerinin hiçbir teknik veri işlemediği anlamına gelmez.
- Bu nedenle henüz belirli çerez kategorileri veya süreleri varmış gibi gösteren bir izin penceresi eklenmemelidir. Önce canlı alan adında temiz tarayıcı profiliyle Network, Application/Storage ve yanıt başlıkları incelenmeli; her teknoloji amacı, zorunluluğu, sağlayıcısı ve süresiyle sınıflandırılmalıdır.
- Zorunlu olmayan çerez veya benzer teknolojiler tespit edilirse, devreye alınmadan önce uygun hukuki değerlendirme ve tercih yönetimi tasarlanmalıdır. “Tümünü kabul et” görünümü, henüz envanteri çıkarılmamış teknolojilerin kullanımı için gerekçe oluşturmaz.

### Üretim öncesi teknik kararlar

1. Harita kutucukları ve Overpass açık örnekleri için kullanım koşulları, kapasite ve alternatif hizmet değerlendirmesi tamamlanmalı.
2. Harita yakın çevre sorgusunda mülk koordinatının üçüncü taraf hizmete iletildiği kullanıcıya açıkça anlatılmalı; yönetim önizlemesindeki otomatik sorgu da ayrıca gözden geçirilmeli.
3. Google Fonts'un tarayıcıdan üçüncü tarafa doğrudan istek oluşturmasını azaltmak için fontların lisansları doğrulanarak kendi alan adımızdan sunulması seçeneği değerlendirilmeli. Bu değişiklik yapılmış değildir.
4. Canlı ağ kaydı, gerçek hosting/CDN yapılandırması ve sağlayıcı sözleşmeleri görülmeden nihai çerez/aktarım envanteri tamamlandı kabul edilmemeli.

**Sonuç:** Şu aşamada yeni bir çerez banner'ı veya açık rıza kutusu eklenmedi. Bu bilinçli bir kapsam kararıdır; önce gerçek teknolojileri ve veri akışlarını doğrulamak gerekir.
