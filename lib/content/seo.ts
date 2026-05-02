import type { Metadata } from "next";

import { getSiteConfig } from "@/lib/content";

export function buildMetadata(title: string, description: string): Metadata {
  const config = getSiteConfig();

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: config.portfolioUrl,
      siteName: config.siteName,
      type: "website",
    },
  };
}
