import type { MetadataRoute } from "next";
import { publicOrigin } from "@/app/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const origin = publicOrigin();
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/customer"] },
    ...(origin ? { sitemap: `${origin}/sitemap.xml`, host: origin } : {})
  };
}
