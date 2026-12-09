import type { MetadataRoute } from "next";
import { LIVE_PROJECTS } from "@/lib/constants";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://itwadura.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    ...LIVE_PROJECTS.map((p) => ({
      url: `${SITE}/work/${p.id}`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
