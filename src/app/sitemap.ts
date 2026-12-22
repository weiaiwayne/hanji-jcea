import type { MetadataRoute } from "next";
import { getDb } from "@/lib/db";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

const STATIC_PAGES = [
  "/",
  "/current-issue",
  "/archive",
  "/about-journal",
  "/editorial-board",
  "/editorial-process",
  "/submission",
  "/author-fees",
  "/publication-ethics",
  "/ai-policy",
  "/copyright",
  "/archiving-and-preservation",
  "/abstracting-indexing",
  "/best-paper",
  "/call-for-papers",
  "/conference",
  "/2026-jcea-summer-workshop",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const db = getDb();
  // Same visibility rule as the public pages: published article in a published issue
  const issues = db
    .prepare("SELECT id, published_at FROM issues WHERE status = 'published' ORDER BY year DESC, volume DESC, number DESC")
    .all() as { id: number; published_at: string | null }[];
  const articles = db
    .prepare(
      `SELECT a.id, a.published_at FROM articles a JOIN issues i ON i.id = a.issue_id
       WHERE a.published_at IS NOT NULL AND i.status = 'published' ORDER BY a.id`
    )
    .all() as { id: number; published_at: string | null }[];
  const date = (d: string | null) => (d ? new Date(d.replace(" ", "T") + (d.includes("Z") ? "" : "Z")) : undefined);

  return [
    ...STATIC_PAGES.map((p) => ({ url: absoluteUrl(p) })),
    ...issues.map((i) => ({ url: absoluteUrl(`/issue/${i.id}`), lastModified: date(i.published_at) })),
    ...articles.map((a) => ({ url: absoluteUrl(`/article/${a.id}`), lastModified: date(a.published_at) })),
  ];
}
