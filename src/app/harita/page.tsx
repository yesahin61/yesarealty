import type { Metadata } from "next";
import MapExperience from "@/components/map/MapExperience";

export const metadata: Metadata = {
  title: "Harita ve Yakın Çevre | YESA Realty",
  description: "Gayrimenkul konumunu seçin; çevresindeki sağlık, eğitim, alışveriş ve ulaşım noktalarını harita üzerinde inceleyin.",
};

export default function MapPage() {
  return <MapExperience />;
}
