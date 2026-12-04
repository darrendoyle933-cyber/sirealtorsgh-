import type { Metadata } from "next";

export function publicOrigin(): string | undefined {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_URL?.trim();
  const raw = configured || (vercel ? `https://${vercel}` : "");
  if (!raw) return undefined;
  try { return new URL(raw).origin; } catch { return undefined; }
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const origin = publicOrigin();
  return {
    title,
    description,
    metadataBase: origin ? new URL(origin) : undefined,
    alternates: origin ? { canonical: path } : undefined,
    openGraph: {
      type: "website", siteName: "SI Realtors Ghana", title, description,
      url: origin ? new URL(path, origin).toString() : undefined,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SI Realtors Ghana property preview" }]
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] }
  };
}
