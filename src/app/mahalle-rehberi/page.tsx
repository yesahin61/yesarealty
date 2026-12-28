import type { Metadata } from "next";
import { districts } from "../bolgeler/districts";
import NeighborhoodDirectory from "./NeighborhoodDirectory";

export const metadata: Metadata = {
  title: "Trabzon Mahalle Rehberi | YESA Realty",
  description:
    "Ortahisar, Akçaabat, Yomra, Çarşıbaşı, Vakfıkebir ve Beşikdüzü mahallelerini arayın ve YESA Realty çalışma bölgelerini keşfedin.",
};

export default function NeighborhoodGuidePage() {
  return <NeighborhoodDirectory districts={districts} />;
}
