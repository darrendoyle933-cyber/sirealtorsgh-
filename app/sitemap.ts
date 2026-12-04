import type { MetadataRoute } from "next";
import { initialListings } from "@/app/lib/data";
import { publicOrigin } from "@/app/lib/seo";

export const dynamic = "force-dynamic";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = publicOrigin();
  if (!origin) return [];
  const live = initialListings.filter(item => !item.sample);
  return [
    { url: origin, lastModified: new Date("2026-12-04"), changeFrequency: "weekly", priority: 1 },
    ...live.map(item => ({ url: `${origin}/properties/${item.id}`, lastModified: new Date(item.updated), changeFrequency: "weekly" as const, priority: 0.8 }))
  ];
}
