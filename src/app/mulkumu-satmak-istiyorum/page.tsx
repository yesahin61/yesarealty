import { Suspense } from "react";
import { createSiteMetadata } from "@/lib/site-metadata";
import SellPropertyForm from "../../components/SellPropertyForm";

export const metadata = createSiteMetadata({
  title: "Trabzon’da Mülk Satışı ve Kiralama | YESA Realty",
  description: "Trabzon’da daire, villa, arsa veya iş yerinizi satmak ya da kiralamak için YESA Realty ile tanışın. Mülkünüzün konumunu ve özelliklerini birlikte değerlendirelim.",
  canonicalPath: "/mulkumu-satmak-istiyorum",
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
