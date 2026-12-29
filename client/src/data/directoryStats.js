import { publications } from './publications.js'

/**
 * Headline directory total.
 *
 * Derived directly from the canonical publications dataset so the hero,
 * directory header, footer, About page, FAQ, page metadata and llms.txt all
 * report the exact same count. Counts are derived, never hand-written.
 */
export const totalOutletCount = publications.length
