/**
 * Checks the eight division pages are genuinely distinct and within limits.
 *
 * Run with: node scripts/check-division-seo.mjs
 *
 * Exits non-zero when:
 *  - two divisions share a title, H1, meta description or intro paragraph
 *  - a title exceeds 60 characters or a description exceeds 155
 *  - an intro is outside 60-90 words
 *  - a title lacks the Bangla label, or an H1 repeats the title
 *  - the Chittagong / Barisal alternate spelling is missing
 *  - a newspaper named in the copy is not in that division's list
 *  - the title or description no longer states the real number of titles
 *  - the generic fallback no longer matches the original template
 */
import { divisions } from '../src/data/localPublications.js'
import { getDivisionCopy } from '../src/data/divisionSeo.js'
import { publications } from '../src/data/publications.js'

const TITLE_MAX = 60
const DESCRIPTION_MAX = 155
const INTRO_MIN_WORDS = 60
const INTRO_MAX_WORDS = 90

const ALT_SPELLINGS = {
  chattogram: 'Chittagong',
  barishal: 'Barisal',
}

// Newspaper names written into the copy, verified against the real list below.
const NAMED_TITLES = {
  dhaka: ['Dhaka Protidin', 'Amar Bikrampur', 'Faridpur News'],
  chattogram: [
    'Dainik Azadi',
    'Dainik Purbokone',
    'Amader Ramu',
    'Chakaria News',
  ],
  rajshahi: ['Daily Karatoa', 'Sonali Sangbad', 'Bogra Sangbad'],
  khulna: ['Dainik Purbanchal', 'Dainik Kalyan'],
  barishal: ['Amader Barisal', 'Barishal Times', 'Ajker Bhola'],
  sylhet: ['Sylheter Dak', 'Daily Sylhet', 'Daily Jalalabad'],
  rangpur: ['Rangpur Times', 'Dinajpur Barta24', 'Panchagarh News'],
  mymensingh: [
    'Mymensingh Barta',
    'Mymensingh Live',
    'Ajker Jamalpur',
    'Jamalpur News',
    'Netrokona News24',
    'Sherpur News24',
  ],
}

const errors = []
const rows = []
const seen = { title: [], heading: [], description: [], intro: [] }

const wordCount = (value) => value.trim().split(/\s+/).length

for (const division of divisions) {
  const copy = getDivisionCopy(division.id)
  const items = publications.filter(
    (item) => item.category === 'local' && item.division === division.id,
  )
  const names = new Set(items.map((item) => item.name))

  if (!copy) {
    errors.push(`${division.id}: no copy returned`)
    continue
  }

  for (const key of ['title', 'heading', 'description', 'intro']) {
    if (!copy[key] || !copy[key].trim()) {
      errors.push(`${division.id}: ${key} is empty`)
    }
    seen[key].push({ id: division.id, value: copy[key] })
  }

  const introWords = wordCount(copy.intro)

  rows.push({
    division: division.label,
    title: `${copy.title} (${copy.title.length})`,
    h1: copy.heading,
    description: `${copy.description} (${copy.description.length})`,
    introWords,
  })

  if (copy.title.length > TITLE_MAX) {
    errors.push(`${division.id}: title is ${copy.title.length} chars (max ${TITLE_MAX})`)
  }
  if (copy.description.length > DESCRIPTION_MAX) {
    errors.push(
      `${division.id}: description is ${copy.description.length} chars (max ${DESCRIPTION_MAX})`,
    )
  }
  if (introWords < INTRO_MIN_WORDS || introWords > INTRO_MAX_WORDS) {
    errors.push(
      `${division.id}: intro is ${introWords} words (allowed ${INTRO_MIN_WORDS}-${INTRO_MAX_WORDS})`,
    )
  }
  if (!copy.title.includes(division.banglaLabel)) {
    errors.push(`${division.id}: title is missing the Bangla label`)
  }
  if (copy.heading === copy.title) {
    errors.push(`${division.id}: H1 is identical to the title`)
  }
  if (!copy.heading.includes(division.label)) {
    errors.push(`${division.id}: H1 does not include "${division.label}"`)
  }
  if (!copy.title.includes(String(items.length))) {
    errors.push(`${division.id}: title does not state the real total (${items.length})`)
  }
  if (!copy.description.includes(String(items.length))) {
    errors.push(
      `${division.id}: description does not state the real total (${items.length})`,
    )
  }

  const alternate = ALT_SPELLINGS[division.id]
  if (
    alternate &&
    !`${copy.title} ${copy.description} ${copy.intro}`.includes(alternate)
  ) {
    errors.push(`${division.id}: alternate spelling "${alternate}" is missing`)
  }

  for (const name of NAMED_TITLES[division.id] ?? []) {
    if (!names.has(name)) {
      errors.push(`${division.id}: named title "${name}" is not in the division list`)
    } else if (!copy.intro.includes(name) && !copy.lead.includes(name)) {
      errors.push(`${division.id}: named title "${name}" is not mentioned in the copy`)
    }
  }
}

for (const [key, entries] of Object.entries(seen)) {
  const groups = new Map()
  for (const { id, value } of entries) {
    const ids = groups.get(value) ?? []
    ids.push(id)
    groups.set(value, ids)
  }

  for (const [value, ids] of groups) {
    if (ids.length > 1) {
      errors.push(`${key} is shared by ${ids.join(', ')}: ${JSON.stringify(value)}`)
    }
  }
}

// Fallback must still produce the original generic template.
const fallbackDivision = {
  id: 'test-division',
  label: 'Test',
  banglaLabel: 'টেস্ট',
  districts: ['One', 'Two'],
  districtsCovered: [],
  items: [],
}
const fallback = getDivisionCopy(fallbackDivision)
const expectedFallback = {
  title: 'Test Newspapers — All Regional Test Titles',
  heading: 'Local Newspapers in Test Division',
}
for (const [key, value] of Object.entries(expectedFallback)) {
  if (fallback?.[key] !== value) {
    errors.push(`fallback ${key} changed: ${JSON.stringify(fallback?.[key])}`)
  }
}

console.table(rows)

if (errors.length > 0) {
  console.error('\nDivision SEO check failed:')
  for (const error of errors) console.error(` - ${error}`)
  process.exit(1)
}

console.log(
  `\nAll ${divisions.length} division pages pass: unique title, H1, description and intro; title <= ${TITLE_MAX} chars; description <= ${DESCRIPTION_MAX} chars; intro ${INTRO_MIN_WORDS}-${INTRO_MAX_WORDS} words.`,
)
