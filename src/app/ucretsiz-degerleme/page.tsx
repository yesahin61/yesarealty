import type { Metadata } from "next";
import ValuationRequestForm from "../../components/ValuationRequestForm";

export const metadata: Metadata = {
  title: "Ücretsiz Gayrimenkul Değerlendirme | YESA Realty",
  description:
    "Trabzon'daki gayrimenkulünüz için konum ve piyasa koşulları dikkate alınarak ücretsiz ön değerlendirme talep edin.",
};

export default function ValuationPage() {
  return <ValuationRequestForm />;
}
