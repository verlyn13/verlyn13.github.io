import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { htmlToMarkdown } from './sync-content.mjs'

// Post-build step: derive everything a machine reader needs from the built pages, so none of it
// can drift from what people see. For each indexable page in dist/ this writes a Markdown copy
// beside the HTML and links it from <head>, then writes sitemap.xml and llms.txt.
// Rationale: docs/adr/0011-simpler-site.md.

const SITE = 'https://jvjohnson.dev'
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')

// llms.txt sections, by path prefix; first match wins. Unmatched pages go under "More".
const SECTIONS = [
  ['Work', (p) => p.startsWith('projects/') && FIRST.includes(p)],
  ['Other projects', (p) => p.startsWith('projects/')],
  ['About', (p) => ['cv.html', 'experience/index.html', 'research/index.html'].includes(p)],
]
const FIRST = [
  'projects/index.html',
  'projects/ai-suite.html',
  'projects/scopecam.html',
  'projects/governance-agent-control.html',
  'projects/dicee.html',
]

function htmlFiles(dir = '') {
  return readdirSync(path.join(dist, dir)).flatMap((name) => {
    const rel = path.posix.join(dir, name)
    if (statSync(path.join(dist, rel)).isDirectory()) return htmlFiles(rel)
    return rel.endsWith('.html') ? [rel] : []
  })
}

const decode = (s) =>
  s
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')

function readPage(rel) {
  const html = readFileSync(path.join(dist, rel), 'utf8')
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]
  const url = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html)
  if (noindex) return null
  if (!title || !description || !url) {
    throw new Error(`${rel}: an indexable page needs a title, description and canonical URL`)
  }
  const refreshed = [...html.matchAll(/refreshed:\s*(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1])
  return {
    rel,
    html,
    title: decode(title).split(' | ')[0],
    description: decode(description),
    url,
    lastmod: refreshed.sort().at(-1),
    md: rel.replace(/\.html$/, '.md'),
  }
}

function writeMarkdown(page) {
  const { body } = htmlToMarkdown(page.html)
  // Relative links would break once the file is read away from the site.
  const absolute = body.replace(/\]\(\//g, `](${SITE}/`)
  writeFileSync(path.join(dist, page.md), `${absolute}\nSource: ${page.url}\n`)
  const link = `<link rel="alternate" type="text/markdown" href="/${page.md}">`
  writeFileSync(path.join(dist, page.rel), page.html.replace('</head>', `  ${link}\n</head>`))
}

function sitemap(pages) {
  const urls = pages.map((p) => {
    const lastmod = p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ''
    return `  <url><loc>${p.url}</loc>${lastmod}</url>`
  })
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

function llms(pages) {
  const line = (p) => `- [${p.title}](${SITE}/${p.md}): ${p.description}`
  const home = pages.find((p) => p.rel === 'index.html')
  const rank = (p) => (FIRST.includes(p.rel) ? FIRST.indexOf(p.rel) : FIRST.length)
  const rest = pages.filter((p) => p !== home).sort((a, b) => rank(a) - rank(b))
  const sections = [...SECTIONS, ['More', () => true]].map(([name, match]) => {
    const members = rest.filter((p) => match(p.rel))
    for (const p of members) rest.splice(rest.indexOf(p), 1)
    return `## ${name}\n\n${members.map(line).join('\n')}`
  })
  return `# ${home.title}

> ${home.description}

Every page has a Markdown copy at the same address with .md in place of .html. A shorter
introduction is at ${SITE}/content/summary.md and a plain resume at ${SITE}/content/resume.md.

${sections.join('\n\n')}
`
}

const pages = htmlFiles().sort().map(readPage).filter(Boolean)
for (const page of pages) writeMarkdown(page)
writeFileSync(path.join(dist, 'sitemap.xml'), sitemap(pages))
writeFileSync(path.join(dist, 'llms.txt'), llms(pages))

// Published address from before the two resume files were merged into one.
const resume = readFileSync(path.join(dist, 'content/resume.md'))
writeFileSync(path.join(dist, 'content/resume-ai-scanner.md'), resume)

console.log(`✓ discovery -> ${pages.length} Markdown copies, sitemap.xml, llms.txt`)
