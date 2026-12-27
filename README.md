# jvjohnson.dev

Personal site of Jeffrey V. Johnson, a math professor in Homer, Alaska. It says who I am, shows the
projects worth reading first, and has a resume. Live at <https://jvjohnson.dev>.

## Architecture

This is a multi-page static site built with vanilla HTML/CSS, Vite 8, Biome 2.5, and Node 24 through
mise. GitHub Pages deploys through Actions after an operator-approved merge to `main`.

The site intentionally stays small:

- one shared component stylesheet, `assets/jeffrey.css`;
- DTCG token sources compiled into `assets/tokens.generated.css`;
- build-time project-feed rendering with no client-side feed application; and
- two browser scripts: `assets/copy-md.js` for the resume copy button and `assets/experience.js` for the
  keyboard-accessible timeline; and
- Markdown copies of every page, `sitemap.xml` and `llms.txt`, generated from the built HTML.

## Evidence and privacy boundaries

This repository owns public presentation and deployment. Privacy-sanitized provenance comments contain
only a source-document basename and refresh date; they do not expose sibling-repository paths or commit
SHAs.

The website consumes the accepted project feed at `public/data/projects.json` and validates its complete
envelope before building `/projects/`. Private project repositories remain unlinked, and public copy
states material evidence and maturity limits beside each claim.

The cross-repository feed boundary is documented in `docs/meta-inventory-website-contract.md`.
Documentation currentness and historical handoffs are indexed in `docs/index.md`.

## Local development

```bash
npm install            # install dependencies
mise run dev           # dev server at http://localhost:5173
mise run build         # production build to dist/
mise run preview       # preview build at http://localhost:4173
mise run lint          # Biome lint
mise run format:check  # Biome format check
mise run ci            # full local completion gate
npm test               # feed-model and content-sync tests
```

Design authority lives in `design/DESIGN_SPEC.md` and `docs/design-system.md`; durable decisions live in
`docs/adr/`. Change authored pages and templates, never generated `dist/` or `projects/index.html`.

## License

MIT © 2025–2026 Jeffrey V. Johnson
