import { Suspense } from "react";
import { createSiteMetadata } from "@/lib/site-metadata";
import SellPropertyForm from "../../components/SellPropertyForm";

export const metadata = createSiteMetadata({
  title: "Mülkümü Satmak İstiyorum | YESA Realty",
  description: "Trabzon’da gayrimenkulünüzü satmak veya kiralamak için YESA Realty ile doğru başlangıcı yapın.",
});

type SellPropertyPageProps = {
  searchParams: Promise<{ district?: string | string[] }>;
};

export default function SellPropertyPage({ searchParams }: SellPropertyPageProps) {
  return (
    <Suspense fallback={<main aria-busy="true"><p>Başvuru formu hazırlanıyor…</p></main>}>
      <SellPropertyPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SellPropertyPageContent({ searchParams }: SellPropertyPageProps) {
  const params = await searchParams;
  const initialDistrict = Array.isArray(params.district) ? params.district[0] : params.district;
  return <SellPropertyForm initialDistrict={initialDistrict} />;
}
