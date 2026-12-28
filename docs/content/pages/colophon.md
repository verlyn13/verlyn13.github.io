---
id: page_colophon
type: page
source_file: colophon.html
source_selector: main
route: /colophon.html
content_hash: c31c7d1b84f34ae064a4d14a1b7860c8432750b12d0b0164ee818d957c8ce244
html_hash: 0bc110fd2e16bb5e1c2417d12f357d93fef2711a618ee9533cf29a9d464bc00c
normalizer_version: 1
sync_direction: html_to_markdown
protected_fields: [id, type, source_file, source_selector, normalizer_version]
---

← Home

# Colophon

How I publish this site

I write the pages in HTML. On the [Work page](/projects/), I pick the projects and write a short note about each one.

## One page, two ways to read it

You can read the site without JavaScript. If you prefer plain text, the build makes a Markdown copy of each public page from the same HTML. You can find those copies in [the page list](/llms.txt).

## How changes go live

I review changes in pull requests. GitHub Actions runs the tests and builds the site with Vite. When I merge a change into `main`, GitHub Actions builds the site again and publishes it on GitHub Pages.
