import type { MetadataRoute } from "next";
import { districts } from "./bolgeler/districts";
import { glossaryTerms } from "@/lib/real-estate-glossary";
import { getSiteUrl } from "@/lib/site-url";

const staticRoutes = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/portfoy", changeFrequency: "weekly", priority: 0.9 },
  { path: "/bolgeler", changeFrequency: "monthly", priority: 0.8 },
  { path: "/emlak-sozlugu", changeFrequency: "monthly", priority: 0.8 },
  { path: "/mulk-ariyorum", changeFrequency: "monthly", priority: 0.7 },
  { path: "/mulkumu-satmak-istiyorum", changeFrequency: "monthly", priority: 0.7 },
  { path: "/ucretsiz-degerleme", changeFrequency: "monthly", priority: 0.7 },
  { path: "/hesaplama-merkezi", changeFrequency: "monthly", priority: 0.7 },
  { path: "/ilan-karsilastirma", changeFrequency: "monthly", priority: 0.6 },
  { path: "/harita", changeFrequency: "monthly", priority: 0.6 },
  { path: "/yeni-yasam-projeleri", changeFrequency: "monthly", priority: 0.7 },
  { path: "/mahalle-rehberi", changeFrequency: "monthly", priority: 0.7 },
  { path: "/site-yasam-rehberi", changeFrequency: "monthly", priority: 0.7 },
  { path: "/ekibimize-katilin", changeFrequency: "monthly", priority: 0.5 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  if (!siteUrl) return [];

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route.path, siteUrl).toString(),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...districts.map((district) => ({
      url: new URL(`/bolgeler/${district.slug}`, siteUrl).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...glossaryTerms.map((term) => ({
      url: new URL(`/emlak-sozlugu/${term.slug}`, siteUrl).toString(),
      changeFrequency: "yearly" as const,
      priority: 0.4,
    })),
  ];
}
