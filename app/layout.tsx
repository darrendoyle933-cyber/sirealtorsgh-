import type { Metadata, Viewport } from "next";
import { pageMetadata } from "@/app/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata("SI Realtors Ghana | Bringing Dreams to Life", "Property acquisition, investment advice and real estate services in Accra, Tema and Aburi, Ghana.", "/"),
  applicationName: "SI Realtors Ghana",
  icons: { icon: "/images/si-logo-270.png", apple: "/images/si-logo-270.png" },
  category: "Real Estate",
  creator: "SI Realtors Ghana",
  publisher: "SI Realtors Ghana"
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#1A1A1A" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
