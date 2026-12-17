import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Author Fees and Business Model", alternates: canonical("/author-fees") };

export default function Page() {
  return <CmsContent slug="author-fees" fallbackTitle="Author Fees and Business Model" />;
}
