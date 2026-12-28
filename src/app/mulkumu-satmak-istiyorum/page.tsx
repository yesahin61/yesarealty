import { createSiteMetadata } from "@/lib/site-metadata";
import SellPropertyForm from "../../components/SellPropertyForm";

export const metadata = createSiteMetadata({
  title: "Mülkümü Satmak İstiyorum | YESA Realty",
  description: "Trabzon’da gayrimenkulünüzü satmak veya kiralamak için YESA Realty ile doğru başlangıcı yapın.",
});

export default function SellPropertyPage() {
  return <SellPropertyForm />;
}
