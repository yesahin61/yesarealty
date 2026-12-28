import type { Metadata } from "next";
import SiteLifeGuide from "./SiteLifeGuide";

export const metadata: Metadata = {
  title: "Site ve Yaşam Rehberi | YESA Realty",
  description:
    "Aidat, site yönetimi, bina özellikleri, ortak alanlar, güvenlik ve konut inceleme başlıklarında gayrimenkul kararınıza yardımcı rehber.",
};

export default function SiteLifeGuidePage() {
  return <SiteLifeGuide />;
}
