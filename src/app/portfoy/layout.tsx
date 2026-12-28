import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gayrimenkul Portföyü | YESA Realty",
  description:
    "YESA Realty gayrimenkul portföyünü konut, müstakil yaşam ve arsa seçenekleriyle keşfedin. Trabzon satılık ve kiralık portföy sunumları.",
};

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
