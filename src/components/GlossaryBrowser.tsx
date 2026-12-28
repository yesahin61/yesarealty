"use client";

import Image from "next/image";

import Link from "next/link";
import { useMemo, useState } from "react";
import { glossaryTerms, type GlossaryCategory } from "../lib/real-estate-glossary";
import styles from "./GlossaryBrowser.module.css";

const alphabet = [
  "A", "B", "C", "Ç", "D", "E", "F", "G", "Ğ", "H", "I", "İ", "J",
  "K", "L", "M", "N", "O", "Ö", "P", "R", "S", "Ş", "T", "U", "Ü",
  "V", "Y", "Z",
];

const categories: GlossaryCategory[] = [
  "Tapu ve Mülkiyet",
  "Konut ve Yapı",
  "Arsa ve İmar",
  "Kiralama",
  "Alım-Satım ve Hukuk",
  "Yatırım ve Değerleme",
];

function getLetter(term: string) {
  return term.slice(0, 1).toLocaleUpperCase("tr-TR");
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  );
}

function Brand() {
  return (
    <Link href="/" className={styles.brand} aria-label="YESA Realty ana sayfa">
      <Image src="/yesa-logo-petrol.png" alt="" width={64} height={64} />
      <span>YESA <small>REALTY</small></span>
    </Link>
  );
}

export default function GlossaryBrowser() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<GlossaryCategory | "Tümü">("Tümü");
  const [letter, setLetter] = useState("Tümü");

  const availableLetters = useMemo(
    () => new Set(glossaryTerms.map((item) => getLetter(item.term))),
    [],
  );

  const filteredTerms = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("tr-TR");
    return glossaryTerms
      .filter((item) => {
        const matchesCategory = category === "Tümü" || item.category === category;
        const matchesLetter = letter === "Tümü" || getLetter(item.term) === letter;
        const searchable = [
          item.term,
          item.summary,
          item.explanation,
          item.category,
        ].join(" ").toLocaleLowerCase("tr-TR");
        const matchesQuery = !normalized || searchable.includes(normalized);
        return matchesCategory && matchesLetter && matchesQuery;
      })
      .sort((a, b) => a.term.localeCompare(b.term, "tr-TR"));
  }, [category, letter, query]);

  const groupedTerms = useMemo(() => {
    const groups = new Map<string, typeof filteredTerms>();
    for (const item of filteredTerms) {
      const currentLetter = getLetter(item.term);
      const group = groups.get(currentLetter) ?? [];
      groups.set(currentLetter, [...group, item]);
    }
    return [...groups.entries()];
  }, [filteredTerms]);

  function resetFilters() {
    setQuery("");
    setCategory("Tümü");
    setLetter("Tümü");
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Brand />
        <nav aria-label="Ana menü">
          <Link href="/">Ana Sayfa</Link>
          <Link href="/portfoy">Portföyümüz</Link>
          <Link href="/bolgeler">Bölge Rehberi</Link>
        </nav>
        <Link className={styles.headerCta} href="/#iletisim">YESA Realty ile iletişim <Arrow /></Link>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroOrnament} aria-hidden="true" />
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>YESA REALTY <i /> TÜRKİYE GAYRİMENKUL SÖZLÜĞÜ</p>
          <h1>Gayrimenkulün<br /><em>dilini keşfedin.</em></h1>
          <p>
            Tapudan imara, kiralamadan yatırıma kadar gayrimenkul dünyasında
            karşılaşacağınız kavramları sade ve anlaşılır açıklamalarla öğrenin.
          </p>
          <a href="#sozluk" className={styles.heroLink}>Terimleri keşfedin <Arrow /></a>
        </div>
        <div className={styles.heroCaption}>BİLGİ <i /> GÜVEN <i /> DOĞRU KARAR</div>
      </section>

      <section className={styles.intro}>
        <div className={styles.introIndex}>
          <span>01</span><i />
          <small>TERİMLERİ<br />TANIYIN</small>
        </div>
        <div className={styles.introHeading}>
          <p className={styles.eyebrow}>GAYRİMENKUL REHBERİ</p>
          <h2>Doğru bilgi,<br /><em>sağlam kararlar.</em></h2>
        </div>
        <p className={styles.introCopy}>
          Bir mülkü satın alırken, satarken, kiralarken veya yatırım olarak
          değerlendirirken kullanılan kavramları arayın; her terimin kendi
          açıklama sayfasından ayrıntıları inceleyin.
        </p>
      </section>

      <section className={styles.browser} id="sozluk">
        <div className={styles.browserHeading}>
          <div>
            <p className={styles.eyebrow}>SÖZLÜKTE ARA</p>
            <h2>Aradığınız kavramı <em>bulun.</em></h2>
          </div>
          <span className={styles.totalCount}>
            <strong>{filteredTerms.length.toString().padStart(2, "0")}</strong>
            <small>TERİM</small>
          </span>
        </div>

        <div className={styles.controls}>
          <label className={styles.search}>
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setLetter("Tümü");
              }}
              placeholder="Terim, açıklama veya anahtar kelime ara"
              aria-label="Gayrimenkul sözlüğünde ara"
            />
          </label>
          <label className={styles.categorySelect}>
            <span>KATEGORİ</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as GlossaryCategory | "Tümü")}
            >
              <option value="Tümü">Tüm kategoriler</option>
              {categories.map((item) => <option value={item} key={item}>{item}</option>)}
            </select>
          </label>
        </div>

        <div className={styles.alphabetWrap}>
          <span className={styles.alphabetLabel}>HARFE GÖRE</span>
          <div className={styles.alphabet} aria-label="Alfabetik gezinme">
            <button
              type="button"
              className={letter === "Tümü" ? styles.letterActive : ""}
              aria-pressed={letter === "Tümü"}
              onClick={() => setLetter("Tümü")}
            >
              Tümü
            </button>
            {alphabet.map((item) => (
              <button
                type="button"
                key={item}
                disabled={!availableLetters.has(item)}
                className={letter === item ? styles.letterActive : ""}
                aria-pressed={letter === item}
                onClick={() => setLetter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.resultLine}>
          <span>{filteredTerms.length} TERİM LİSTELENİYOR</span>
          <button type="button" onClick={resetFilters}>Filtreleri temizle <span>↺</span></button>
        </div>

        {filteredTerms.length ? (
          <div className={styles.groups}>
            {groupedTerms.map(([groupLetter, items]) => (
              <section className={styles.letterGroup} key={groupLetter}>
                <div className={styles.letterHeading}>
                  <span>{groupLetter}</span>
                  <i />
                  <small>{items.length.toString().padStart(2, "0")} TERİM</small>
                </div>
                <div className={styles.termGrid}>
                  {items.map((item) => (
                    <Link href={"/emlak-sozlugu/" + item.slug} className={styles.termCard} key={item.slug}>
                      <div className={styles.termCardTop}>
                        <span>{item.category}</span>
                        <i><Arrow /></i>
                      </div>
                      <h3>{item.term}</h3>
                      <p>{item.summary}</p>
                      <span className={styles.readMore}>Açıklamayı inceleyin <Arrow /></span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <strong>Aramanızla eşleşen bir terim bulunamadı.</strong>
            <p>Farklı bir kelime deneyebilir veya filtreleri temizleyebilirsiniz.</p>
            <button type="button" onClick={resetFilters}>Tüm terimleri göster</button>
          </div>
        )}
      </section>

      <section className={styles.disclaimer}>
        <span>i</span>
        <div>
          <strong>Bilgilendirme notu</strong>
          <p>
            Bu sözlük genel bilgilendirme amacı taşır; hukuki, mali veya teknik
            danışmanlık yerine geçmez. Mevzuat ve uygulama değişebileceğinden,
            işlem öncesinde güncel resmî kayıtları ve yetkili kurumları kontrol edin.
          </p>
        </div>
      </section>

      <footer className={styles.footer}>
        <Brand />
        <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
        <Link href="/">Ana sayfa <Arrow /></Link>
      </footer>
    </main>
  );
}
