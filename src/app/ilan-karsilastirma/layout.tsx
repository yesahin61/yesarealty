import { createSiteMetadata } from "@/lib/site-metadata";

export const metadata = createSiteMetadata({
  title: "Gayrimenkul İlan Karşılaştırma | YESA Realty",
  description: "İki veya üç gayrimenkul seçeneğini fiyat, konum, alan ve özelliklerine göre yan yana karşılaştırın. Hesaplama cihazınızda yapılır.",
});

export default function ListingComparisonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
