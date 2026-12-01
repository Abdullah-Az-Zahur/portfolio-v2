import type { MetadataRoute } from "next";
import { profile } from "@/shared/data/profile";
import { siteLinks } from "@/shared/data/siteLinks";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = profile.website;

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}${siteLinks.projects}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}${siteLinks.about}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}${siteLinks.contact}`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
