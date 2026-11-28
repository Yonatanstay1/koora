export const dynamic = "force-static";
import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/_draft/"] },
    sitemap:
      (process.env.NEXT_PUBLIC_SITE_URL || "https://koorarentals.com") +
      "/sitemap.xml",
  };
}
