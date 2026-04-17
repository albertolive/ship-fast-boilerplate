import type { MetadataRoute } from "next";
import { resolveSiteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const base = resolveSiteUrl();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/thanks"] },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
