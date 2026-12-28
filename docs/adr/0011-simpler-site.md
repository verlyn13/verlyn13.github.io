# ADR-0011: A simpler site, told plainly, with machine-readable copies derived from the pages

- Status: Proposed · Date: 2026-12-27

> An authored list in `projects/index.html` now replaces the feed. See [ADR-0012](0012-handwritten-work.md).

## Context
The home page opened with a positioning claim and led with the projects that need the most
explaining. The strongest recent work (AI Suite) was missing. Facts were repeated by hand in HTML,
three Markdown files, `llms.txt`, the sitemap and structured data, so they drifted: the Inspect Scout
fix still read "under review" in several places after it merged.

Assistants and crawlers mostly read the raw HTML of a page. Published tests show few of them run
JavaScript, use facts that appear only in JSON-LD, or request `llms.txt`. Clear pages matter most,
and extra formats are only worth having if they cost nothing to keep correct.

## Decision
1. **Plain account first.** Home opens with what happened, not a headline claim or a target title.
   It lists five projects in reading order, then background and contact. This replaces the
   substrate-first narrative and the "Building infrastructure for..." headline.
2. **One list of projects to read first**, on home and at the top of `/projects/`. Other software
   projects follow from the feed. Teaching and publications live on their own pages.
3. **Four navigation links and no menu script.** Research stays at its address, linked from home and
   the footer.
4. **Derive, don't duplicate.** `scripts/build-discovery.mjs` runs after the Vite build and writes a
   Markdown copy of each page, the sitemap and `llms.txt` from the built HTML.
5. **One resume file.** `/content/resume-ai-scanner.md` stays available as a copy of `resume.md`.
6. **Anything stated in structured data is also stated in visible text.**

## Consequences
- Every existing public address still works.
- An indexable page without a title, description or canonical URL fails the build.
- `public/llms.txt` and `public/sitemap.xml` no longer exist as source files.
- Changing the five featured projects means editing `index.html` and `build-feed.mjs`.
