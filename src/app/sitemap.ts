import type { MetadataRoute } from "next";
import { services, SITE_URL } from "@/lib/growth-shop/catalog";

const pages = [
  "", "/growth-shop", ...services.map((s) => `/growth-shop/${s.slug}`), "/growth-shop/terms",
  "/services/websites", "/portfolio", "/pricing", "/about", "/contact", "/audit", "/blog", "/privacy",
  "/who-we-help/small-businesses", "/who-we-help/founders", "/who-we-help/marketing-leaders", "/who-we-help/vc",
  "/hvac", "/dental-practice-websites", "/aesthetic-website", "/luxury-trades-websites",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `${SITE_URL}${p}` }));
}
