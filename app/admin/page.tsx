import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import AdminPage from "@/app/pages/AdminPage";

export const metadata: Metadata = { ...pageMetadata("Demo Admin Portal | SI Realtors Ghana", "Staff demonstration portal for managing sample properties and preview enquiries.", "/admin"), robots: { index: false, follow: false, nocache: true } };
export default function Page(){return <AdminPage/>;}
