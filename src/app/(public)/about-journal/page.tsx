import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "About the Journal", alternates: canonical("/about-journal") };

export default function Page() {
  return <CmsContent slug="about-journal" fallbackTitle="About the Journal" />;
}
