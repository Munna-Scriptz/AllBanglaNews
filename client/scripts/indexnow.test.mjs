import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_FILENAME,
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
  getCanonicalFromHtml,
  getIndexNowStatusInfo,
  getRobotsFromHtml,
  isIndexableRobots,
  parseRetryAfterMs,
  parseSitemap,
  submitIndexNowBatch,
  submitUrlBatches,
  validateCandidateUrl,
  verifyProductionKey,
} from './indexnow-lib.mjs'
import { withFixedClock } from './indexnow-manifest.mjs'
import { parseCliArgs } from './indexnow.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const clientRoot = path.resolve(__dirname, '..')

const silentLogger = { log() {}, warn() {}, error() {} }
const noSleep = async () => {}

const htmlPage = ({
  canonical = `${INDEXNOW_ORIGIN}/bangla-newspapers`,
  robots = 'index, follow',
} = {}) =>
  `<!doctype html><html><head>${
    canonical ? `<link data-seo="canonical" rel="canonical" href="${canonical}" />` : ''
  }<meta data-seo="robots" name="robots" content="${robots}" /></head><body><main id="main-content">Page</main></body></html>`

test('config and public key file match exact IndexNow protocol requirements', () => {
  assert.equal(INDEXNOW_KEY, '8f295e5e819c47748d19f40a85b18b21')
  assert.equal(INDEXNOW_HOST, 'www.allbanglanewspapers.news')
  assert.equal(INDEXNOW_ORIGIN, 'https://www.allbanglanewspapers.news')
  assert.equal(INDEXNOW_KEY_FILENAME, `${INDEXNOW_KEY}.txt`)
  assert.equal(INDEXNOW_KEY_LOCATION, `${INDEXNOW_ORIGIN}/${INDEXNOW_KEY_FILENAME}`)
  assert.equal(INDEXNOW_ENDPOINT, 'https://api.indexnow.org/indexnow')
  assert.equal(INDEXNOW_MAX_URLS_PER_REQUEST, 10000)

  const publicKeyPath = path.join(clientRoot, 'public', INDEXNOW_KEY_FILENAME)
  assert.ok(fs.existsSync(publicKeyPath), 'public key file must exist')
  const raw = fs.readFileSync(publicKeyPath)
  assert.equal(raw.length, 32, 'key file must be exactly 32 bytes')
  assert.equal(raw[0], '8'.charCodeAt(0), 'key file must have no UTF-8 BOM')
  assertExactKeyContent(raw)
})

test('assertExactKeyContent rejects newline, CRLF, BOM and whitespace additions', () => {
  assertExactKeyContent(Buffer.from(INDEXNOW_KEY, 'utf8'))
  for (const bad of [
    `${INDEXNOW_KEY}\n`,
    `${INDEXNOW_KEY}\r\n`,
    ` ${INDEXNOW_KEY}`,
    `${INDEXNOW_KEY} `,
    `\\uFEFF${INDEXNOW_KEY}`,
    INDEXNOW_KEY.slice(0, 31),
  ]) {
    assert.throws(() => assertExactKeyContent(Buffer.from(bad, 'utf8')), IndexNowError)
  }
})

test('validateCandidateUrl accepts only clean canonical URLs on exact production host', () => {
  const valid = [
    'https://www.allbanglanewspapers.news/',
    'https://www.allbanglanewspapers.news/bangla-newspapers',
    'https://www.allbanglanewspapers.news/local-newspapers/dhaka',
    'https://www.allbanglanewspapers.news/tv-guide',
  ]
  for (const url of valid) {
    const result = validateCandidateUrl(url)
    assert.equal(result.valid, true, `${url} should be valid: ${result.reasons.join(', ')}`)
  }

  const invalid = [
    'http://www.allbanglanewspapers.news/bangla-newspapers', // http -> https redirect
    'https://allbanglanewspapers.news/bangla-newspapers', // apex redirects to www
    'https://blog.allbanglanewspapers.news/bangla-newspapers', // subdomain
    'https://allbanglanewspapers.vercel.app/bangla-newspapers', // preview host
    'https://www.allbanglanewspapers.news:443/bangla-newspapers', // explicit port
    'https://WWW.allbanglanewspapers.news/bangla-newspapers', // non-exact authority casing
    'https://www.allbanglanewspapers.news./bangla-newspapers', // trailing dot FQDN
    'https://user:pass@www.allbanglanewspapers.news/bangla-newspapers', // credentials
    'https://www.allbanglanewspapers.news/bangla-newspapers?q=alo', // noindex search query
    'https://www.allbanglanewspapers.news/bangla-newspapers?utm_source=x', // tracking query
    'https://www.allbanglanewspapers.news/bangla-newspapers#list', // fragment
    'https://www.allbanglanewspapers.news/bangla-newspapers/', // trailing slash
    'https://www.allbanglanewspapers.news/bangla-newspapers.html', // .html redirects 308
    'https://www.allbanglanewspapers.news/sitemap.xml', // file
    `https://www.allbanglanewspapers.news/${INDEXNOW_KEY_FILENAME}`, // key file is not a page
    `${INDEXNOW_ORIGIN}/indexnow-manifest.json`, // manifest json is not a page
    `${INDEXNOW_ORIGIN}/admin`,
    `${INDEXNOW_ORIGIN}/admin/dashboard`,
    `${INDEXNOW_ORIGIN}/api/indexnow`,
    `${INDEXNOW_ORIGIN}/_internal/tool`,
    `${INDEXNOW_ORIGIN}//bangla-newspapers`, // double slash
    `${INDEXNOW_ORIGIN}/a/../bangla-newspapers`, // dot segment
    `${INDEXNOW_ORIGIN}/local%2Fnewspapers`, // encoded slash
    `${INDEXNOW_ORIGIN}/bangla newspapers`, // space
    '/bangla-newspapers', // relative URL
    '',
    null,
    undefined,
  ]

  for (const url of invalid) {
    const result = validateCandidateUrl(url)
    assert.equal(result.valid, false, `${String(url)} must be rejected`)
    assert.ok(result.reasons.length > 0)
  }
})

test('robots, canonical and sitemap parsing helpers work on prerendered markup', () => {
  const html = `<html><head>
    <meta content="noindex, follow" name="ROBOTS" />
    <link href='https://www.allbanglanewspapers.news/bangla-newspapers' rel='canonical' />
  </head></html>`
  assert.equal(getRobotsFromHtml(html), 'noindex, follow')
  assert.equal(isIndexableRobots(getRobotsFromHtml(html)), false)
  assert.equal(isIndexableRobots('index, follow'), true)
  assert.equal(getCanonicalFromHtml(html), `${INDEXNOW_ORIGIN}/bangla-newspapers`)

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>${INDEXNOW_ORIGIN}/bangla-newspapers</loc><lastmod>2026-12-21</lastmod></url>
    <url><loc>${INDEXNOW_ORIGIN}/a?x=1&amp;y=2</loc></url>
  </urlset>`
  const parsed = parseSitemap(xml)
  assert.deepEqual(parsed.urls, [
    `${INDEXNOW_ORIGIN}/bangla-newspapers`,
    `${INDEXNOW_ORIGIN}/a?x=1&y=2`,
  ])
  assert.equal(parsed.lastmods.get(`${INDEXNOW_ORIGIN}/bangla-newspapers`), '2026-12-21')
})

test('checkLivePage rejects redirects, noindex, non-canonical and non-200 responses', async () => {
  const url = `${INDEXNOW_ORIGIN}/bangla-newspapers`

  const ok = await checkLivePage(url, {
    fetchImpl: async (_u, opts) => {
      assert.equal(opts.redirect, 'manual')
      return new Response(htmlPage({ canonical: url }), {
        status: 200,
        headers: { 'content-type': 'text/html; charset=utf-8' },
      })
    },
  })
  assert.equal(ok.ok, true)

  const redirect = await checkLivePage(url, {
    fetchImpl: async () =>
      new Response('', { status: 308, headers: { location: '/' } }),
  })
  assert.equal(redirect.ok, false)
  assert.match(redirect.reasons.join(' '), /308/)

  const noindexMeta = await checkLivePage(url, {
    fetchImpl: async () =>
      new Response(htmlPage({ canonical: url, robots: 'noindex, follow' }), {
        status: 200,
        headers: { 'content-type': 'text/html' },
      }),
  })
  assert.equal(noindexMeta.ok, false)
  assert.match(noindexMeta.reasons.join(' '), /noindex/i)

  const noindexHeader = await checkLivePage(url, {
    fetchImpl: async () =>
      new Response(htmlPage({ canonical: url }), {
        status: 200,
        headers: { 'content-type': 'text/html', 'x-robots-tag': 'noindex' },
      }),
  })
  assert.equal(noindexHeader.ok, false)

  const nonCanonical = await checkLivePage(url, {
    fetchImpl: async () =>
      new Response(htmlPage({ canonical: `${INDEXNOW_ORIGIN}/` }), {
        status: 200,
        headers: { 'content-type': 'text/html' },
      }),
  })
  assert.equal(nonCanonical.ok, false)
  assert.match(nonCanonical.reasons.join(' '), /Non-canonical/)

  const missing404 = await checkLivePage(url, {
    fetchImpl: async () => new Response('not found', { status: 404 }),
  })
  assert.equal(missing404.ok, false)
})

test('checkRemovedLive submits only confirmed 404/410 and never redirect URLs', async () => {
  const url = `${INDEXNOW_ORIGIN}/removed-section`

  const gone404 = await checkRemovedLive(url, {
    fetchImpl: async () => new Response('not found', { status: 404 }),
  })
  assert.deepEqual(
    { ok: gone404.ok, action: gone404.action },
    { ok: true, action: 'submit-removal' },
  )

  const gone410 = await checkRemovedLive(url, {
    fetchImpl: async () => new Response('gone', { status: 410 }),
  })
  assert.equal(gone410.ok, true)

  const redirected = await checkRemovedLive(url, {
    fetchImpl: async () =>
      new Response('', { status: 301, headers: { location: `${INDEXNOW_ORIGIN}/` } }),
  })
  assert.equal(redirected.ok, false)
  assert.equal(redirected.action, 'skip-redirect')

  const stillLive = await checkRemovedLive(url, {
    fetchImpl: async () => new Response('ok', { status: 200 }),
  })
  assert.equal(stillLive.ok, false)
  assert.equal(stillLive.action, 'error')
})

test('computeDelta classifies added, modified, removed, unchanged and newly-noindex URLs', () => {
  const basePages = {
    [`${INDEXNOW_ORIGIN}/`]: { canonical: `${INDEXNOW_ORIGIN}/`, hash: 'h-home', lastmod: '2026-12-01', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/bangla-newspapers`]: { canonical: `${INDEXNOW_ORIGIN}/bangla-newspapers`, hash: 'h-bn-1', lastmod: '2026-12-01', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/radio`]: { canonical: `${INDEXNOW_ORIGIN}/radio`, hash: 'h-radio', lastmod: '2026-12-01', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/old-category`]: { canonical: `${INDEXNOW_ORIGIN}/old-category`, hash: 'h-old', lastmod: '2026-12-01', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/became-noindex`]: { canonical: `${INDEXNOW_ORIGIN}/became-noindex`, hash: 'h-ni', lastmod: '2026-12-01', eligible: true, indexable: true },
  }
  const baseline = { sitemap: Object.keys(basePages), pages: basePages }

  const currentPages = {
    [`${INDEXNOW_ORIGIN}/`]: { canonical: `${INDEXNOW_ORIGIN}/`, hash: 'h-home', lastmod: '2026-12-01', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/bangla-newspapers`]: { canonical: `${INDEXNOW_ORIGIN}/bangla-newspapers`, hash: 'h-bn-2', lastmod: '2026-12-01', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/radio`]: { canonical: `${INDEXNOW_ORIGIN}/radio`, hash: 'h-radio', lastmod: '2026-12-05', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/english-newspapers`]: { canonical: `${INDEXNOW_ORIGIN}/english-newspapers`, hash: 'h-en', lastmod: '2026-12-28', eligible: true, indexable: true },
    [`${INDEXNOW_ORIGIN}/became-noindex`]: { canonical: `${INDEXNOW_ORIGIN}/became-noindex`, hash: 'h-ni', lastmod: '2026-12-01', eligible: false, indexable: false },
    [`${INDEXNOW_ORIGIN}/hidden-noindex-new`]: { canonical: `${INDEXNOW_ORIGIN}/hidden-noindex-new`, hash: 'h-hn', lastmod: '2026-12-28', eligible: false, indexable: false },
  }
  const current = { sitemap: Object.keys(currentPages), pages: currentPages }

  const delta = computeDelta(baseline, current)
  assert.deepEqual(delta.added, [`${INDEXNOW_ORIGIN}/english-newspapers`])
  assert.deepEqual(delta.updated, [
    `${INDEXNOW_ORIGIN}/bangla-newspapers`,
    `${INDEXNOW_ORIGIN}/radio`,
  ])
  assert.deepEqual(delta.removed, [`${INDEXNOW_ORIGIN}/old-category`])
  assert.equal(delta.unchangedCount, 1)
  assert.deepEqual(delta.skippedRemoved.map((x) => x.url), [
    `${INDEXNOW_ORIGIN}/became-noindex`,
  ])

  // Hidden/noindex pages are never in the eligible set.
  assert.ok(!collectEligibleUrls(current).includes(`${INDEXNOW_ORIGIN}/hidden-noindex-new`))
})

test('chunkUrls respects the 10,000 URLs/request limit and deduplicates', () => {
  const makeUrls = (count) =>
    Array.from({ length: count }, (_, i) => `${INDEXNOW_ORIGIN}/page-${i}`)

  assert.deepEqual(
    chunkUrls(makeUrls(20005)).map((b) => b.length),
    [10000, 10000, 5],
  )
  assert.deepEqual(chunkUrls(makeUrls(10000)).map((b) => b.length), [10000])
  assert.deepEqual(chunkUrls(makeUrls(20000)).map((b) => b.length), [10000, 10000])
  assert.deepEqual(chunkUrls([]), [])

  const withDupes = [...makeUrls(10001), ...makeUrls(50)]
  const batches = chunkUrls(withDupes)
  assert.equal(batches.length, 2)
  assert.equal(batches.flat().length, 10001)
  assert.equal(new Set(batches.flat()).size, 10001)
  for (const batch of batches) {
    assert.ok(batch.length <= INDEXNOW_MAX_URLS_PER_REQUEST)
  }

  for (const badSize of [0, -5, 10001, 2.5]) {
    assert.throws(() => chunkUrls(makeUrls(10), badSize), IndexNowError)
  }
})

test('submitIndexNowBatch posts correct JSON payload and headers to official endpoint', async () => {
  const calls = []
  const url = `${INDEXNOW_ORIGIN}/bangla-newspapers`
  const result = await submitIndexNowBatch([url, url], {
    logger: silentLogger,
    fetchImpl: async (endpoint, init) => {
      calls.push({ endpoint, init })
      return new Response('', { status: 200 })
    },
  })

  assert.equal(calls.length, 1)
  assert.equal(calls[0].endpoint, 'https://api.indexnow.org/indexnow')
  assert.equal(calls[0].init.method, 'POST')
  assert.equal(calls[0].init.headers['Content-Type'], 'application/json; charset=utf-8')
  assert.deepEqual(JSON.parse(calls[0].init.body), {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: [url],
  })
  assert.equal(result.ok, true)
  assert.equal(result.status, 200)
  assert.equal(result.code, 'OK')
  assert.equal(result.pendingKeyValidation, false)
})

test('HTTP 202 is handled as accepted with key validation pending (distinct from 200)', async () => {
  let calls = 0
  const result = await submitIndexNowBatch([`${INDEXNOW_ORIGIN}/radio`], {
    logger: silentLogger,
    fetchImpl: async () => {
      calls += 1
      return new Response('', { status: 202 })
    },
  })
  assert.equal(calls, 1)
  assert.equal(result.ok, true)
  assert.equal(result.status, 202)
  assert.equal(result.code, 'Accepted')
  assert.equal(result.pendingKeyValidation, true)
  assert.match(getIndexNowStatusInfo(202).description, /key validation is pending/i)
})

test('HTTP 400, 403 and 422 fail immediately with clear, status-specific errors and no retries', async () => {
  const cases = [
    { status: 400, pattern: /format/i },
    { status: 403, pattern: /key file|key verification|verify that/i },
    { status: 422, pattern: /host/i },
  ]

  for (const { status, pattern } of cases) {
    let calls = 0
    await assert.rejects(
      submitIndexNowBatch([`${INDEXNOW_ORIGIN}/bangla-newspapers`], {
        logger: silentLogger,
        sleepImpl: noSleep,
        fetchImpl: async () => {
          calls += 1
          return new Response('error detail', { status })
        },
      }),
      (error) => {
        assert.ok(error instanceof IndexNowError)
        assert.equal(error.status, status)
        assert.equal(error.attempts, 1)
        assert.match(error.message, pattern)
        return true
      },
    )
    assert.equal(calls, 1, `HTTP ${status} must not be retried`)
  }
})

test('HTTP 429 honors Retry-After and retries with backoff until success', async () => {
  const sleeps = []
  let calls = 0

  const result = await submitIndexNowBatch([`${INDEXNOW_ORIGIN}/tv-guide`], {
    logger: silentLogger,
    sleepImpl: async (ms) => {
      sleeps.push(ms)
    },
    fetchImpl: async () => {
      calls += 1
      if (calls === 1) {
        return new Response('rate limited', {
          status: 429,
          headers: { 'Retry-After': '2' },
        })
      }
      return new Response('', { status: 200 })
    },
  })

  assert.equal(calls, 2)
  assert.deepEqual(sleeps, [2000])
  assert.equal(result.status, 200)
  assert.equal(result.attempts, 2)

  // HTTP-date Retry-After parsing
  assert.equal(parseRetryAfterMs('0'), 0)
  assert.equal(parseRetryAfterMs('15'), 15000)
  assert.equal(parseRetryAfterMs('garbage'), null)
})

test('HTTP 429 with exhausted retries fails visibly with status 429 and attempt count', async () => {
  let calls = 0
  await assert.rejects(
    submitIndexNowBatch([`${INDEXNOW_ORIGIN}/tv-guide`], {
      maxRetries: 2,
      baseDelayMs: 10,
      randomImpl: () => 0,
      sleepImpl: noSleep,
      logger: silentLogger,
      fetchImpl: async () => {
        calls += 1
        return new Response('', { status: 429 })
      },
    }),
    (error) => {
      assert.ok(error instanceof IndexNowError)
      assert.equal(error.status, 429)
      assert.equal(error.attempts, 3)
      assert.match(error.message, /Retries exhausted/)
      return true
    },
  )
  assert.equal(calls, 3)
})

test('HTTP 429 with Retry-After beyond maxRetryDelayMs aborts without retrying early', async () => {
  let calls = 0
  let slept = false
  await assert.rejects(
    submitIndexNowBatch([`${INDEXNOW_ORIGIN}/tv-guide`], {
      maxRetries: 3,
      maxRetryDelayMs: 5000,
      sleepImpl: async () => {
        slept = true
      },
      logger: silentLogger,
      fetchImpl: async () => {
        calls += 1
        return new Response('', { status: 429, headers: { 'Retry-After': '60' } })
      },
    }),
    (error) => {
      assert.equal(error.status, 429)
      assert.match(error.message, /exceeds maxRetryDelayMs/)
      return true
    },
  )
  assert.equal(calls, 1)
  assert.equal(slept, false)
})

test('transient 5xx and network errors are retried, then succeed or fail cleanly', async () => {
  let calls = 0
  const ok = await submitIndexNowBatch([`${INDEXNOW_ORIGIN}/epaper`], {
    maxRetries: 2,
    baseDelayMs: 1,
    randomImpl: () => 0,
    sleepImpl: noSleep,
    logger: silentLogger,
    fetchImpl: async () => {
      calls += 1
      if (calls === 1) return new Response('server error', { status: 503 })
      if (calls === 2) throw new TypeError('socket hang up')
      return new Response('', { status: 200 })
    },
  })
  assert.equal(ok.status, 200)
  assert.equal(ok.attempts, 3)

  await assert.rejects(
    submitIndexNowBatch([`${INDEXNOW_ORIGIN}/epaper`], {
      maxRetries: 1,
      baseDelayMs: 1,
      sleepImpl: noSleep,
      logger: silentLogger,
      fetchImpl: async () => {
        throw new TypeError('network down')
      },
    }),
    (error) => {
      assert.ok(error instanceof IndexNowError)
      assert.equal(error.status, 0)
      assert.equal(error.attempts, 2)
      return true
    },
  )
})

test('pre-flight rejects wrong-host, query, redirect-style and oversized payloads before fetch', async () => {
  let calls = 0
  const fetchImpl = async () => {
    calls += 1
    return new Response('', { status: 200 })
  }

  const badLists = [
    ['https://allbanglanewspapers.news/bangla-newspapers'],
    ['https://www.allbanglanewspapers.news/bangla-newspapers?q=prothom'],
    ['https://www.allbanglanewspapers.news/bangla-newspapers.html'],
    Array.from({ length: 10001 }, (_, i) => `${INDEXNOW_ORIGIN}/p-${i}`),
  ]

  for (const list of badLists) {
    await assert.rejects(
      submitIndexNowBatch(list, { fetchImpl, logger: silentLogger }),
      IndexNowError,
    )
  }

  await assert.rejects(
    submitIndexNowBatch([`${INDEXNOW_ORIGIN}/ok`], {
      host: 'allbanglanewspapers.news',
      fetchImpl,
      logger: silentLogger,
    }),
    /production host is locked|Authority must be exactly/,
  )

  assert.equal(calls, 0, 'fetch must never run for invalid payloads')
})

test('submitUrlBatches chunks >10,000 URLs sequentially into valid POST bodies', async () => {
  const urls = Array.from({ length: 20050 }, (_, i) =>
    `${INDEXNOW_ORIGIN}/category-${String(i).padStart(6, '0')}`,
  )
  // Shuffle deterministically and add duplicates to verify dedupe + sort.
  const noisy = [...urls.slice(5000), ...urls.slice(0, 5000), ...urls.slice(0, 100)]
  const received = []

  const summary = await submitUrlBatches(noisy, {
    logger: silentLogger,
    sleepImpl: noSleep,
    fetchImpl: async (_endpoint, init) => {
      const payload = JSON.parse(init.body)
      assert.equal(payload.host, 'www.allbanglanewspapers.news')
      assert.equal(payload.keyLocation, INDEXNOW_KEY_LOCATION)
      assert.ok(payload.urlList.length <= 10000)
      received.push(payload.urlList)
      return new Response('', { status: 200 })
    },
  })

  assert.equal(summary.totalUrls, 20050)
  assert.equal(summary.batchCount, 3)
  assert.deepEqual(received.map((b) => b.length), [10000, 10000, 50])
  assert.deepEqual(received.flat(), [...urls].sort())
})

test('submitUrlBatches halts on non-retryable batch failure without sending later batches', async () => {
  const urls = Array.from({ length: 20001 }, (_, i) => `${INDEXNOW_ORIGIN}/item-${i}`)
  const batchSizes = []

  await assert.rejects(
    submitUrlBatches(urls, {
      batchSize: 10000,
      logger: silentLogger,
      sleepImpl: noSleep,
      fetchImpl: async (_endpoint, init) => {
        const { urlList } = JSON.parse(init.body)
        batchSizes.push(urlList.length)
        if (batchSizes.length === 2) return new Response('bad key', { status: 403 })
        return new Response('', { status: 200 })
      },
    }),
    (error) => {
      assert.equal(error.status, 403)
      assert.equal(error.completedBatches.length, 1)
      assert.equal(error.completedUrls, 10000)
      return true
    },
  )

  assert.deepEqual(batchSizes, [10000, 10000])
})

test('verifyProductionKey requires HTTP 200, no redirect, text/plain and exact key bytes', async () => {
  const ok = await verifyProductionKey({
    fetchImpl: async (url, init) => {
      assert.equal(url, INDEXNOW_KEY_LOCATION)
      assert.equal(init.redirect, 'manual')
      return new Response(INDEXNOW_KEY, {
        status: 200,
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      })
    },
  })
  assert.equal(ok.ok, true)
  assert.equal(ok.bytes, 32)
  assert.equal(ok.body, INDEXNOW_KEY)

  const badBodies = [`${INDEXNOW_KEY}\n`, `\\uFEFF${INDEXNOW_KEY}`, 'wrong-key']
  for (const body of badBodies) {
    await assert.rejects(
      verifyProductionKey({
        fetchImpl: async () =>
          new Response(body, { status: 200, headers: { 'content-type': 'text/plain' } }),
      }),
      /Key file content mismatch/,
    )
  }

  for (const [status, contentType, pattern] of [
    [404, 'text/html', /HTTP 404/],
    [308, 'text/plain', /HTTP 308/],
    [200, 'text/html', /text\/plain/],
  ]) {
    await assert.rejects(
      verifyProductionKey({
        fetchImpl: async () =>
          new Response('x', { status, headers: { 'content-type': contentType } }),
      }),
      pattern,
    )
  }
})

test('withFixedClock makes clock-dependent renders deterministic and restores Date', () => {
  const RealDate = globalThis.Date
  const before = Date.now()
  const inside = withFixedClock(() => ({
    now: Date.now(),
    created: new Date().toISOString(),
    isInstance: new Date() instanceof RealDate,
  }))
  assert.equal(inside.now, Date.parse('2026-01-05T06:00:00.000Z'))
  assert.equal(inside.created, '2026-01-05T06:00:00.000Z')
  assert.equal(inside.isInstance, true)
  assert.equal(globalThis.Date, RealDate)
  assert.ok(Date.now() >= before)
})

test('parseCliArgs supports push flags, repeated --url and --key=value syntax', () => {
  const parsed = parseCliArgs([
    '--mode=auto',
    '--base-ref',
    'HEAD~1',
    '--url',
    `${INDEXNOW_ORIGIN}/radio`,
    '--url',
    `${INDEXNOW_ORIGIN}/epaper`,
    '--dry-run',
  ])
  assert.equal(parsed.mode, 'auto')
  assert.equal(parsed['base-ref'], 'HEAD~1')
  assert.deepEqual(parsed.url, [
    `${INDEXNOW_ORIGIN}/radio`,
    `${INDEXNOW_ORIGIN}/epaper`,
  ])
  assert.equal(parsed['dry-run'], true)
})
