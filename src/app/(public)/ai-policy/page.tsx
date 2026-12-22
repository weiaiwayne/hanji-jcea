import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Use of AI Tools", alternates: canonical("/ai-policy") };

export default function Page() {
  return <CmsContent slug="ai-policy" fallbackTitle="Use of AI Tools" />;
}
