import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { getSiteUrl } from "@/lib/site-url";


const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl ?? undefined,
  title: "YESA Realty | Gayrimenkulde Zarif Bir Yaklaşım",
  description:
    "Trabzon'da gayrimenkul portföyleri, profesyonel danışmanlık ve mülk sahiplerine özel ücretsiz ön değerlendirme.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "YESA Realty",
    title: "YESA Realty | Gayrimenkulde Zarif Bir Yaklaşım",
    description:
      "Trabzon'da gayrimenkul portföyleri, profesyonel danışmanlık ve mülk sahiplerine özel ücretsiz ön değerlendirme.",
  },
  twitter: {
    card: "summary",
    title: "YESA Realty | Gayrimenkulde Zarif Bir Yaklaşım",
    description:
      "Trabzon'da gayrimenkul portföyleri, profesyonel danışmanlık ve mülk sahiplerine özel ücretsiz ön değerlendirme.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
