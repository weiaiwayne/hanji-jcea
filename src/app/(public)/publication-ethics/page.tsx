import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Publication Ethics", alternates: canonical("/publication-ethics") };

export default function Page() {
  return <CmsContent slug="publication-ethics" fallbackTitle="Publication Ethics" />;
}
