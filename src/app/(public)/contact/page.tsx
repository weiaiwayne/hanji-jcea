import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact", alternates: canonical("/contact") };

export default function Page() {
  return <CmsContent slug="contact" fallbackTitle="Contact" />;
}
