import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createHash } from 'node:crypto'
import { createServer } from 'vite'
import {
  INDEXNOW_HOST,
  INDEXNOW_KEY_FILENAME,
  INDEXNOW_MANIFEST_FILENAME,
  INDEXNOW_ORIGIN,
} from './indexnow-config.mjs'
import {
  isIndexableRobots,
  parseSitemap,
  validateCandidateUrl,
} from './indexnow-lib.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const defaultClientRoot = path.resolve(__dirname, '..')

// Monday 12:00 Asia/Dhaka. Freezes build-time clock reads (for example
// TvGuide's selected weekday) so unchanged content hashes identically.
const FIXED_CLOCK_MS = Date.parse('2026-01-05T06:00:00.000Z')

export const withFixedClock = (callback) => {
  const RealDate = globalThis.Date

  class FixedClockDate extends RealDate {
    constructor(...args) {
      super(...(args.length === 0 ? [FIXED_CLOCK_MS] : args))
    }

    static now() {
      return FIXED_CLOCK_MS
    }
  }

  globalThis.Date = FixedClockDate
  try {
    return callback()
  } finally {
    globalThis.Date = RealDate
  }
}

export const computeContentHash = ({ mainHtml, meta, schemas }) =>
  createHash('sha256')
    .update(
      JSON.stringify({
        mainHtml,
        title: meta?.title ?? '',
        description: meta?.description ?? '',
        robots: meta?.robots ?? '',
        canonical: meta?.canonical ?? '',
        schemas: schemas ?? null,
      }),
    )
    .digest('hex')

export const resolveCommitSha = (cwd = defaultClientRoot) => {
  const envCommit =
    process.env.GITHUB_SHA ||
    process.env.VERCEL_GIT_COMMIT_SHA ||
    process.env.INDEXNOW_COMMIT_SHA
  if (envCommit && envCommit.trim()) return envCommit.trim()

  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
  } catch {
    return 'local'
  }
}

/**
 * Build a route-by-route manifest for any client directory, including a
 * historical git worktree. Project modules are loaded through Vite SSR from
 * `projectRoot` so baseline metadata, schemas and copy come from that commit.
 */
export const buildProjectManifest = async ({
  projectRoot = defaultClientRoot,
  commit = resolveCommitSha(projectRoot),
  outFile = null,
} = {}) => {
  const resolvedRoot = path.resolve(projectRoot)
  const sitemapCandidates = [
    path.join(resolvedRoot, 'dist', 'sitemap.xml'),
    path.join(resolvedRoot, 'public', 'sitemap.xml'),
  ]
  const sitemapPath = sitemapCandidates.find((candidate) =>
    fs.existsSync(candidate),
  )
  if (!sitemapPath) {
    throw new Error(`No sitemap.xml found in ${resolvedRoot} (checked dist and public).`)
  }

  const { urls: sitemapUrls, lastmods } = parseSitemap(
    fs.readFileSync(sitemapPath, 'utf8'),
  )
  const sitemapSet = new Set(sitemapUrls)

  const vite = await createServer({
    root: resolvedRoot,
    configFile: path.join(resolvedRoot, 'vite.config.js'),
    cacheDir: path.join(resolvedRoot, 'node_modules', '.vite-indexnow'),
    appType: 'custom',
    logLevel: 'warn',
    resolve: {
      dedupe: ['react', 'react-dom', 'react-router'],
    },
    server: {
      middlewareMode: true,
      hmr: false,
    },
  })

  try {
    const routesModule = await vite.ssrLoadModule('/src/routes.jsx')
    const seoModule = await vite.ssrLoadModule('/src/seo/routes.js')
    const schemaModule = await vite.ssrLoadModule('/src/seo/schema.js')
    const serverEntry = await vite.ssrLoadModule('/src/entry-server.jsx')

    const { publicRoutePaths } = routesModule
    const { seoRoutes, getPageMeta } = seoModule
    const { buildSchemas } = schemaModule
    const { render } = serverEntry

    if (!Array.isArray(publicRoutePaths) || !Array.isArray(seoRoutes)) {
      throw new Error('Route tables could not be loaded from projectRoot.')
    }

    const publicSet = new Set(publicRoutePaths)
    const pages = {}
    const orderedCanonicals = []

    for (const route of seoRoutes) {
      const { meta, schemas, html } = withFixedClock(() => {
        const pageMeta = getPageMeta(route.path)
        return {
          meta: pageMeta,
          schemas: buildSchemas(pageMeta),
          html: render(route.path).html,
        }
      })

      const mainMatch = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i)
      if (!mainMatch) {
        throw new Error(`Rendered route ${route.path} did not contain a <main> element.`)
      }
      if (!meta.canonical) {
        throw new Error(`Route ${route.path} does not define a canonical URL.`)
      }

      const canonical = meta.canonical
      if (pages[canonical]) {
        throw new Error(`Duplicate canonical URL in manifest: ${canonical}`)
      }

      const shape = validateCandidateUrl(canonical)
      const indexable =
        isIndexableRobots(meta.robots) &&
        shape.valid &&
        publicSet.has(route.path)
      const inSitemap = sitemapSet.has(canonical)
      const eligible = Boolean(indexable && inSitemap)

      orderedCanonicals.push(canonical)
      pages[canonical] = {
        path: route.path,
        canonical,
        lastmod: lastmods.get(canonical) ?? null,
        hash: computeContentHash({
          mainHtml: mainMatch[0],
          meta,
          schemas,
        }),
        indexable: Boolean(indexable),
        inSitemap,
        eligible,
      }
    }

    const sortedPages = Object.fromEntries(
      orderedCanonicals
        .sort()
        .map((canonical) => [canonical, pages[canonical]]),
    )

    const manifest = {
      version: 1,
      host: INDEXNOW_HOST,
      origin: INDEXNOW_ORIGIN,
      keyFile: INDEXNOW_KEY_FILENAME,
      commit,
      generatedAt: new Date().toISOString(),
      sitemap: [...sitemapSet].sort(),
      pages: sortedPages,
    }

    if (outFile) {
      fs.mkdirSync(path.dirname(outFile), { recursive: true })
      fs.writeFileSync(outFile, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
    }

    return manifest
  } finally {
    await vite.close()
  }
}

const isDirectRun = () => {
  const entry = process.argv[1]
  if (!entry) return false
  return import.meta.url === pathToFileURL(path.resolve(entry)).href
}

if (isDirectRun()) {
  const args = process.argv.slice(2)
  const readArg = (name) => {
    const prefix = `${name}=`
    const inline = args.find((arg) => arg.startsWith(prefix))
    if (inline) return inline.slice(prefix.length)
    const index = args.indexOf(name)
    return index !== -1 ? args[index + 1] : undefined
  }

  const projectRoot = path.resolve(readArg('--project-root') ?? defaultClientRoot)
  const outFile = path.resolve(
    readArg('--out') ??
      path.join(projectRoot, 'dist', INDEXNOW_MANIFEST_FILENAME),
  )
  const commit = readArg('--commit') ?? resolveCommitSha(projectRoot)

  buildProjectManifest({ projectRoot, commit, outFile })
    .then((manifest) => {
      const eligibleCount = Object.values(manifest.pages).filter(
        (page) => page.eligible,
      ).length
      console.log(
        `Wrote IndexNow manifest with ${eligibleCount} eligible URLs to ${outFile} (commit ${commit}).`,
      )
    })
    .catch((error) => {
      console.error(error)
      process.exitCode = 1
    })
}
