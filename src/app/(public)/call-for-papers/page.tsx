import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Call for Papers", alternates: canonical("/call-for-papers") };

export default function Page() {
  return <CmsContent slug="call-for-papers" fallbackTitle="Call for Papers" />;
}
