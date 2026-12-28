import { createSiteMetadata } from "@/lib/site-metadata";
import GlossaryBrowser from "../../components/GlossaryBrowser";

export const metadata = createSiteMetadata({
  title: "Türkiye Emlak Sözlüğü | YESA Realty",
  description: "Tapu, mülkiyet, imar, arsa, kira, alım-satım ve gayrimenkul yatırımı terimlerini sade Türkçe açıklamalarla öğrenin.",
  canonicalPath: "/emlak-sozlugu",
});

export default function RealEstateGlossaryPage() {
  return <GlossaryBrowser />;
}
