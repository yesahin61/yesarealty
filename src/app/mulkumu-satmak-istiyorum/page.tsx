import type { Metadata } from "next";
import LeadRequestForm from "../../components/LeadRequestForm";

export const metadata: Metadata = {
  title: "Mülkümü Satmak İstiyorum | YESA Realty",
  description: "Gayrimenkulünüzü satmak veya kiralamak için YESA Realty'ye talep iletin.",
};

export default function SellPropertyPage() {
  return <LeadRequestForm mode="sell" />;
}