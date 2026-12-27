import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";


export const metadata: Metadata = {
  title: "YESA Realty | Gayrimenkulde Zarif Bir Yaklaşım",
  description:
    "Trabzon'da seçkin gayrimenkul portföyleri, profesyonel danışmanlık ve mülk sahiplerine özel ücretsiz ön değerlendirme.",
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
