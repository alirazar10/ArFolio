import type { MetadataRoute } from "next";
import { BASE_URL, CASE_STUDIES } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE_URL, priority: 1 },
    ...CASE_STUDIES.map(({ slug }) => ({
      url: `${BASE_URL}/work/${slug}`,
      priority: 0.8,
    })),
  ];
}
