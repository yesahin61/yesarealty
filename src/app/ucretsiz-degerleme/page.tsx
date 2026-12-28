import { Suspense } from "react";
import { createSiteMetadata } from "@/lib/site-metadata";
import ValuationRequestForm from "../../components/ValuationRequestForm";

export const metadata = createSiteMetadata({
  title: "Ücretsiz Gayrimenkul Değerlendirme | YESA Realty",
  description: "Trabzon'daki gayrimenkulünüz için konum ve piyasa koşulları dikkate alınarak ücretsiz ön değerlendirme talep edin.",
  canonicalPath: "/ucretsiz-degerleme",
});

type ValuationPageProps = {
  searchParams: Promise<{ district?: string | string[] }>;
};

export default function ValuationPage({ searchParams }: ValuationPageProps) {
  return (
    <Suspense fallback={<main aria-busy="true"><p>Değerleme formu hazırlanıyor…</p></main>}>
      <ValuationPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ValuationPageContent({ searchParams }: ValuationPageProps) {
  const params = await searchParams;
  const initialDistrict = Array.isArray(params.district) ? params.district[0] : params.district;
  return <ValuationRequestForm initialDistrict={initialDistrict} />;
}
