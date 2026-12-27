export type District = {
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  image: string;
  sourceLabel: string;
  sourceUrl: string;
  livingTitle: string;
  livingText: string;
  neighborhoods: string[];
};

export const districts: District[] = [
  {
    slug: "ortahisar",
    name: "Ortahisar",
    eyebrow: "TRABZON'UN MERKEZİ",
    shortDescription: "Trabzon'un merkez ilçesi; tarihî kent dokusu, ticaret ve şehir yaşamıyla öne çıkar.",
    description: "Ortahisar, Trabzon'un merkez ilçesidir. Tarihî kent dokusu, ticaret alanları, kamu hizmetleri ve sahil çevresindeki yaşam ilçenin farklı parçalarını oluşturur. Gayrimenkul araştırmasında mahalle, sokak, ulaşım bağlantısı ve binanın özellikleri birlikte değerlendirilmelidir.",
    highlights: ["Trabzon'un merkez ilçesi", "Tarihî ve kültürel kent dokusu", "Şehir hizmetleri ve sahil çevresi"],
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85",
    sourceLabel: "Trabzon İl Kültür ve Turizm Müdürlüğü",
    sourceUrl: "https://trabzon.ktb.gov.tr/",
    neighborhoods: ["Çukurçayır", "Pelitli", "2 Nolu Beşirli", "Üniversite", "3 Nolu Erdoğdu", "2 Nolu Erdoğdu", "Aydınlıkevler", "Soğuksu", "Bahçecik", "İnönü", "1 Nolu Beşirli", "Yeşiltepe", "Boztepe", "Fatih", "Toklu", "1 Nolu Erdoğdu", "Karşıyaka", "Yenicuma", "Yalıncak", "Konaklar", "Kalkınma", "Kaymaklı", "Gazipaşa", "2 Nolu Bostancı", "Çağlayan", "Cumhuriyet", "Yalı", "Değirmendere", "Hızırbey", "Akyazı"],
    livingTitle: "Ortahisar'da yaşamı yakından tanıyın.",
    livingText: "Ortahisar geniş ve farklı karakterde mahallelerden oluşur. Bir konut veya iş yeri incelenirken toplu taşıma, sağlık ve eğitim kuruluşları, alışveriş noktaları ve günlük ulaşım güzergâhı ilgili adres özelinde kontrol edilmelidir."
  },
  {
    slug: "akcaabat",
    name: "Akçaabat",
    eyebrow: "SAHİL VE SOSYAL YAŞAM",
    shortDescription: "Sahil hattı, doğal liman özelliği, pazar kültürü ve sosyal yaşamıyla öne çıkar.",
    description: "Akçaabat, Trabzon'un batısında yer alan bir sahil ilçesidir. Akçaabat Belediyesi'nin tanıtımında doğal liman özelliği, ulaşım kavşağı konumu, salı pazarı ve sahil dolgu alanındaki park ve dinlenme alanları öne çıkar. Sahil hattı ile iç mahallelerin konum ve ulaşım koşulları ayrı ayrı değerlendirilmelidir.",
    highlights: ["Doğal liman özelliği", "Salı pazarı ve yerel ticaret", "Sahil parkları ve dinlenme alanları"],
    image: "https://www.akcaabat.bel.tr/uploads/TurizmRehberi/10/dji-0120.jpg",
    sourceLabel: "Akçaabat Belediyesi – Turizm Rehberi",
    sourceUrl: "https://www.akcaabat.bel.tr/turizm-rehberi-detay.aspx?id=10",
    neighborhoods: ["Söğütlü", "Yaylacık", "Yıldızlı", "Dürbinar", "Orta", "Yeni", "Kavaklı", "Darıca", "Nefsipulathane", "Mersin", "Çolaklı", "Sarıtaş", "Akçakale"],
    livingTitle: "Akçaabat'ta yaşamı yakından tanıyın.",
    livingText: "Akçaabat'ta sahil çevresi ve iç kesimlerdeki mahallelerin günlük yaşam özellikleri farklılaşabilir. Bir mülkü değerlendirirken mahalle konumu, yola erişim, eğim, toplu taşıma ve günlük ihtiyaç noktaları birlikte incelenmelidir."
  },
  {
    slug: "yomra",
    name: "Yomra",
    eyebrow: "DOĞU SAHİL HATTI",
    shortDescription: "Trabzon'un doğusunda, Karadeniz kıyısında konumlanan sahil ilçesidir.",
    description: "Yomra, Trabzon'un doğusunda Karadeniz kıyısında yer alır. İlçenin kıyı kesimi ile güneye doğru yükselen iç kesimleri arasında arazi yapısı bakımından farklılıklar bulunur. Bu nedenle gayrimenkul araştırmasında kuş uçuşu mesafenin yanında gerçek yol, eğim ve ulaşım koşulları da dikkate alınmalıdır.",
    highlights: ["Karadeniz kıyısında konum", "Kıyı ve iç kesimlerde farklı arazi yapısı", "Mahalleye göre değişen ulaşım koşulları"],
    image: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1800&q=85",
    sourceLabel: "Yomra Belediyesi",
    sourceUrl: "https://yomra.bel.tr/",
    neighborhoods: ["Kaşüstü", "Sancak"],
    livingTitle: "Yomra'da yaşamı yakından tanıyın.",
    livingText: "Yomra'da kıyı yerleşimleri ve iç kesimlerdeki mahalleler farklı konum özellikleri taşır. İlan incelemesinde bina ve parsel özellikleriyle birlikte erişim yolu, eğim ve çevredeki günlük hizmetler adres bazında değerlendirilmelidir."
  },
  {
    slug: "carsibasi",
    name: "Çarşıbaşı",
    eyebrow: "BATI SAHİLİNDE BİR YAŞAM",
    shortDescription: "Trabzon'un batısında, Karadeniz kıyısında yer alan sahil ilçesidir.",
    description: "Çarşıbaşı, Trabzon'un batısında ve Trabzon–Giresun sahil yolu üzerinde konumlanır. İlçenin kıyı alanları ile iç kesimlerindeki eğimli arazi yapısı gayrimenkul seçimini etkileyebilecek başlıca coğrafi unsurlardandır.",
    highlights: ["Karadeniz kıyısında konum", "Trabzon–Giresun sahil yolu bağlantısı", "Kıyı ve iç kesimlerde farklı arazi yapısı"],
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=85",
    sourceLabel: "Çarşıbaşı Kaymakamlığı",
    sourceUrl: "https://www.carsibasi.gov.tr/",
    neighborhoods: ["Merkez", "Yavuz", "Büyükdere"],
    livingTitle: "Çarşıbaşı'nda yaşamı yakından tanıyın.",
    livingText: "Çarşıbaşı'nda konum değerlendirmesi yapılırken kıyı ve iç kesimlerin arazi özellikleri, ana yola erişim ve günlük ihtiyaç noktalarına ulaşım birlikte incelenmelidir."
  },
  {
    slug: "vakfikebir",
    name: "Vakfıkebir",
    eyebrow: "BÜYÜKLİMAN'IN YAŞAM KÜLTÜRÜ",
    shortDescription: "Karadeniz kıyısındaki konumu ve Büyükliman adıyla anılan kimliğiyle tanınır.",
    description: "Vakfıkebir, Trabzon'un batısında Karadeniz kıyısında yer alır. İlçe merkezinden Samsun–Trabzon–Rize kara yolu geçer. Kıyı kesimi ile güneye doğru yükselen iç kesimler arasında coğrafi farklılıklar bulunur.",
    highlights: ["Karadeniz kıyısında konum", "Samsun–Trabzon–Rize kara yolu", "Büyükliman adıyla bilinen tarihî kimlik"],
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
    sourceLabel: "Vakfıkebir Kaymakamlığı",
    sourceUrl: "https://vakfikebir.gov.tr/",
    neighborhoods: ["Kemaliye", "Çarşı", "Hürriyet"],
    livingTitle: "Vakfıkebir'de yaşamı yakından tanıyın.",
    livingText: "Vakfıkebir'de bir gayrimenkulü değerlendirirken ilçe merkezine, ana ulaşım aksına, mahalle içi yollara ve günlük hizmet noktalarına erişim ayrı ayrı kontrol edilmelidir."
  },
  {
    slug: "besikduzu",
    name: "Beşikdüzü",
    eyebrow: "TRABZON'UN BATI YAKASI",
    shortDescription: "Trabzon'un batısında, Karadeniz kıyısında yer alan ilçedir.",
    description: "Beşikdüzü, Trabzon'un batısında Karadeniz kıyısında yer alır. İlçe merkezinin daha düz, iç kesimlerin ise daha engebeli ve eğimli olduğu coğrafi yapı, konut ve arsa araştırmalarında konumun ayrıca incelenmesini önemli kılar.",
    highlights: ["Karadeniz kıyısında konum", "Daha düz ilçe merkezi", "İç kesimlerde engebeli arazi"],
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=85",
    sourceLabel: "Beşikdüzü Kaymakamlığı",
    sourceUrl: "https://www.besikduzu.gov.tr/",
    neighborhoods: ["Fatih", "Cumhuriyet", "Vardallı", "Anbarlı"],
    livingTitle: "Beşikdüzü'nde yaşamı yakından tanıyın.",
    livingText: "Beşikdüzü'nde mülk seçerken merkez ve iç kesimlerin arazi yapısı, binanın/parselin konumu ve günlük ulaşım bağlantıları birlikte ele alınmalıdır."
  }
];
