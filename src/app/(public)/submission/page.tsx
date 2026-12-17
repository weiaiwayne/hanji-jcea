import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Submission Guidelines", alternates: canonical("/submission") };

export default function Page() {
  return <CmsContent slug="submission" fallbackTitle="Submission Guidelines" />;
}
