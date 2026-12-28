import { createSiteMetadata } from "@/lib/site-metadata";
import MapExperience from "@/components/map/MapExperience";

export const metadata = createSiteMetadata({
  title: "Harita ve Yakın Çevre | YESA Realty",
  description: "Gayrimenkul konumunu seçin; çevresindeki sağlık, eğitim, alışveriş ve ulaşım noktalarını harita üzerinde inceleyin.",
});

export default function MapPage() {
  return <MapExperience />;
}
