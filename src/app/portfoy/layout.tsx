import { createSiteMetadata } from "@/lib/site-metadata";

export const metadata = createSiteMetadata({
  title: "Trabzon Gayrimenkul Portföyü | YESA Realty",
  description: "Trabzon'da konut, müstakil yaşam ve arsa alanlarındaki portföy sunum yaklaşımımızı keşfedin. Satış veya kiralama danışmanlığı için YESA Realty'ye ulaşın.",
});

export default function PortfolioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
