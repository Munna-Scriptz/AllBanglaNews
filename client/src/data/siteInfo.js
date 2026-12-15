/**
 * Single source of truth for human-maintained directory information.
 *
 * All "last verified" and "last reviewed" dates live here so pages, listing
 * cards and structured data never show conflicting "last checked" claims.
 * Publication dates stay with their editorial datasets.
 */
export const LAST_VERIFIED = '2026-12-15'
export const DAILY_NEWSPAPERS_LAST_VERIFIED = '2026-12-15'
export const WORLDWIDE_LAST_VERIFIED = '2026-12-15'
export const TOP_NEWSPAPERS_LAST_VERIFIED = '2026-12-15'
export const TOP_ENGLISH_NEWSPAPERS_LAST_VERIFIED = '2026-12-15'
export const TOPIC_DIRECTORIES_LAST_REVIEWED = '2026-12-15'
export const TV_GUIDE_LAST_REVIEWED = '2026-12-15'

/**
 * Contact mailbox for directory corrections.
 * TODO: Confirm this address is owned and monitored before launch.
 */
export const CONTACT_EMAIL = 'munnascriptz@gmail.com'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** Format an ISO date without relying on the server's locale settings. */
export const formatVerifiedDate = (isoDate = LAST_VERIFIED) => {
  const [year, month, day] = isoDate.split('-').map(Number)

  if (!year || !month || !day || !MONTHS[month - 1]) {
    return isoDate
  }

  return `${day} ${MONTHS[month - 1]} ${year}`
}
