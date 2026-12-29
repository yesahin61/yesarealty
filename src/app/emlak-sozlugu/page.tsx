import { createSiteMetadata } from "@/lib/site-metadata";
import { getSiteUrl } from "@/lib/site-url";
import { glossaryTerms } from "@/lib/real-estate-glossary";
import GlossaryBrowser from "../../components/GlossaryBrowser";

export const metadata = createSiteMetadata({
  title: "Türkiye Emlak Sözlüğü | YESA Realty",
  description: "Tapu, mülkiyet, imar, arsa, kira, alım-satım ve gayrimenkul yatırımı terimlerini sade Türkçe açıklamalarla öğrenin.",
  canonicalPath: "/emlak-sozlugu",
});

export default function RealEstateGlossaryPage() {
  const siteUrl = getSiteUrl();
  const glossaryUrl = siteUrl
    ? new URL("/emlak-sozlugu", siteUrl).toString()
    : undefined;
  const glossaryId = glossaryUrl ? `${glossaryUrl}#terim-seti` : undefined;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": glossaryId,
    name: "Türkiye Emlak Sözlüğü",
    description:
      "Tapu, mülkiyet, imar, arsa, konut, kiralama, alım-satım ve gayrimenkul yatırımı kavramlarını açıklayan Türkçe sözlük.",
    ...(glossaryUrl ? { url: glossaryUrl } : {}),
    hasDefinedTerm: glossaryTerms.map((term) => ({
      "@type": "DefinedTerm",
      name: term.term,
      description: term.summary,
      ...(glossaryId ? { inDefinedTermSet: { "@id": glossaryId } } : {}),
      ...(siteUrl
        ? {
            url: new URL(
              `/emlak-sozlugu/${term.slug}`,
              siteUrl,
            ).toString(),
          }
        : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <GlossaryBrowser />
    </>
  );
}
