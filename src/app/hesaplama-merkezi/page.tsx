import { createSiteMetadata } from "@/lib/site-metadata";
import CalculatorCenter from "./CalculatorCenter";

export const metadata = createSiteMetadata({
  title: "Ücretsiz Gayrimenkul Hesaplama Merkezi | YESA Realty",
  description: "Konut kredisi, tapu harcı, kira getirisi, kira artışı ve emlak komisyonu hesaplama araçları.",
  canonicalPath: "/hesaplama-merkezi",
});

export default function HesaplamaMerkeziPage() {
  return <CalculatorCenter />;
}
