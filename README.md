# jvjohnson.dev

Personal site of Jeffrey V. Johnson, a math professor in Homer, Alaska. It says who I am, shows the
projects worth reading first, and has a resume. Live at <https://jvjohnson.dev>.

## Architecture

This is a multi-page static site built with vanilla HTML/CSS, Vite 8, Biome 2.5, and Node 24 through
mise. GitHub Pages deploys through Actions after an operator-approved merge to `main`.
The pages share `assets/jeffrey.css`, which imports the tokens compiled from `tokens/*.tokens.json`.
Two browser scripts handle copying the resume and navigating the experience timeline.

## Editing projects

I write the Work page in `projects/index.html`. The first six projects follow the same order as
`index.html`. Each entry under Other projects has a short description and a public link.

After changing a page, run `npm run content:pull` and review the Markdown changes in `docs/content/`.
The build creates the public [Markdown copy](https://jvjohnson.dev/projects/index.md) from the
finished Work page. It also creates the sitemap and `llms.txt`.

## Evidence and privacy

Source comments include only the source filename and refresh date. Keep private repositories
unlinked and state the limits of each project alongside the work. See `docs/index.md` for the
current instructions and earlier decisions.

## Local development

```bash
npm install            # install dependencies
mise run dev           # dev server at http://localhost:5173
mise run build         # production build to dist/
mise run preview       # preview build at http://localhost:4173
mise run lint          # Biome lint
mise run format:check  # Biome format check
mise run ci            # full local completion gate
npm test               # content-sync tests
```

Design authority lives in `design/DESIGN_SPEC.md` and `docs/design-system.md`. Decisions live in
`docs/adr/`. The build writes its output to `dist/`.

## License

MIT © 2025–2026 Jeffrey V. Johnson
