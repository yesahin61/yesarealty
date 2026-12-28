import { createSiteMetadata } from "@/lib/site-metadata";
import ValuationRequestForm from "../../components/ValuationRequestForm";

export const metadata = createSiteMetadata({
  title: "Ücretsiz Gayrimenkul Değerlendirme | YESA Realty",
  description: "Trabzon'daki gayrimenkulünüz için konum ve piyasa koşulları dikkate alınarak ücretsiz ön değerlendirme talep edin.",
});

type ValuationPageProps = {
  searchParams: Promise<{ district?: string | string[] }>;
};

export default async function ValuationPage({ searchParams }: ValuationPageProps) {
  const params = await searchParams;
  const initialDistrict = Array.isArray(params.district) ? params.district[0] : params.district;
  return <ValuationRequestForm initialDistrict={initialDistrict} />;
}
