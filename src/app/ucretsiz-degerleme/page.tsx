import type { Metadata } from "next";
import LeadRequestForm from "../../components/LeadRequestForm";

export const metadata: Metadata = {
  title: "Ücretsiz Gayrimenkul Değerlendirme | YESA Realty",
  description: "Gayrimenkulünüz için YESA Realty'den ücretsiz ön değerlendirme talep edin.",
};

export default function ValuationPage() {
  return <LeadRequestForm mode="valuation" />;
}