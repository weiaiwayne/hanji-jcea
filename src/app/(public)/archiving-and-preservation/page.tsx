import CmsContent from "@/components/CmsContent";
import type { Metadata } from "next";
import { canonical } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Archiving and Digital Preservation", alternates: canonical("/archiving-and-preservation") };

export default function Page() {
  return <CmsContent slug="archiving-and-preservation" fallbackTitle="Archiving and Digital Preservation" />;
}
