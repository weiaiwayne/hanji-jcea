import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Abstracting & Indexing", alternates: canonical("/abstracting-indexing") };

export default function Page() {
  return <CmsContent slug="abstracting-indexing" fallbackTitle="Abstracting & Indexing" />;
}
