import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/growth-shop/catalog";

// Open to search engines and AI crawlers alike.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
