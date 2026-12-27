import type { Metadata } from "next";
import SellPropertyForm from "../../components/SellPropertyForm";

export const metadata: Metadata = {
  title: "Mülkümü Satmak İstiyorum | YESA Realty",
  description: "Trabzon’da gayrimenkulünüzü satmak veya kiralamak için YESA Realty ile doğru başlangıcı yapın.",
};

export default function SellPropertyPage() {
  return <SellPropertyForm />;
}
