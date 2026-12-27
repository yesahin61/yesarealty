import type { Metadata } from "next";
import PropertySearchForm from "../../components/PropertySearchForm";

export const metadata: Metadata = {
  title: "Mülk Arıyorum | YESA Realty",
  description: "Trabzon'da aradığınız gayrimenkulü bulmak için tercihlerinizi YESA Realty ile paylaşın.",
};

export default function PropertySearchPage() {
  return <PropertySearchForm />;
}
