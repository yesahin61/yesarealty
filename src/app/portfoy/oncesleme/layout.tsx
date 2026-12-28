import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portföy Ön İzleme | YESA Realty",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PortfolioPreviewLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
