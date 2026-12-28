import path from 'node:path'
import {
  INDEXNOW_ENDPOINT,
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  INDEXNOW_MAX_URLS_PER_REQUEST,
  INDEXNOW_ORIGIN,
  PRIVATE_ROUTE_PREFIXES,
} from './indexnow-config.mjs'

export const sleep = (ms) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms)
  })

export class IndexNowError extends Error {
  constructor(message, { status = 0, attempts = 0, responseBody = '', cause } = {}) {
    super(message, cause ? { cause } : undefined)
    this.name = 'IndexNowError'
    this.status = status
    this.attempts = attempts
    this.responseBody = responseBody
  }
}

export const isValidIndexNowKey = (key) =>
  typeof key === 'string' && /^[A-Za-z0-9-]{8,128}$/.test(key)

export const isIndexableRobots = (robots) =>
  !/\bnoindex\b/i.test(typeof robots === 'string' ? robots : '')

export const assertExactKeyContent = (content, key = INDEXNOW_KEY) => {
  const actual = Buffer.isBuffer(content) ? content : Buffer.from(content, 'utf8')
  const expected = Buffer.from(key, 'utf8')

  if (!actual.equals(expected)) {
    throw new IndexNowError(
      `Key file content mismatch: expected exactly ${expected.length} UTF-8 bytes (${key}), got ${actual.length} bytes (${JSON.stringify(actual.toString('utf8'))}). No BOM, whitespace or trailing newline is allowed.`,
    )
  }

  return true
}

export const validateCandidateUrl = (
  rawUrl,
  { expectedHost = INDEXNOW_HOST } = {},
) => {
  const reasons = []

  if (typeof rawUrl !== 'string' || rawUrl.length === 0) {
    return { valid: false, reasons: ['URL must be a non-empty string.'], url: null }
  }

  if (/[\s\u0000-\u001F]/.test(rawUrl)) {
    reasons.push('URL contains whitespace or control characters.')
  }

  let parsed
  try {
    parsed = new URL(rawUrl)
  } catch {
    return { valid: false, reasons: ['URL is not a valid absolute URL.'], url: null }
  }

  if (parsed.protocol !== 'https:') {
    reasons.push(`Protocol must be https: (got ${parsed.protocol}; http redirects to https).`)
  }

  const authorityMatch = rawUrl.match(/^https:\/\/([^/?#]+)/i)
  const authority = authorityMatch ? authorityMatch[1] : null
  if (authority !== expectedHost) {
    reasons.push(
      `Authority must be exactly "${expectedHost}" (got "${authority ?? 'none'}" — rejects apex, subdomains, preview hosts, ports and userinfo).`,
    )
  }

  if (parsed.username || parsed.password) {
    reasons.push('URL must not contain username or password credentials.')
  }

  if (parsed.search || rawUrl.includes('?')) {
    reasons.push('URL must not contain a query string (e.g. ?q= search pages are noindex).')
  }

  if (parsed.hash || rawUrl.includes('#')) {
    reasons.push('URL must not contain a fragment (#...).')
  }

  const rawPath = authority
    ? rawUrl.slice(`https://${authority}`.length).split(/[?#]/)[0]
    : parsed.pathname

  if (rawPath !== parsed.pathname) {
    reasons.push('URL path is not normalized (dot segments or encoding differ).')
  }

  if (rawPath.includes('//')) {
    reasons.push('URL path must not contain empty segments (//).')
  }

  if (/%2f|%5c/i.test(rawPath) || rawPath.includes('\\')) {
    reasons.push('URL path must not contain encoded or literal backslashes/slashes.')
  }

  if (parsed.pathname !== '/' && parsed.pathname.endsWith('/')) {
    reasons.push('URL must not have a trailing slash (site uses clean URLs without trailing slashes).')
  }

  const lastSegment = path.posix.basename(parsed.pathname)
  if (lastSegment.includes('.')) {
    reasons.push('URL must be a page route, not a file URL such as .html, .xml, .txt or .json (those can redirect or are not pages).')
  }

  const lowerPath = parsed.pathname.toLowerCase()
  if (lowerPath.startsWith('/_')) {
    reasons.push('Private/internal underscore-prefixed path is not eligible.')
  }

  for (const prefix of PRIVATE_ROUTE_PREFIXES) {
    if (lowerPath === prefix || lowerPath.startsWith(`${prefix}/`)) {
      reasons.push(`Private or admin route prefix "${prefix}" is not eligible.`)
    }
  }

  return { valid: reasons.length === 0, reasons, url: parsed }
}

export const decodeXmlEntities = (value = '') =>
  String(value)
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export const getHtmlAttribute = (tagHtml, attributeName) => {
  const pattern = new RegExp(
    `(?:^|\\s)${escapeRegExp(attributeName)}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    'i',
  )
  const match = tagHtml.match(pattern)
  if (!match) return null
  const raw = match[1] ?? match[2] ?? match[3] ?? ''
  return decodeXmlEntities(raw)
}

const findTags = (html, tagName) =>
  String(html).match(new RegExp(`<${tagName}\\b[^>]*>`, 'gi')) ?? []

export const getCanonicalFromHtml = (html) => {
  for (const tag of findTags(html, 'link')) {
    const rel = getHtmlAttribute(tag, 'rel')
    if (rel && rel.toLowerCase().split(/\s+/).includes('canonical')) {
      const href = getHtmlAttribute(tag, 'href')
      return href ? href.trim() : null
    }
  }
  return null
}

export const getRobotsFromHtml = (html) => {
  for (const tag of findTags(html, 'meta')) {
    const name = getHtmlAttribute(tag, 'name')
    if (name && name.toLowerCase() === 'robots') {
      return getHtmlAttribute(tag, 'content') ?? ''
    }
  }
  return ''
}

export const parseSitemap = (xml) => {
  const urls = []
  const lastmods = new Map()

  for (const match of String(xml).matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/gi)) {
    const block = match[1]
    const locMatch = block.match(/<loc\b[^>]*>([\s\S]*?)<\/loc>/i)
    if (!locMatch) continue
    const loc = decodeXmlEntities(locMatch[1].trim())
    const lastmodMatch = block.match(/<lastmod\b[^>]*>([\s\S]*?)<\/lastmod>/i)
    const lastmod = lastmodMatch ? decodeXmlEntities(lastmodMatch[1].trim()) : null
    urls.push(loc)
    if (lastmod) lastmods.set(loc, lastmod)
  }

  return { urls, lastmods }
}

export const collectEligibleUrls = (manifest, { sitemapUrls } = {}) => {
  const sitemapSet = new Set(sitemapUrls ?? manifest?.sitemap ?? [])
  const pages = manifest?.pages ?? {}
  const result = new Set()

  for (const [key, entry] of Object.entries(pages)) {
    if (!entry || typeof entry !== 'object') continue
    const canonical = entry.canonical ?? key
    if (!canonical || entry.canonical !== canonical) continue
    if (entry.eligible !== true || entry.indexable !== true) continue
    if (!sitemapSet.has(canonical)) continue
    if (!validateCandidateUrl(canonical).valid) continue
    result.add(canonical)
  }

  return [...result].sort()
}

export const computeDelta = (baselineManifest, currentManifest) => {
  const baselineUrls = collectEligibleUrls(baselineManifest)
  const currentUrls = collectEligibleUrls(currentManifest)
  const baselineSet = new Set(baselineUrls)
  const currentSet = new Set(currentUrls)
  const baselinePages = baselineManifest?.pages ?? {}
  const currentPages = currentManifest?.pages ?? {}

  const added = []
  const updated = []
  const removed = []
  const skippedRemoved = []
  let unchangedCount = 0

  for (const url of currentUrls) {
    if (!baselineSet.has(url)) {
      added.push(url)
      continue
    }
    const before = baselinePages[url]
    const after = currentPages[url]
    if (
      (before?.hash ?? null) !== (after?.hash ?? null) ||
      (before?.lastmod ?? null) !== (after?.lastmod ?? null)
    ) {
      updated.push(url)
    } else {
      unchangedCount += 1
    }
  }

  for (const url of baselineUrls) {
    if (currentSet.has(url)) continue
    if (currentPages[url]) {
      // Route still exists but became noindex, non-canonical, or left the sitemap.
      skippedRemoved.push({
        url,
        reason: 'Page still exists but is noindex, non-canonical or absent from sitemap; excluded from submission.',
      })
    } else {
      removed.push(url)
    }
  }

  return {
    added,
    updated,
    removed,
    skippedRemoved,
    unchangedCount,
    currentEligibleCount: currentUrls.length,
  }
}

export const chunkUrls = (
  urls,
  batchSize = INDEXNOW_MAX_URLS_PER_REQUEST,
) => {
  if (
    !Number.isInteger(batchSize) ||
    batchSize < 1 ||
    batchSize > INDEXNOW_MAX_URLS_PER_REQUEST
  ) {
    throw new IndexNowError(
      `batchSize must be an integer between 1 and ${INDEXNOW_MAX_URLS_PER_REQUEST} (got ${batchSize}).`,
    )
  }

  const uniqueSorted = [...new Set(urls)].sort()
  const batches = []
  for (let index = 0; index < uniqueSorted.length; index += batchSize) {
    batches.push(uniqueSorted.slice(index, index + batchSize))
  }
  return batches
}

export const parseRetryAfterMs = (headerValue, nowMs = Date.now()) => {
  if (headerValue == null) return null
  const value = String(headerValue).trim()
  if (!value) return null

  if (/^\d+$/.test(value)) {
    return parseInt(value, 10) * 1000
  }

  const timestamp = Date.parse(value)
  if (!Number.isNaN(timestamp)) {
    return Math.max(0, timestamp - nowMs)
  }

  return null
}

export const getIndexNowStatusInfo = (status) => {
  switch (status) {
    case 200:
      return {
        label: '200 OK',
        description: 'URL(s) submitted successfully; IndexNow received the request.',
      }
    case 202:
      return {
        label: '202 Accepted',
        description: 'URL(s) received. IndexNow key validation is pending (accepted and queued by IndexNow).',
      }
    case 400:
      return {
        label: '400 Bad Request',
        description: 'Invalid request format. Verify JSON body contains host, key, keyLocation and urlList, with Content-Type: application/json; charset=utf-8.',
      }
    case 403:
      return {
        label: '403 Forbidden',
        description: 'IndexNow key is not valid (key file not found, not reachable with HTTP 200, or file content does not match the key).',
      }
    case 422:
      return {
        label: '422 Unprocessable Entity',
        description: 'Submitted URLs do not belong to the declared host, or key/schema does not match IndexNow protocol rules.',
      }
    case 429:
      return {
        label: '429 Too Many Requests',
        description: 'Too many requests (rate limit or potential spam/quota limit). Respect Retry-After and back off before retrying.',
      }
    default:
      return {
        label: `HTTP ${status}`,
        description: 'Unexpected response from the IndexNow endpoint.',
      }
  }
}

const buildPayload = (urls, { host, key, keyLocation }) => ({
  host,
  key,
  keyLocation,
  urlList: [...new Set(urls)],
})

export const submitIndexNowBatch = async (
  urls,
  {
    endpoint = INDEXNOW_ENDPOINT,
    host = INDEXNOW_HOST,
    key = INDEXNOW_KEY,
    keyLocation = INDEXNOW_KEY_LOCATION,
    maxUrlsPerRequest = INDEXNOW_MAX_URLS_PER_REQUEST,
    fetchImpl = globalThis.fetch,
    sleepImpl = sleep,
    randomImpl = Math.random,
    logger = console,
    maxRetries = Number(process.env.INDEXNOW_MAX_RETRIES ?? 3),
    baseDelayMs = 3000,
    maxRetryDelayMs = 120000,
    requestTimeoutMs = 30000,
  } = {},
) => {
  if (!Array.isArray(urls) || urls.length === 0) {
    throw new IndexNowError('Refusing to submit an empty URL list.')
  }
  if (!isValidIndexNowKey(key)) {
    throw new IndexNowError('IndexNow key must be 8–128 letters, digits or hyphens.')
  }
  if (maxUrlsPerRequest > INDEXNOW_MAX_URLS_PER_REQUEST) {
    throw new IndexNowError(
      `maxUrlsPerRequest cannot exceed ${INDEXNOW_MAX_URLS_PER_REQUEST}.`,
    )
  }

  const urlList = [...new Set(urls)]
  if (urlList.length > maxUrlsPerRequest) {
    throw new IndexNowError(
      `A single IndexNow request cannot exceed ${maxUrlsPerRequest} URLs (got ${urlList.length}). Use submitUrlBatches for chunking.`,
    )
  }

  const invalidUrls = urlList
    .map((url) => ({ url, check: validateCandidateUrl(url, { expectedHost: host }) }))
    .filter(({ check }) => !check.valid)

  if (invalidUrls.length > 0) {
    throw new IndexNowError(
      `Refusing to send invalid or non-canonical-host URLs to IndexNow:\n${invalidUrls
        .slice(0, 10)
        .map(({ url, check }) => `  - ${url}: ${check.reasons.join(' ')}`)
        .join('\n')}`,
      { status: 0 },
    )
  }

  if (host !== INDEXNOW_HOST) {
    throw new IndexNowError(
      `Refusing to submit for host "${host}"; production host is locked to "${INDEXNOW_HOST}".`,
    )
  }

  const parsedKeyLocation = new URL(keyLocation)
  if (parsedKeyLocation.hostname !== host || parsedKeyLocation.protocol !== 'https:') {
    throw new IndexNowError(
      `keyLocation must be an https URL on ${host} (got ${keyLocation}).`,
    )
  }

  const payload = buildPayload(urlList, { host, key, keyLocation })
  const body = JSON.stringify(payload)
  const attemptsAllowed = Math.max(0, Number(maxRetries) || 0) + 1

  for (let attemptIndex = 0; attemptIndex < attemptsAllowed; attemptIndex += 1) {
    const attempt = attemptIndex + 1
    let response

    try {
      response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
        body,
        signal: AbortSignal.timeout(requestTimeoutMs),
      })
    } catch (cause) {
      if (attemptIndex < attemptsAllowed - 1) {
        const delayMs = Math.min(maxRetryDelayMs, baseDelayMs * 2 ** attemptIndex)
        logger.warn?.(
          `IndexNow network error (${cause?.message ?? cause}); retrying attempt ${attempt + 1}/${attemptsAllowed} in ${Math.round(delayMs)} ms.`,
        )
        await sleepImpl(delayMs)
        continue
      }
      throw new IndexNowError(
        `IndexNow request failed with a network/timeout error after ${attempt} attempt(s): ${cause?.message ?? cause}`,
        { status: 0, attempts: attempt, cause },
      )
    }

    const status = response.status
    const responseBody = (await response.text().catch(() => '')).slice(0, 1000)

    if (status === 200 || status === 202) {
      const info = getIndexNowStatusInfo(status)
      const result = {
        ok: true,
        accepted: true,
        status,
        code: status === 200 ? 'OK' : 'Accepted',
        pendingKeyValidation: status === 202,
        urlCount: urlList.length,
        urls: urlList,
        attempts: attempt,
        responseBody,
        message: `${info.label}: ${info.description}`,
      }
      logger.log?.(
        `IndexNow ${result.message} (${urlList.length} URL(s), attempt ${attempt}).${status === 202 ? ` Key file must stay reachable at ${keyLocation}.` : ''}`,
      )
      return result
    }

    const retryableStatus = status === 429 || (status >= 500 && status <= 599)

    if (retryableStatus) {
      const info = getIndexNowStatusInfo(status)
      const retryAfterHeader = response.headers.get('retry-after')
      const retryAfterMs = parseRetryAfterMs(retryAfterHeader)

      if (retryAfterMs !== null && retryAfterMs > maxRetryDelayMs) {
        throw new IndexNowError(
          `${info.label}: ${info.description} Server asked to wait ${Math.round(retryAfterMs / 1000)}s (Retry-After: ${retryAfterHeader}), which exceeds maxRetryDelayMs (${Math.round(maxRetryDelayMs / 1000)}s). Aborting without retrying early.`,
          { status, attempts: attempt, responseBody },
        )
      }

      if (attemptIndex >= attemptsAllowed - 1) {
        throw new IndexNowError(
          `${info.label}: ${info.description} Retries exhausted after ${attempt} attempt(s). ${responseBody ? `Response: ${responseBody}` : ''}`.trim(),
          { status, attempts: attempt, responseBody },
        )
      }

      const backoffMs = Math.min(maxRetryDelayMs, baseDelayMs * 2 ** attemptIndex)
      const jitterMs = Math.floor(randomImpl() * baseDelayMs * 0.2)
      const delayMs = retryAfterMs ?? backoffMs + jitterMs

      logger.warn?.(
        `IndexNow ${info.label}: ${info.description} Waiting ${Math.round(delayMs)} ms before retry ${attempt + 1}/${attemptsAllowed}.`,
      )
      await sleepImpl(delayMs)
      continue
    }

    const info = getIndexNowStatusInfo(status)
    const extraHint =
      status === 403
        ? ` Verify that ${keyLocation} publicly returns the exact key as UTF-8 plain text with HTTP 200.`
        : status === 422
          ? ` All submitted URLs belong to ${host} in this payload; check IndexNow key/host policy.`
          : ''

    throw new IndexNowError(
      `IndexNow ${info.label}: ${info.description}${extraHint}${responseBody ? ` Response body: ${responseBody}` : ''}`.trim(),
      { status, attempts: attempt, responseBody },
    )
  }

  throw new IndexNowError('IndexNow submission loop ended unexpectedly.')
}

export const submitUrlBatches = async (
  urls,
  {
    batchSize = INDEXNOW_MAX_URLS_PER_REQUEST,
    logger = console,
    ...submitOptions
  } = {},
) => {
  const uniqueUrls = [...new Set(urls)].sort()

  // Validate every URL up front so no partial batch can send a bad URL.
  const invalid = uniqueUrls
    .map((url) => ({ url, check: validateCandidateUrl(url) }))
    .filter(({ check }) => !check.valid)
  if (invalid.length > 0) {
    throw new IndexNowError(
      `Cannot submit: ${invalid.length} URL(s) failed host/canonical shape validation. First: ${invalid[0].url} (${invalid[0].check.reasons.join(' ')})`,
    )
  }

  const batches = chunkUrls(uniqueUrls, batchSize)
  const results = []

  if (batches.length === 0) {
    logger.log?.('IndexNow: 0 eligible URLs to submit.')
    return { totalUrls: 0, batchCount: 0, results }
  }

  logger.log?.(
    `IndexNow: submitting ${uniqueUrls.length} URL(s) in ${batches.length} batch(es) (max ${batchSize} URLs/request).`,
  )

  for (let index = 0; index < batches.length; index += 1) {
    logger.log?.(
      `IndexNow batch ${index + 1}/${batches.length}: ${batches[index].length} URL(s) for ${INDEXNOW_HOST}.`,
    )
    try {
      const result = await submitIndexNowBatch(batches[index], {
        ...submitOptions,
        logger,
      })
      results.push(result)
    } catch (error) {
      error.completedBatches = results
      error.completedUrls = results.reduce((sum, item) => sum + item.urlCount, 0)
      throw error
    }

    // Gentle pacing between large multi-batch submissions.
    if (index < batches.length - 1) {
      const pauseImpl = submitOptions.sleepImpl ?? sleep
      await pauseImpl(1000)
    }
  }

  return {
    totalUrls: uniqueUrls.length,
    batchCount: batches.length,
    results,
  }
}

export const verifyProductionKey = async ({
  key = INDEXNOW_KEY,
  keyLocation = INDEXNOW_KEY_LOCATION,
  fetchImpl = globalThis.fetch,
  timeoutMs = 15000,
} = {}) => {
  let response
  try {
    response = await fetchImpl(keyLocation, {
      method: 'GET',
      redirect: 'manual',
      headers: {
        'Cache-Control': 'no-cache',
        Pragma: 'no-cache',
      },
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch (cause) {
    throw new IndexNowError(
      `Could not fetch public key file ${keyLocation}: ${cause?.message ?? cause}`,
      { cause },
    )
  }

  if (response.status !== 200) {
    const location = response.headers.get('location')
    throw new IndexNowError(
      `Key verification failed at ${keyLocation}: expected HTTP 200 directly (no redirect), got HTTP ${response.status}${location ? ` redirecting to ${location}` : ''}.`,
      { status: response.status },
    )
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (!/text\/plain/i.test(contentType)) {
    throw new IndexNowError(
      `Key file at ${keyLocation} must be served as text/plain (got Content-Type: ${contentType || 'none'}).`,
      { status: 200 },
    )
  }

  const buffer = Buffer.from(await response.arrayBuffer())
  assertExactKeyContent(buffer, key)

  return {
    ok: true,
    url: keyLocation,
    status: response.status,
    contentType,
    bytes: buffer.length,
    body: buffer.toString('utf8'),
  }
}

export const checkLivePage = async (
  url,
  {
    expectedHost = INDEXNOW_HOST,
    fetchImpl = globalThis.fetch,
    timeoutMs = 15000,
  } = {},
) => {
  const shape = validateCandidateUrl(url, { expectedHost })
  if (!shape.valid) {
    return {
      url,
      ok: false,
      status: 0,
      canonical: null,
      robots: '',
      reasons: shape.reasons,
    }
  }

  let response
  try {
    response = await fetchImpl(url, {
      method: 'GET',
      redirect: 'manual',
      headers: { 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch (cause) {
    return {
      url,
      ok: false,
      status: 0,
      canonical: null,
      robots: '',
      reasons: [`Live request failed: ${cause?.message ?? cause}`],
    }
  }

  const reasons = []
  if (response.status !== 200) {
    const location = response.headers.get('location')
    reasons.push(
      `Expected HTTP 200 without redirect, got HTTP ${response.status}${location ? ` -> ${location}` : ''}.`,
    )
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (response.status === 200 && !/text\/html/i.test(contentType)) {
    reasons.push(`Expected text/html response, got "${contentType}".`)
  }

  const xRobotsTag = response.headers.get('x-robots-tag') ?? ''
  if (!isIndexableRobots(xRobotsTag)) {
    reasons.push(`X-Robots-Tag contains noindex (${xRobotsTag}).`)
  }

  let canonical = null
  let robots = ''
  if (response.status === 200) {
    const html = await response.text()
    canonical = getCanonicalFromHtml(html)
    robots = getRobotsFromHtml(html)

    if (!canonical) {
      reasons.push('Page has no <link rel="canonical"> tag.')
    } else if (canonical !== url) {
      reasons.push(`Non-canonical URL: page canonical is "${canonical}", expected "${url}".`)
    }

    if (!isIndexableRobots(robots)) {
      reasons.push(`Meta robots contains noindex (${robots}).`)
    }
  }

  return {
    url,
    ok: reasons.length === 0,
    status: response.status,
    canonical,
    robots,
    xRobotsTag,
    reasons,
  }
}

export const checkRemovedLive = async (
  url,
  {
    expectedHost = INDEXNOW_HOST,
    fetchImpl = globalThis.fetch,
    timeoutMs = 15000,
  } = {},
) => {
  const shape = validateCandidateUrl(url, { expectedHost })
  if (!shape.valid) {
    return {
      url,
      ok: false,
      action: 'error',
      status: 0,
      reason: shape.reasons.join(' '),
    }
  }

  let response
  try {
    response = await fetchImpl(url, {
      method: 'GET',
      redirect: 'manual',
      headers: { 'Cache-Control': 'no-cache' },
      signal: AbortSignal.timeout(timeoutMs),
    })
  } catch (cause) {
    return {
      url,
      ok: false,
      action: 'error',
      status: 0,
      reason: `Live request failed while checking removal: ${cause?.message ?? cause}`,
    }
  }

  const status = response.status
  // Drain body so connections close cleanly.
  await response.text().catch(() => '')

  if (status === 404 || status === 410) {
    return { url, ok: true, action: 'submit-removal', status, reason: 'Confirmed deleted/removed on production.' }
  }

  if (status >= 300 && status < 400) {
    const location = response.headers.get('location')
    return {
      url,
      ok: false,
      action: 'skip-redirect',
      status,
      reason: `Returns HTTP ${status} redirect to ${location ?? 'unknown target'}; redirect URLs are never submitted.`,
    }
  }

  if (status === 200) {
    return {
      url,
      ok: false,
      action: 'error',
      status,
      reason: 'Removed from sitemap, but production URL still returns HTTP 200. Refusing to submit until deletion or noindex status is clear.',
    }
  }

  return {
    url,
    ok: false,
    action: 'error',
    status,
    reason: `Cannot confirm removal: production returned HTTP ${status} (expected 404 or 410).`,
  }
}

export const fetchLiveSitemap = async ({
  sitemapUrl = `${INDEXNOW_ORIGIN}/sitemap.xml`,
  fetchImpl = globalThis.fetch,
  timeoutMs = 20000,
} = {}) => {
  const response = await fetchImpl(sitemapUrl, {
    method: 'GET',
    redirect: 'manual',
    headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
    signal: AbortSignal.timeout(timeoutMs),
  })
  if (response.status !== 200) {
    throw new IndexNowError(
      `Live sitemap fetch failed at ${sitemapUrl}: HTTP ${response.status}.`,
      { status: response.status },
    )
  }
  return parseSitemap(await response.text())
}

export const fetchLiveManifest = async ({
  manifestUrl = `${INDEXNOW_ORIGIN}/indexnow-manifest.json`,
  fetchImpl = globalThis.fetch,
  timeoutMs = 15000,
} = {}) => {
  const cacheBusted = `${manifestUrl}?t=${Date.now()}`
  try {
    const response = await fetchImpl(cacheBusted, {
      method: 'GET',
      redirect: 'manual',
      headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
      signal: AbortSignal.timeout(timeoutMs),
    })
    if (response.status !== 200) {
      return { status: response.status, manifest: null }
    }
    const data = await response.json()
    if (!data || typeof data !== 'object' || !data.pages || typeof data.pages !== 'object') {
      return { status: 200, manifest: null }
    }
    return { status: 200, manifest: data }
  } catch {
    return { status: 0, manifest: null }
  }
}

export const mapWithConcurrency = async (items, concurrency, mapper) => {
  const limit = Math.max(1, Math.floor(concurrency) || 1)
  const results = new Array(items.length)
  let nextIndex = 0

  const worker = async () => {
    while (nextIndex < items.length) {
      const index = nextIndex
      nextIndex += 1
      results[index] = await mapper(items[index], index)
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker()),
  )
  return results
}
