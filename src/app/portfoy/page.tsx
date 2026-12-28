import { Suspense } from "react";
import { createSiteMetadata } from "@/lib/site-metadata";

export const metadata = createSiteMetadata({
  title: "Trabzon Gayrimenkul Portföyü | YESA Realty",
  description:
    "YESA Realty portföy kataloğunda Trabzon için konut, müstakil yaşam, arsa ve ticari gayrimenkul sunumlarını inceleyin. Örnek tasarımlar ile gerçek ilanları birbirinden ayıran açık bilgiler ve mülk arama seçenekleri.",
  canonicalPath: "/portfoy",
});
import PortfolioCatalogClient from "./PortfolioCatalogClient";

type SearchValue = string | string[] | undefined;

type PortfolioSearchParams = {
  operation?: SearchValue;
  category?: SearchValue;
  district?: SearchValue;
};

type PortfolioPageProps = {
  searchParams: Promise<PortfolioSearchParams>;
};

function firstSearchValue(value: SearchValue): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default function PortfolioPage({ searchParams }: PortfolioPageProps) {
  return (
    <Suspense
      fallback={
        <main className="portfolio-catalogue" aria-busy="true">
          <section className="portfolio-catalogue-hero">
            <div className="portfolio-catalogue-hero-image" aria-hidden="true" />
            <div className="portfolio-catalogue-hero-shade" aria-hidden="true" />
            <div className="portfolio-catalogue-hero-inner">
              <p className="portfolio-catalogue-eyebrow">YESA REALTY · TRABZON</p>
              <h1>Portföyümüz<br /><em>hazırlanıyor.</em></h1>
              <p role="status" aria-live="polite">Portföy bilgileri yükleniyor…</p>
            </div>
          </section>
        </main>
      }
    >
      <PortfolioSearchContent searchParams={searchParams} />
    </Suspense>
  );
}

async function PortfolioSearchContent({
  searchParams,
}: PortfolioPageProps) {
  const params = await searchParams;

  return (
    <PortfolioCatalogClient
      initialOperation={firstSearchValue(params.operation)}
      initialCategory={firstSearchValue(params.category)}
      initialDistrict={firstSearchValue(params.district)}
    />
  );
}
