import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []

function isGitIgnored(relativePath) {
  try {
    execFileSync('git', ['-C', root, 'check-ignore', '-q', '--', relativePath], {
      stdio: 'ignore',
    })
    return true
  } catch (err) {
    if (err?.status === 1) return false
    return false
  }
}

// Deployed comment format (privacy-sanitized): the comment carries only the
// source document basename + refresh date. A path prefix or commit SHA must not
// reappear: the pattern forbids '/', '@', and whitespace in the source token, so
// the public site never exposes the content repo's internal path tree or history.
function checkSiblingMarkdown(producer) {
  const sources = producer.sources ?? {}

  // expected: logical source names -> source basenames, per the config map.
  const expected = new Map(
    Object.entries(producer.expected ?? {}).map(([file, names]) => [
      file,
      names.map((n) => sources[n]),
    ]),
  )
  // Project details use the portfolio source. The Work index is written here.
  if (producer.expectProjectsGlob && producer.projectsSource) {
    const dir = path.join(root, producer.expectProjectsGlob)
    if (existsSync(dir)) {
      for (const fileName of readdirSync(dir).sort()) {
        if (fileName.endsWith('.html') && fileName !== 'index.html') {
          const relativePath = `${producer.expectProjectsGlob}/${fileName}`
          if (isGitIgnored(relativePath)) continue
          expected.set(relativePath, [sources[producer.projectsSource]])
        }
      }
    }
  }

  const sourceCommentPattern = /<!--\s*source:[\s\S]*?-->/g
  const provenancePattern =
    /<!--\s*source:\s*([^\s;/@]+);\s*refreshed:\s*(\d{4}-\d{2}-\d{2})\s*-->/g

  const references = new Map()

  for (const [relativePath, expectedSources] of expected) {
    const absolutePath = path.join(root, relativePath)
    if (!existsSync(absolutePath)) {
      errors.push(`${relativePath}: file is missing`)
      continue
    }
    const html = readFileSync(absolutePath, 'utf8')
    const sourceComments = html.match(sourceCommentPattern) ?? []
    const parsed = [...html.matchAll(provenancePattern)]

    if (sourceComments.length === 0) {
      errors.push(`${relativePath}: missing source provenance comment`)
      continue
    }
    if (sourceComments.length !== parsed.length) {
      errors.push(`${relativePath}: malformed source provenance comment`)
      continue
    }

    const actualSources = new Set()
    for (const match of parsed) {
      const [, sourceRef, refreshed] = match
      actualSources.add(sourceRef)
      const record = references.get(sourceRef) ?? {
        sourcePath: sourceRef,
        refreshed,
        destinations: [],
      }
      record.destinations.push(relativePath)
      references.set(sourceRef, record)
    }
    for (const sourcePath of expectedSources) {
      if (!actualSources.has(sourcePath)) {
        errors.push(`${relativePath}: missing expected source ${sourcePath}`)
      }
    }
  }

  for (const record of references.values()) {
    console.log(
      `${record.sourcePath} (refreshed ${record.refreshed}) -> ${record.destinations.join(', ')}`,
    )
  }
}

function main() {
  const producersPath = path.join(root, 'scripts', 'provenance-producers.json')
  if (!existsSync(producersPath)) {
    console.error(`provenance-producers.json not found at ${producersPath}`)
    process.exit(1)
  }
  const producers = JSON.parse(readFileSync(producersPath, 'utf8'))

  for (const producer of producers) {
    if (producer.kind === 'sibling-markdown') {
      checkSiblingMarkdown(producer)
    } else {
      errors.push(`producer "${producer.name}": unknown kind "${producer.kind}"`)
    }
  }

  if (errors.length > 0) {
    console.error('\nProvenance check failed:')
    for (const error of errors) {
      console.error(`- ${error}`)
    }
    process.exitCode = 1
  }
}

main()
