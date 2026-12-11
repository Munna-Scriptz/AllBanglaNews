import { publications } from './publications.js'
import { topicDirectoryList } from './topicDirectories.js'

/**
 * Headline directory totals.
 *
 * The main directory record count is the base figure. Topic directories also
 * introduce specialist publications, platforms and official sources that do
 * not have a record in the main directory yet, so they are counted once here
 * and reused by the hero, footer, mobile menu, About page, FAQ, page metadata
 * and llms.txt. Counts are derived, never hand-written.
 */

const hostnameOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// Same outlet across subdomains (for example bdnews24.com and
// bangla.bdnews24.com) must not be counted twice.
const isSameOutlet = (left, right) =>
  Boolean(left && right) &&
  (left === right || left.endsWith(`.${right}`) || right.endsWith(`.${left}`))

const publicationIds = new Set(publications.map((publication) => publication.id))
const publicationHosts = publications
  .map((publication) => hostnameOf(publication.website))
  .filter(Boolean)

const topicOnlyHosts = new Set()

for (const directory of topicDirectoryList) {
  for (const entry of directory.entries) {
    if (entry.publicationId && publicationIds.has(entry.publicationId)) continue

    const host = hostnameOf(entry.url)
    if (!host) continue
    if (publicationHosts.some((known) => isSameOutlet(known, host))) continue

    topicOnlyHosts.add(host)
  }
}

/** Specialist, platform and official sources added through topic directories. */
export const topicSourceCount = topicOnlyHosts.size

/** Every distinct outlet the site links to, counted once. */
export const totalOutletCount = publications.length + topicSourceCount
