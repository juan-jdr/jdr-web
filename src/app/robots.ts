import type { MetadataRoute } from "next";
import { site } from "@/config/site";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? site.url;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/design"] },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
