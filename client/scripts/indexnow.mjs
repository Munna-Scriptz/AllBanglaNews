import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_MAX_URLS_PER_REQUEST,
  INDEXNOW_ORIGIN,
} from './indexnow-config.mjs'
import {
  IndexNowError,
  assertExactKeyContent,
  checkLivePage,
  checkRemovedLive,
  chunkUrls,
  collectEligibleUrls,
  computeDelta,
  fetchLiveManifest,
  fetchLiveSitemap,
  mapWithConcurrency,
  sleep,
  submitUrlBatches,
  validateCandidateUrl,
  verifyProductionKey,
} from './indexnow-lib.mjs'
import {
  buildProjectManifest,
  resolveCommitSha,
} from './indexnow-manifest.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientRoot = path.resolve(__dirname, '..')

const BOOLEAN_FLAGS = new Set([
  'dry-run',
  'wait-for-deployment',
  'help',
])

export const parseCliArgs = (argv) => {
  const parsed = { _: [] }

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index]
    if (!token.startsWith('--')) {
      parsed._.push(token)
      continue
    }

    const eqIndex = token.indexOf('=')
    const name = eqIndex !== -1 ? token.slice(2, eqIndex) : token.slice(2)
    let value

    if (eqIndex !== -1) {
      value = token.slice(eqIndex + 1)
    } else if (BOOLEAN_FLAGS.has(name)) {
      value = true
    } else {
      value = argv[index + 1]
      index += 1
    }

    if (name === 'url') {
      parsed.url = [...(parsed.url ?? []), String(value)]
    } else {
      parsed[name] = value
    }
  }

  return parsed
}

const asBool = (value) => value === true || value === 'true'

const printHelp = () => {
  console.log(`IndexNow CLI for ${INDEXNOW_ORIGIN}

Usage:
  node scripts/indexnow.mjs --mode=verify
  node scripts/indexnow.mjs --mode=auto --base-ref HEAD~1 [--wait-for-deployment] [--dry-run]
  node scripts/indexnow.mjs --mode=bulk [--dry-run]
  node scripts/indexnow.mjs --mode=urls --url https://www.allbanglanewspapers.news/bangla-newspapers
  node scripts/indexnow.mjs --mode=urls --urls "https://www.allbanglanewspapers.news/ , https://www.allbanglanewspapers.news/tv-guide"

Options:
  --mode <verify|auto|bulk|urls>  verify = check live key file/sitemap only (default when omitted)
  --base-ref <git-ref>           Baseline commit/ref for auto mode (or env BASE_SHA, default HEAD~1)
  --commit-sha <sha>             Expected deployed commit for --wait-for-deployment (default GITHUB_SHA or HEAD)
  --wait-for-deployment          Poll production until manifest commit matches before submitting
  --wait-timeout-ms <ms>         Max wait for production deployment (default 720000 = 12 minutes)
  --poll-interval-ms <ms>        Poll interval (default 10000 ms)
  --url <url>                    Canonical URL to submit (repeatable; mode=urls)
  --urls <list>                  Comma- or whitespace-separated canonical URLs (mode=urls)
  --dry-run                      Compute and validate locally; never POST to IndexNow
  --max-retries <n>              Retries for 429/5xx/network failures (default 3, env INDEXNOW_MAX_RETRIES)

Safety rules enforced on live submissions:
  - exact https host ${INDEXNOW_HOST} only (no apex, http, subdomains, preview hosts)
  - URLs must appear in live sitemap.xml and return live HTTP 200 without redirect
  - live <link rel="canonical"> must equal the submitted URL; noindex meta/header rejected
  - no query strings, fragments, trailing slashes, .html/.txt/.xml file URLs or admin/private paths
  - removed URLs are submitted only when live production confirms HTTP 404 or 410
  - maximum ${INDEXNOW_MAX_URLS_PER_REQUEST} URLs per POST, deduplicated and chunked automatically
`)
}

const getRepoRoot = () =>
  execFileSync('git', ['rev-parse', '--show-toplevel'], {
    cwd: clientRoot,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim()

const runGit = (args, cwd) =>
  execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  }).trim()

const resolveCommitRef = (ref, cwd) => {
  if (!ref || ref.startsWith('-')) return null
  try {
    return runGit(['rev-parse', '--verify', `${ref}^{commit}`], cwd)
  } catch {
    return null
  }
}

const EMPTY_MANIFEST = {
  version: 1,
  host: INDEXNOW_HOST,
  origin: INDEXNOW_ORIGIN,
  sitemap: [],
  pages: {},
}

export const buildBaselineManifest = async ({ baseRef, targetCommit }) => {
  const repoRoot = getRepoRoot()
  const zeroLike = (value) => !value || /^0+$/.test(value)
  const candidates = [
    baseRef,
    targetCommit ? `${targetCommit}^` : null,
  ].filter((value) => value && !zeroLike(value))

  let baseSha = null
  let resolvedRef = null
  for (const candidate of candidates) {
    baseSha = resolveCommitRef(candidate, repoRoot)
    if (baseSha) {
      resolvedRef = candidate
      break
    }
  }

  if (!baseSha) {
    console.warn(
      `IndexNow baseline ref "${baseRef}" could not be resolved; treating all current eligible URLs as newly added.`,
    )
    return EMPTY_MANIFEST
  }

  const worktreeDir = path.join(
    clientRoot,
    'node_modules',
    '.cache',
    `indexnow-baseline-${process.pid}`,
  )

  runGit(['worktree', 'prune'], repoRoot)
  fs.rmSync(worktreeDir, { recursive: true, force: true })

  console.log(`Building baseline manifest from ${resolvedRef} (${baseSha})...`)
  runGit(['worktree', 'add', '--detach', worktreeDir, baseSha], repoRoot)

  try {
    return await buildProjectManifest({
      projectRoot: path.join(worktreeDir, 'client'),
      commit: baseSha,
    })
  } finally {
    try {
      runGit(['worktree', 'remove', '--force', worktreeDir], repoRoot)
    } catch {
      fs.rmSync(worktreeDir, { recursive: true, force: true })
      try {
        runGit(['worktree', 'prune'], repoRoot)
      } catch {
        // Best-effort cleanup only.
      }
    }
  }
}

const isAncestorCommit = (olderSha, newerSha, repoRoot) => {
  if (!/^[0-9a-f]{40}$/i.test(olderSha) || !/^[0-9a-f]{40}$/i.test(newerSha)) {
    return false
  }

  try {
    runGit(['cat-file', '-e', `${newerSha}^{commit}`], repoRoot)
  } catch {
    try {
      runGit(['fetch', 'origin', 'main', '--quiet'], repoRoot)
    } catch {
      return false
    }
  }

  try {
    execFileSync(
      'git',
      ['merge-base', '--is-ancestor', olderSha, newerSha],
      { cwd: repoRoot, stdio: 'ignore' },
    )
    return true
  } catch {
    return false
  }
}

const waitForProductionDeployment = async ({
  expectedSha,
  timeoutMs = 12 * 60 * 1000,
  pollIntervalMs = 10 * 1000,
  fetchImpl = globalThis.fetch,
  sleepImpl = sleep,
}) => {
  const repoRoot = getRepoRoot()
  const deadline = Date.now() + timeoutMs
  let lastObserved = null
  let pollCount = 0

  console.log(
    `Waiting for production to serve commit ${expectedSha} (timeout ${Math.round(timeoutMs / 60000)} min, interval ${Math.round(pollIntervalMs / 1000)}s)...`,
  )

  while (Date.now() < deadline) {
    pollCount += 1
    const { manifest } = await fetchLiveManifest({ fetchImpl })
    const liveCommit = manifest?.commit ?? null

    if (manifest && liveCommit === expectedSha) {
      console.log(`Production manifest is live on expected commit ${expectedSha}.`)
      return { manifest, superseded: false }
    }

    if (
      manifest &&
      liveCommit &&
      liveCommit !== expectedSha &&
      isAncestorCommit(expectedSha, liveCommit, repoRoot)
    ) {
      console.log(
        `A newer commit (${liveCommit}) is already deployed on production (descendant of ${expectedSha}); diffing against the live manifest.`,
      )
      return { manifest, superseded: true }
    }

    if (pollCount === 1 || pollCount % 3 === 0 || liveCommit !== lastObserved) {
      console.log(
        `  production manifest commit is ${liveCommit ?? 'not yet available'} (HTTP poll #${pollCount})...`,
      )
      lastObserved = liveCommit
    }

    await sleepImpl(pollIntervalMs)
  }

  throw new IndexNowError(
    `Production did not serve commit ${expectedSha} within ${Math.round(timeoutMs / 60000)} minutes (last seen: ${lastObserved ?? 'none'}). Refusing to notify IndexNow about URLs that are not live yet. Confirm the Vercel production deployment succeeded.`,
  )
}

const verifyLocalKeyFiles = (key, keyFilename) => {
  const expected = Buffer.from(key, 'utf8')
  const paths = [
    path.join(clientRoot, 'public', keyFilename),
    path.join(clientRoot, 'dist', keyFilename),
  ]

  let verified = 0
  for (const filePath of paths) {
    if (!fs.existsSync(filePath)) continue
    assertExactKeyContent(fs.readFileSync(filePath), key)
    verified += 1
  }

  if (!fs.existsSync(paths[0])) {
    throw new IndexNowError(
      `Required public key file is missing: ${paths[0]} (expected ${expected.length} bytes: ${key}).`,
    )
  }

  console.log(
    `Local key file verified: ${keyFilename} (${expected.length} exact UTF-8 bytes, no BOM/newline; ${verified} copy/copies checked).`,
  )
}

const logUrlList = (label, urls, logger = console) => {
  logger.log(`${label} (${urls.length}):`)
  for (const url of urls.slice(0, 60)) logger.log(`  ${url}`)
  if (urls.length > 60) logger.log(`  ... and ${urls.length - 60} more`)
}

const main = async () => {
  const args = parseCliArgs(process.argv.slice(2))

  if (asBool(args.help) || args._[0] === 'help') {
    printHelp()
    return
  }

  const mode = args.mode ?? args._[0] ?? 'verify'
  if (!['verify', 'auto', 'bulk', 'urls'].includes(mode)) {
    throw new IndexNowError(
      `Unknown mode "${mode}". Use verify, auto, bulk or urls (--help for usage).`,
    )
  }

  const dryRun = asBool(args['dry-run'])
  const waitForDeployment = asBool(args['wait-for-deployment'])
  const maxRetries =
    args['max-retries'] !== undefined
      ? Number(args['max-retries'])
      : Number(process.env.INDEXNOW_MAX_RETRIES ?? 3)

  const key = process.env.INDEXNOW_KEY || INDEXNOW_KEY
  const keyFilename = `${key}.txt`
  const keyLocation = `${INDEXNOW_ORIGIN}/${keyFilename}`

  if (key !== INDEXNOW_KEY) {
    console.warn(
      `Using INDEXNOW_KEY override; keyLocation derived as ${keyLocation}. Ensure public/${keyFilename} exists with exact key content.`,
    )
  }

  verifyLocalKeyFiles(key, keyFilename)

  if (mode === 'verify') {
    const live = await verifyProductionKey({ key, keyLocation })
    console.log(
      `Live key file OK: HTTP ${live.status}, Content-Type ${live.contentType}, ${live.bytes} bytes, exact body match ("${live.body}").`,
    )
    const sitemap = await fetchLiveSitemap()
    console.log(`Live sitemap.xml OK: ${sitemap.urls.length} URLs found.`)
    console.log('Verify mode complete — no URLs submitted.')
    return
  }

  const targetCommit =
    args['commit-sha'] || process.env.GITHUB_SHA || resolveCommitSha(clientRoot)

  console.log(`Computing current route manifest from ${clientRoot}...`)
  let currentManifest = await buildProjectManifest({
    projectRoot: clientRoot,
    commit: targetCommit,
  })

  let baselineManifest = null
  let delta = null
  let currentCandidates = []
  let removedCandidates = []
  const excludedManual = []

  if (mode === 'auto') {
    const baseRef = args['base-ref'] || process.env.BASE_SHA || 'HEAD~1'
    baselineManifest = await buildBaselineManifest({
      baseRef,
      targetCommit,
    })
    delta = computeDelta(baselineManifest, currentManifest)
    currentCandidates = [...delta.added, ...delta.updated]
    removedCandidates = delta.removed

    logUrlList('Added canonical URLs', delta.added)
    logUrlList('Meaningfully updated canonical URLs (hash or lastmod changed)', delta.updated)
    logUrlList('Removed URLs (to be verified as HTTP 404/410)', delta.removed)
    for (const item of delta.skippedRemoved) {
      console.warn(`Skipped previously indexed URL ${item.url}: ${item.reason}`)
    }
  } else if (mode === 'bulk') {
    currentCandidates = collectEligibleUrls(currentManifest)
    console.log(
      `Bulk mode: ${currentCandidates.length} eligible canonical URLs from sitemap/manifest.`,
    )
  } else if (mode === 'urls') {
    const rawList = [
      ...(args.url ?? []),
      ...String(args.urls ?? '').split(/[\s,]+/),
    ]
      .map((value) => String(value).trim())
      .filter(Boolean)

    if (rawList.length === 0) {
      throw new IndexNowError(
        'Mode "urls" requires --url <url> (repeatable) or --urls "<url1, url2>".',
      )
    }

    for (const url of [...new Set(rawList)]) {
      const shape = validateCandidateUrl(url)
      if (!shape.valid) {
        throw new IndexNowError(
          `Refusing URL "${url}": ${shape.reasons.join(' ')}`,
        )
      }
      currentCandidates.push(url)
    }
    currentCandidates.sort()
  }

  if (dryRun) {
    const projectedCurrent = []
    for (const url of currentCandidates) {
      const shape = validateCandidateUrl(url)
      const inLocalSitemap = currentManifest.sitemap.includes(url)
      if (!shape.valid || !inLocalSitemap) {
        excludedManual.push({
          url,
          reason: shape.valid
            ? 'not present in local sitemap'
            : shape.reasons.join(' '),
        })
      } else {
        projectedCurrent.push(url)
      }
    }

    for (const item of excludedManual) {
      console.warn(`Excluded ${item.url}: ${item.reason}`)
    }

    const projectedAll = [...new Set([...projectedCurrent, ...removedCandidates])].sort()
    const batches = chunkUrls(projectedAll, INDEXNOW_MAX_URLS_PER_REQUEST)

    console.log('\n--- IndexNow DRY RUN ---')
    console.log(`Endpoint:    ${INDEXNOW_ENDPOINT}`)
    console.log(`Host:        ${INDEXNOW_HOST}`)
    console.log(`Key:         ${key}`)
    console.log(`keyLocation: ${keyLocation}`)
    console.log(`Mode:        ${mode}`)
    console.log(`Projected current eligible URLs: ${projectedCurrent.length}`)
    console.log(`Projected removed URLs (live 404/410 check on real run): ${removedCandidates.length}`)
    console.log(`Projected batches: ${batches.length} (sizes: ${batches.map((b) => b.length).join(', ') || 'none'})`)
    logUrlList('Projected current URLs', projectedCurrent)
    logUrlList('Projected removed URLs', removedCandidates)
    console.log('DRY RUN complete: no HTTP requests were sent to IndexNow.')
    return
  }

  if (waitForDeployment) {
    const expectedSha = args['commit-sha'] || process.env.GITHUB_SHA || targetCommit
    const timeoutMs = Number(args['wait-timeout-ms'] ?? 12 * 60 * 1000)
    const pollIntervalMs = Number(args['poll-interval-ms'] ?? 10000)

    const waited = await waitForProductionDeployment({
      expectedSha,
      timeoutMs,
      pollIntervalMs,
    })

    if (waited.superseded && mode === 'auto' && baselineManifest) {
      currentManifest = waited.manifest
      delta = computeDelta(baselineManifest, currentManifest)
      currentCandidates = [...delta.added, ...delta.updated]
      removedCandidates = delta.removed
      logUrlList('Recomputed added URLs against live manifest', delta.added)
      logUrlList('Recomputed updated URLs against live manifest', delta.updated)
      logUrlList('Recomputed removed URLs against live manifest', delta.removed)
    }
  }

  console.log('Verifying live production key file before any IndexNow submission...')
  const liveKey = await verifyProductionKey({ key, keyLocation })
  console.log(
    `Live key file OK: HTTP ${liveKey.status}, Content-Type ${liveKey.contentType}, exact ${liveKey.bytes}-byte match.`,
  )

  console.log('Fetching live production sitemap.xml...')
  const liveSitemap = await fetchLiveSitemap()
  const badSitemapUrls = liveSitemap.urls.filter(
    (url) => !validateCandidateUrl(url).valid,
  )
  if (badSitemapUrls.length > 0) {
    throw new IndexNowError(
      `Live sitemap contains URLs that fail canonical host rules: ${badSitemapUrls.slice(0, 5).join(', ')}`,
    )
  }
  const liveSitemapSet = new Set(liveSitemap.urls)

  const preRejected = []
  const toCheckLive = []

  for (const url of currentCandidates) {
    const shape = validateCandidateUrl(url)
    if (!shape.valid) {
      preRejected.push({ url, reasons: shape.reasons })
    } else if (!liveSitemapSet.has(url)) {
      preRejected.push({
        url,
        reasons: ['URL is not present in live sitemap.xml on production.'],
      })
    } else {
      toCheckLive.push(url)
    }
  }

  console.log(`Checking live HTTP 200, self-canonical and noindex status for ${toCheckLive.length} URL(s)...`)
  const liveChecks = await mapWithConcurrency(toCheckLive, 6, (url) =>
    checkLivePage(url),
  )

  const rejectedLive = [
    ...preRejected,
    ...liveChecks
      .filter((result) => !result.ok)
      .map((result) => ({ url: result.url, reasons: result.reasons })),
  ]

  if (rejectedLive.length > 0) {
    throw new IndexNowError(
      `Refusing to submit: ${rejectedLive.length} candidate URL(s) failed production eligibility checks (redirects, noindex, non-canonical or non-200 are never submitted):\n${rejectedLive
        .map((item) => `  - ${item.url}: ${item.reasons.join(' ')}`)
        .join('\n')}`,
    )
  }

  let confirmedRemoved = []
  if (removedCandidates.length > 0) {
    console.log(
      `Confirming deletion (HTTP 404/410) on production for ${removedCandidates.length} removed URL(s)...`,
    )
    const removalChecks = await mapWithConcurrency(
      removedCandidates,
      6,
      (url) => checkRemovedLive(url),
    )

    const errors = removalChecks.filter((item) => item.action === 'error')
    if (errors.length > 0) {
      throw new IndexNowError(
        `Could not confirm production removal for ${errors.length} URL(s):\n${errors
          .map((item) => `  - ${item.url}: ${item.reason}`)
          .join('\n')}`,
      )
    }

    for (const item of removalChecks) {
      if (item.action === 'submit-removal') {
        confirmedRemoved.push(item.url)
        console.log(`  Confirmed HTTP ${item.status} (will notify IndexNow): ${item.url}`)
      } else {
        console.warn(`  Skipped ${item.url}: ${item.reason}`)
      }
    }
  }

  confirmedRemoved = confirmedRemoved.sort()
  const toSubmit = [...new Set([...toCheckLive.sort(), ...confirmedRemoved])].sort()

  // Final pre-flight invariant: exact production host, valid canonical shape, no duplicates.
  for (const url of toSubmit) {
    const check = validateCandidateUrl(url)
    if (!check.valid || new URL(url).hostname !== INDEXNOW_HOST) {
      throw new IndexNowError(
        `Final host safety check blocked URL ${url}: ${check.reasons.join(' ')}`,
      )
    }
  }

  console.log('\nIndexNow submission summary:')
  console.log(`  Endpoint:  ${INDEXNOW_ENDPOINT}`)
  console.log(`  Host:      ${INDEXNOW_HOST}`)
  console.log(`  keyLocation: ${keyLocation}`)
  console.log(`  Current canonical URLs passing live checks: ${toCheckLive.length}`)
  console.log(`  Removed URLs confirmed 404/410: ${confirmedRemoved.length}`)
  console.log(`  Total unique URLs to submit: ${toSubmit.length}`)

  if (toSubmit.length === 0) {
    console.log('Nothing to submit; exiting cleanly without calling IndexNow.')
    return
  }

  const submission = await submitUrlBatches(toSubmit, {
    host: INDEXNOW_HOST,
    key,
    keyLocation,
    endpoint: INDEXNOW_ENDPOINT,
    maxRetries,
  })

  const statusCounts = {}
  for (const batch of submission.results) {
    statusCounts[batch.status] = (statusCounts[batch.status] ?? 0) + 1
  }

  console.log('\nIndexNow submission completed:')
  console.log(`  URLs submitted: ${submission.totalUrls}`)
  console.log(`  Batches sent:   ${submission.batchCount}`)
  console.log(
    `  HTTP responses: ${Object.entries(statusCounts)
      .map(([status, count]) => `${status} x${count}`)
      .join(', ')}`,
  )
  if (submission.results.some((result) => result.pendingKeyValidation)) {
    console.log(
      `  Note: One or more responses were HTTP 202 (IndexNow accepted URLs; key validation is pending at IndexNow). Keep ${keyLocation} publicly available.`,
    )
  }
}

const isDirectRun = () => {
  const entry = process.argv[1]
  if (!entry) return false
  return import.meta.url === pathToFileURL(path.resolve(entry)).href
}

if (isDirectRun()) {
  main().catch((error) => {
    console.error('\nIndexNow run FAILED:')
    console.error(error?.message ?? error)
    if (error instanceof IndexNowError) {
      console.error(
        `  HTTP status: ${error.status || 'n/a (pre-submission/network)'} | attempts: ${error.attempts || 0}`,
      )
      if (error.completedBatches?.length) {
        console.error(
          `  Completed batches before failure: ${error.completedBatches.length} (${error.completedUrls} URLs already accepted).`,
        )
      }
    }
    process.exitCode = 1
  })
}

export { INDEXNOW_KEY_LOCATION }
