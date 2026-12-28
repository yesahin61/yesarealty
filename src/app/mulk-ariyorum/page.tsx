import { createSiteMetadata } from "@/lib/site-metadata";
import { Suspense } from "react";
import PropertySearchForm from "../../components/PropertySearchForm";

export const metadata = createSiteMetadata({
  title: "Mülk Arıyorum | YESA Realty",
  description: "Trabzon'da aradığınız gayrimenkulü bulmak için tercihlerinizi YESA Realty ile paylaşın.",
  canonicalPath: "/mulk-ariyorum",
});

export default function PropertySearchPage() {
  return (
    <Suspense fallback={<main aria-busy="true"><p>Arama formu hazırlanıyor…</p></main>}>
      <PropertySearchForm />
    </Suspense>
  );
}
