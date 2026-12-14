import {
  DAILY_NEWSPAPERS_PATH,
  dailyNewspapers,
} from './dailyNewspapers.js'
import { getCategory, getCategoryCount } from './publications.js'

/**
 * Hand-ordered navigation list used by the global nav, mobile menu, footer and
 * homepage category browse UI. It deliberately does not define routes or SEO
 * metadata: the business category still has its own indexed page, it is simply
 * no longer surfaced in navigation. Change the order below by hand.
 */
export const DAILY_NAV_ID = 'daily-newspapers'

const dailyNavCategory = {
  id: DAILY_NAV_ID,
  label: 'Daily Newspapers',
  shortLabel: 'Daily',
  path: DAILY_NEWSPAPERS_PATH,
  icon: 'Newspaper',
  description:
    'Verified daily Bangla and English newspapers from Bangladesh, each linked to its official website.',
  countLabel: 'daily newspapers',
  meta: 'Daily editions',
  linkOnly: true,
}

const browseOrder = [
  'all',
  'bangla',
  'english',
  DAILY_NAV_ID,
  'epaper',
  'tv',
  'online',
  'local',
  'international',
  'radio',
  'magazines',
  'agencies',
]

export const browseCategories = browseOrder.map((id) =>
  id === DAILY_NAV_ID ? dailyNavCategory : getCategory(id),
)

export const getNavigationCount = (categoryId) =>
  categoryId === DAILY_NAV_ID
    ? dailyNewspapers.length
    : getCategoryCount(categoryId)

export const getNavigationPublications = (categoryId) =>
  categoryId === DAILY_NAV_ID
    ? dailyNewspapers.map((entry) => entry.publication)
    : null
