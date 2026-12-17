import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Editorial Process", alternates: canonical("/editorial-process") };

export default function Page() {
  return <CmsContent slug="editorial-process" fallbackTitle="Editorial Process" />;
}
