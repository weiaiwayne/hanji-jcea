# JCEA — Use of AI Tools (approved policy, published)

**Status: APPROVED and live.** Approved 22 December 2026; published at
`https://jceasia.org/ai-policy` on the same day. Supersedes the drafts of 18 and 21 December 2026,
which stay in this folder for the record only.

- Live address: `https://jceasia.org/ai-policy` (also `/jcea/ai-policy` on the test build)
- CMS: `cms_pages` row, slug `ai-policy`, title "Use of AI Tools", `show_in_nav = 0`
- Route: `src/app/(public)/ai-policy/page.tsx`; listed in `src/app/sitemap.ts`
- Seed twin: `seed-content/doaj-policies.json` (so a reseed does not revert it)

## Edits made for the final version

Only presentation, no change of substance:
- Version line now reads "Version 2 · Approved 22 December 2026"; all draft language removed.
- Removed the internal sentence stating that the journal's own AI-assisted review system is
  "pending" and would be named later — an internal roadmap note, not policy for readers.
- Straight typographic dashes replaced with entities for consistency with the rest of the site.

## Pages changed at the same time

- **Publication Ethics** — the *Authors* and *Reviewers* paragraphs of "Use of generative AI" are
  replaced by one line pointing to the new page (v2 no longer requires disclosure of language
  polishing and no longer restricts reviewers to confidentiality-guaranteeing services). The
  paragraph on the journal's own AI-generated companion material is kept, since the new page does
  not cover it.
- **Submission Guidelines** — the required-statement "Use of generative AI" item now links to
  `/ai-policy` instead of `/publication-ethics#ai`.
- **Editorial Process and Peer Review** — the reviewer confidentiality sentence now permits AI
  assistance under the v2 conditions (private setting, training off, manuscript not retained)
  instead of forbidding "any generative AI service".

Both the live database and `seed-content/doaj-policies.json` were changed, so a reseed cannot
revert them.
