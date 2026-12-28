import type { Metadata } from "next";

type SiteMetadataOptions = {
  title: string;
  description: string;
  type?: "website" | "article";
};

export function createSiteMetadata({
  title,
  description,
  type = "website",
}: SiteMetadataOptions): Metadata {
  return {
    title,
    description,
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
