import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";

type SiteMetadataOptions = {
  title: string;
  description: string;
  type?: "website" | "article";
  canonicalPath?: string;
};

export function createSiteMetadata({
  title,
  description,
  type = "website",
  canonicalPath,
}: SiteMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalUrl = siteUrl && canonicalPath
    ? new URL(canonicalPath, siteUrl).toString()
    : undefined;

  return {
    title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type,
      locale: "tr_TR",
      siteName: "YESA Realty",
      title,
      description,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
