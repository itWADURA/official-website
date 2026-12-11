import type { MetadataRoute } from "next";
import { LIVE_PROJECTS } from "@/lib/constants";

import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...LIVE_PROJECTS.map((p) => ({
      url: `${SITE_URL}/work/${p.id}`,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
