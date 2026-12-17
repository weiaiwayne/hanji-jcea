/**
 * Publish one new issue from a seed file (e.g. seed-content/issue-25-2.json),
 * in the same shape as an entry of seed-content/real-articles.json.
 *
 * - Finds the issue by volume/number (creates it if missing).
 * - Removes placeholder articles in that issue: rows with no DOI and no
 *   published_at. Their AI assets are detached (article_id = NULL), not deleted,
 *   so the shelved editorial demo keeps them.
 * - Inserts every seed article whose DOI is not in the database yet
 *   (add-only and idempotent: re-running changes nothing).
 * - Sets the issue to 'published' with the seed's published_at.
 *
 * Writes to $JCEA_DATA_DIR/jcea.db. Refuses to touch the live data/jcea.db
 * unless --live is passed.
 *
 * Usage: JCEA_DATA_DIR=/path/to/copy npx tsx scripts/import-issue.ts seed-content/issue-25-2.json
 */
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

interface SeedArticle {
  title: string;
  authors: { name: string; affiliation: string | null }[];
  abstract: string | null;
  keywords: string[];
  pages: string | null;
  doi: string;
  koreascience_url: string | null;
  article_type: string;
}
interface SeedIssue {
  volume: number;
  number: number;
  year: number;
  published_at: string;
  articles: SeedArticle[];
}

const root = path.join(__dirname, "..");
const seedPath = process.argv[2];
if (!seedPath) throw new Error("usage: import-issue.ts <seed.json> [--live]");
if (!process.env.JCEA_DATA_DIR && !process.argv.includes("--live")) {
  throw new Error("Set JCEA_DATA_DIR to a copy of the database, or pass --live to write data/jcea.db");
}
const seed: SeedIssue = JSON.parse(fs.readFileSync(path.resolve(seedPath), "utf8"));
const dbPath = path.join(process.env.JCEA_DATA_DIR || path.join(root, "data"), "jcea.db");
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");

const result = db.transaction(() => {
  let issue = db
    .prepare("SELECT id FROM issues WHERE volume = ? AND number = ?")
    .get(seed.volume, seed.number) as { id: number } | undefined;
  if (!issue) {
    const id = db
      .prepare("INSERT INTO issues (volume, number, year, title, status) VALUES (?, ?, ?, '', 'in_progress')")
      .run(seed.volume, seed.number, seed.year).lastInsertRowid;
    issue = { id: Number(id) };
  }

  const placeholders = db
    .prepare("SELECT id, title FROM articles WHERE issue_id = ? AND COALESCE(doi, '') = '' AND published_at IS NULL")
    .all(issue.id) as { id: number; title: string }[];
  for (const p of placeholders) {
    db.prepare("UPDATE ai_assets SET article_id = NULL WHERE article_id = ?").run(p.id);
    db.prepare("DELETE FROM articles WHERE id = ?").run(p.id);
  }

  const hasDoi = db.prepare("SELECT 1 FROM articles WHERE doi = ?");
  const insert = db.prepare(
    `INSERT INTO articles (issue_id, title, authors_display, authors_json, abstract, keywords, pages,
       doi, doi_status, koreascience_url, pdf_url, article_type, order_in_issue, published_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'registered', ?, '', ?, ?, ?)`
  );
  const inserted: number[] = [];
  seed.articles.forEach((a, i) => {
    if (hasDoi.get(a.doi)) return;
    inserted.push(
      Number(
        insert.run(
          issue!.id,
          a.title,
          a.authors.map((x) => x.name).join(", "),
          JSON.stringify(a.authors),
          a.abstract ?? "",
          JSON.stringify(a.keywords),
          a.pages ?? "",
          a.doi,
          a.koreascience_url ?? "",
          a.article_type,
          i + 1,
          seed.published_at
        ).lastInsertRowid
      )
    );
  });

  db.prepare("UPDATE issues SET year = ?, status = 'published', published_at = ? WHERE id = ?").run(
    seed.year,
    seed.published_at,
    issue.id
  );
  return { issueId: issue.id, placeholders, inserted };
})();

console.log(`DB: ${dbPath}`);
console.log(`Issue ${seed.volume}/${seed.number} → id ${result.issueId}, status published`);
for (const p of result.placeholders) console.log(`Removed placeholder article ${p.id}: ${p.title}`);
console.log(`Inserted ${result.inserted.length} articles: ids ${result.inserted.join(", ") || "(none)"}`);
