import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Conference", alternates: canonical("/conference") };

export default function Page() {
  return <CmsContent slug="conference" fallbackTitle="Conference" />;
}
