import { createSiteMetadata } from "@/lib/site-metadata";
import { districts } from "../bolgeler/districts";
import NeighborhoodDirectory from "./NeighborhoodDirectory";

export const metadata = createSiteMetadata({
  title: "Trabzon Mahalle Rehberi | YESA Realty",
  description: "Ortahisar, Akçaabat, Yomra, Çarşıbaşı, Vakfıkebir ve Beşikdüzü mahallelerini arayın ve YESA Realty çalışma bölgelerini keşfedin.",
  canonicalPath: "/mahalle-rehberi",
});

export default function NeighborhoodGuidePage() {
  return <NeighborhoodDirectory districts={districts} />;
}
