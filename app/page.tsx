import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import HomePage from "@/app/pages/HomePage";

export const metadata: Metadata = pageMetadata("SI Realtors Ghana | Real Estate in Accra, Tema & Aburi", "Bringing Dreams to Life. Explore SI Realtors Ghana property services, property listings and advice for Accra, Tema and Aburi.", "/");
export default function Page() { return <HomePage/>; }
