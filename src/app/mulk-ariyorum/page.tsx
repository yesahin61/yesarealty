import type { Metadata } from "next";
import LeadRequestForm from "../../components/LeadRequestForm";

export const metadata: Metadata = {
  title: "Mülk Arıyorum | YESA Realty",
  description: "Aradığınız gayrimenkulün kriterlerini YESA Realty ile paylaşın.",
};

export default function PropertySearchPage() {
  return <LeadRequestForm mode="search" />;
}