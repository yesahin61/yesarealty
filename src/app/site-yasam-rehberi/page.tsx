import { createSiteMetadata } from "@/lib/site-metadata";
import SiteLifeGuide from "./SiteLifeGuide";

export const metadata = createSiteMetadata({
  title: "Site ve Yaşam Rehberi | YESA Realty",
  description: "Aidat, site yönetimi, bina özellikleri, ortak alanlar, güvenlik ve konut inceleme başlıklarında gayrimenkul kararınıza yardımcı rehber.",
  canonicalPath: "/site-yasam-rehberi",
});

export default function SiteLifeGuidePage() {
  return <SiteLifeGuide />;
}
