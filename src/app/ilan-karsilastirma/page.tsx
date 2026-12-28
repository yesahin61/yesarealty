import { createSiteMetadata } from "@/lib/site-metadata";
import ListingComparisonClient from "./ListingComparisonClient";

export const metadata = createSiteMetadata({
  title: "Gayrimenkul İlan Karşılaştırma Aracı | YESA Realty",
  description: "Trabzon'da ilgilendiğiniz iki veya üç gayrimenkulü fiyat, alan, oda sayısı, bina yaşı ve özelliklerine göre yan yana karşılaştırın.",
  canonicalPath: "/ilan-karsilastirma",
});

export default function ListingComparisonPage() {
  return <ListingComparisonClient />;
}
