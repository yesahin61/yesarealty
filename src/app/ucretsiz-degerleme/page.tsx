import { createSiteMetadata } from "@/lib/site-metadata";
import ValuationRequestForm from "../../components/ValuationRequestForm";

export const metadata = createSiteMetadata({
  title: "Ücretsiz Gayrimenkul Değerlendirme | YESA Realty",
  description: "Trabzon'daki gayrimenkulünüz için konum ve piyasa koşulları dikkate alınarak ücretsiz ön değerlendirme talep edin.",
});

export default function ValuationPage() {
  return <ValuationRequestForm />;
}
