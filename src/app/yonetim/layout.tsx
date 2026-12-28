import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yönetim Paneli Ön İzlemesi | YESA Realty",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPreviewLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
