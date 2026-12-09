import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

// Previews and local builds stay out of Google.
export const isIndexable = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

type PageMetadata = {
  title?: string;
  description: string;
  path: string;
};

export function createMetadata({ title, description, path }: PageMetadata): Metadata {
  const socialTitle = title ? `${title} | ${siteConfig.brand}` : siteConfig.title;

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: siteConfig.name,
      locale: "en_GB",
      title: socialTitle,
      description,
      images: [siteConfig.socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [siteConfig.socialImage],
    },
  };
}
