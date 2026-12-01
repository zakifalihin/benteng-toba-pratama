import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/charcoal-data";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${COMPANY_INFO.siteUrl}/sitemap.xml`,
    host: COMPANY_INFO.siteUrl,
  };
}
