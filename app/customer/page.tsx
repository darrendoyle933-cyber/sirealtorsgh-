import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";
import CustomerPage from "@/app/pages/CustomerPage";

export const metadata: Metadata = { ...pageMetadata("Customer Portal | SI Realtors Ghana", "Save property searches, request a viewing and manage your preview enquiries.", "/customer"), robots: { index: false, follow: false, nocache: true } };
export default function Page(){return <CustomerPage/>;}
