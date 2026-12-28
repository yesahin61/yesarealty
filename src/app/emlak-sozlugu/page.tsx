import type { Metadata } from "next";
import GlossaryBrowser from "../../components/GlossaryBrowser";

export const metadata: Metadata = {
  title: "Türkiye Emlak Sözlüğü | YESA Realty",
  description:
    "Tapu, mülkiyet, imar, arsa, kira, alım-satım ve gayrimenkul yatırımı terimlerini sade Türkçe açıklamalarla öğrenin.",
};

export default function RealEstateGlossaryPage() {
  return <GlossaryBrowser />;
}
