import Image from "next/image";
import type { Metadata } from "next";
import { createSiteMetadata } from "@/lib/site-metadata";
import { getSiteUrl } from "@/lib/site-url";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getGlossaryTerm,
  getRelatedTerms,
  glossarySources,
  glossaryTerms,
} from "../../../lib/real-estate-glossary";
import styles from "./GlossaryTerm.module.css";

export const instant = false;

type PageProps = {
  params: Promise<{ slug: string }>;
};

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

export function generateStaticParams() {
  return glossaryTerms.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getGlossaryTerm(slug);

  if (!item) {
    return {
      title: "Terim bulunamadı | Türkiye Emlak Sözlüğü",
      robots: { index: false, follow: false },
    };
  }

  return createSiteMetadata({
    title: item.term + " Nedir? | Türkiye Emlak Sözlüğü – YESA Realty",
    description: item.summary,
    canonicalPath: `/emlak-sozlugu/${item.slug}`,
    type: "article",
  });
}

export default async function GlossaryTermPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getGlossaryTerm(slug);

  if (!item) notFound();

  const siteUrl = getSiteUrl();
  const glossaryUrl = siteUrl
    ? new URL("/emlak-sozlugu", siteUrl).toString()
    : undefined;
  const termUrl = siteUrl
    ? new URL(`/emlak-sozlugu/${item.slug}`, siteUrl).toString()
    : undefined;
  const glossaryId = glossaryUrl ? `${glossaryUrl}#terim-seti` : undefined;

  const termStructuredData = {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: item.term,
    description: item.summary,
    termCode: item.slug,
    ...(termUrl ? { url: termUrl } : {}),
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: "Türkiye Emlak Sözlüğü",
      ...(glossaryId ? { "@id": glossaryId } : {}),
      ...(glossaryUrl ? { url: glossaryUrl } : {}),
    },
  };

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana sayfa",
        ...(siteUrl ? { item: new URL("/", siteUrl).toString() } : {}),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Türkiye Emlak Sözlüğü",
        ...(glossaryUrl ? { item: glossaryUrl } : {}),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.term,
        ...(termUrl ? { item: termUrl } : {}),
      },
    ],
  };

  const relatedTerms = getRelatedTerms(item);
  const sources = item.sources.map((key) => ({
    key,
    ...glossarySources[key],
  }));
  const initialLetter = item.term.slice(0, 1).toLocaleUpperCase("tr-TR");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(termStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      {siteUrl ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbStructuredData).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <main className={styles.page}>
        <header className={styles.header}>
          <Brand />
          <nav aria-label="Ana menü">
            <Link href="/">Ana Sayfa</Link>
            <Link href="/portfoy">Portföyümüz</Link>
            <Link href="/bolgeler">Bölge Rehberi</Link>
          </nav>
          <Link className={styles.headerCta} href="/emlak-sozlugu">
            Sözlüğe dön <Arrow />
          </Link>
        </header>
  
        <div className={styles.breadcrumb}>
          <Link href="/">Ana sayfa</Link>
          <span>/</span>
          <Link href="/emlak-sozlugu">Türkiye Emlak Sözlüğü</Link>
          <span>/</span>
          <strong>{item.term}</strong>
        </div>
  
        <section className={styles.hero}>
          <div className={styles.heroIndex}>
            <span>{initialLetter}</span>
            <i />
            <small>{item.category.toLocaleUpperCase("tr-TR")}</small>
          </div>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>TÜRKİYE EMLAK SÖZLÜĞÜ <i /> {item.category.toLocaleUpperCase("tr-TR")}</p>
            <h1>{item.term}<br /><em>nedir?</em></h1>
            <p>{item.summary}</p>
          </div>
        </section>
  
        <div className={styles.contentLayout}>
          <article className={styles.article}>
            <section className={styles.definition}>
              <p className={styles.sectionLabel}>KAVRAMIN AÇIKLAMASI</p>
              <h2>{item.term} ne anlama gelir?</h2>
              <p>{item.explanation}</p>
            </section>
  
            <section className={styles.practical}>
              <p className={styles.sectionLabel}>NELERE DİKKAT EDİLMELİ?</p>
              <h2>İşlem öncesinde <em>kontrol edin.</em></h2>
              <ul>
                {item.practicalNotes.map((note, index) => (
                  <li key={note}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{note}</p>
                  </li>
                ))}
              </ul>
            </section>
  
            <section className={styles.sources}>
              <p className={styles.sectionLabel}>RESMÎ MEVZUAT VE BAŞVURU KAYNAKLARI</p>
              <h2>Bilgiyi <em>kaynağından inceleyin.</em></h2>
              <div className={styles.sourceList}>
                {sources.map((source) => (
                  <a href={source.url} target="_blank" rel="noreferrer" key={source.key}>
                    <span>{source.label}</span>
                    <Arrow />
                  </a>
                ))}
              </div>
            </section>
          </article>
  
          <aside className={styles.aside}>
            <div className={styles.asideCard}>
              <p className={styles.eyebrow}>SÖZLÜKTEKİ YERİ</p>
              <span className={styles.category}>{item.category}</span>
              <p className={styles.asideText}>
                Bu kavram, Türkiye’de gayrimenkul işlemlerinde kullanılan terimler
                arasında yer alır. Uygulamadaki sonucu taşınmazın ve işlemin
                özelliklerine göre değişebilir.
              </p>
              <Link href="/emlak-sozlugu" className={styles.asideLink}>Tüm terimlere dön <Arrow /></Link>
            </div>
            <div className={styles.asideNote}>
              <span>i</span>
              <p>
                Bu açıklama genel bilgilendirme amaçlıdır; hukuki, mali veya teknik
                danışmanlık yerine geçmez. İşlemden önce güncel resmî kayıtları kontrol edin.
              </p>
            </div>
          </aside>
        </div>
  
        {relatedTerms.length > 0 && (
          <section className={styles.related}>
            <div className={styles.relatedHeading}>
              <p className={styles.sectionLabel}>İLGİLİ KAVRAMLAR</p>
              <h2>Birlikte <em>inceleyin.</em></h2>
            </div>
            <div className={styles.relatedGrid}>
              {relatedTerms.map((related) => (
                <Link href={"/emlak-sozlugu/" + related.slug} key={related.slug}>
                  <span>{related.category}</span>
                  <strong>{related.term}</strong>
                  <Arrow />
                </Link>
              ))}
            </div>
          </section>
        )}
  
        <footer className={styles.footer}>
          <Brand />
          <span>GAYRİMENKULDE ÖZENLİ BİR YAKLAŞIM · TRABZON</span>
          <Link href="/emlak-sozlugu">Sözlüğe dön <Arrow /></Link>
        </footer>
      </main>
    </>
  );
}
