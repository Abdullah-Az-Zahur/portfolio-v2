import type { MetadataRoute } from "next";
import { profile } from "@/shared/data/profile";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${profile.website}/sitemap.xml`,
    host: profile.website,
  };
}
