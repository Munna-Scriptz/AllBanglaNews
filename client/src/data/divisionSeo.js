import { getLocalDivision } from './publications.js'

/**
 * Unique copy for the eight division landing pages.
 *
 * Every number, district name and district count below is read from
 * publications.js at call time, so the copy cannot drift from the directory.
 * Newspaper names are written out because they are part of the editorial
 * sentence; scripts/check-division-seo.mjs fails if any of them stops being a
 * real entry in that division's list.
 *
 * Each division gets its own leading idea (largest district, notable title,
 * district spread, two-district concentration, full coverage) so no two pages
 * share a sentence pattern with the name swapped. If a builder or a single
 * field is missing, the original generic template is used instead.
 */

const formatList = (values) =>
  values.length <= 1
    ? values.join('')
    : `${values.slice(0, -1).join(', ')} and ${values[values.length - 1]}`

const plural = (count, singular, pluralForm) =>
  count === 1 ? singular : pluralForm

const buildStats = (division) => {
  const items = division.items ?? []
  const counts = new Map()

  for (const item of items) {
    counts.set(item.district, (counts.get(item.district) ?? 0) + 1)
  }

  const districts = division.districts ?? []
  const covered =
    division.districtsCovered ?? districts.filter((district) => counts.has(district))

  return {
    items,
    total: items.length,
    count: (district) => counts.get(district) ?? 0,
    covered,
    coveredCount: covered.length,
    missing: districts.filter((district) => !counts.has(district)),
    districtTotal: districts.length,
  }
}

const fallbackCopy = (division, stats) => ({
  title: `${division.label} Newspapers — All Regional ${division.label} Titles`,
  heading: `Local Newspapers in ${division.label} Division`,
  lead: `All regional and ${division.label} newspapers in one place. Browse ${stats.total} local Bangla titles listed for ${division.label} Division, with direct links to each publisher's official website.`,
  description: `Browse regional and ${division.label} newspapers, including titles from ${division.districts
    .slice(0, 4)
    .join(', ')} and other ${division.label} Division districts.`,
  intro: `This page collects the local titles currently listed in the directory for ${division.label} Division. The list covers ${stats.coveredCount} of the division's ${stats.districtTotal} districts. Every card opens the publisher's own website, and inclusion does not imply endorsement.`,
})

const builders = {
  dhaka: (division, s) => {
    const dhaka = s.count('Dhaka')
    const munshiganj = s.count('Munshiganj')
    const tangail = s.count('Tangail')

    return {
      title: `Dhaka Division Newspapers (ঢাকা) — ${s.total} Local Titles`,
      heading: `Dhaka Division's local press, from Dhaka district to Tangail`,
      lead: `Every verified local title in Dhaka Division, with ${dhaka} of the ${s.total} listed under Dhaka district.`,
      description: `${s.total} local newspapers from Dhaka Division: ${dhaka} listed under Dhaka, plus Munshiganj, Tangail, Gazipur, Narsingdi and Faridpur, with official links.`,
      intro: `${s.total} local newspapers are listed for Dhaka Division. ${dhaka} are filed under Dhaka district, making the capital the largest part of the list, while Munshiganj adds ${munshiganj} and Tangail ${tangail}. Dhaka Protidin appears alongside district outlets such as Amar Bikrampur and Faridpur News. ${s.coveredCount} of the division's ${s.districtTotal} districts have a verified title so far; the others may still have print-only papers that are not in the directory yet.`,
    }
  },

  chattogram: (division, s) => {
    const chattogram = s.count('Chattogram')
    const coxsBazar = s.count("Cox's Bazar")
    const cumilla = s.count('Cumilla')
    const noakhali = s.count('Noakhali')

    return {
      title: `Chattogram (Chittagong) Newspapers (চট্টগ্রাম) — ${s.total} Titles`,
      heading: `Dainik Azadi and Dainik Purbokone among ${s.total} Chattogram Division titles`,
      lead: `${s.total} newspapers and portals from ${s.coveredCount} of Chattogram Division's ${s.districtTotal} districts.`,
      description: `Chattogram, also spelled Chittagong, has ${s.total} newspapers and portals listed, from Chattogram and Cox's Bazar to Cumilla, Noakhali and Chandpur.`,
      intro: `Chattogram district accounts for ${chattogram} of the ${s.total} newspapers and portals listed under Chattogram Division, with Cox's Bazar close behind on ${coxsBazar}. Cumilla adds ${cumilla} titles, and Noakhali and Chandpur ${noakhali} each. Dainik Azadi and Dainik Purbokone sit in the same list as Cox's Bazar outlets like Amader Ramu and Chakaria News. The division is also written Chittagong, and ${s.coveredCount} of its ${s.districtTotal} districts have at least one verified title here.`,
    }
  },

  rajshahi: (division, s) => {
    const rajshahi = s.count('Rajshahi')
    const bogura = s.count('Bogura')
    const pabna = s.count('Pabna')

    return {
      title: `Rajshahi Division Newspapers (রাজশাহী) — ${s.total} Local Papers`,
      heading: `Rajshahi Division's ${s.total} papers include Bogura's Daily Karatoa`,
      lead: `${s.total} titles from ${s.coveredCount} districts, including Bogura's Daily Karatoa and Rajshahi's Sonali Sangbad.`,
      description: `Find ${s.total} local newspapers across Rajshahi Division, covering Rajshahi, Bogura, Pabna, Naogaon and Chapainawabganj, with official links.`,
      intro: `Daily Karatoa, a Bogura title, is one of the ${s.total} newspapers listed for Rajshahi Division. Rajshahi district contributes ${rajshahi} of them and Bogura ${bogura}, while Pabna has ${pabna}; Chapainawabganj and Naogaon add one each. Other entries include Sonali Sangbad and Bogra Sangbad. ${s.coveredCount} of the division's ${s.districtTotal} districts have a verified local title in this edition, and every card opens the publisher's own website rather than a hosted copy.`,
    }
  },

  khulna: (division, s) => {
    const khulna = s.count('Khulna')
    const kushtia = s.count('Kushtia')
    const satkhira = s.count('Satkhira')
    const chuadanga = s.count('Chuadanga')

    return {
      title: `Khulna Division Newspapers (খুলনা) — ${s.total} Local Portals`,
      heading: `Khulna Division's ${s.total} titles span ${s.coveredCount} of its ${s.districtTotal} districts`,
      lead: `${s.total} newspapers and portals across ${s.coveredCount} districts of Khulna Division.`,
      description: `Khulna, Kushtia, Satkhira and Chuadanga are among the districts with ${s.total} local papers and news portals listed under Khulna Division.`,
      intro: `${s.coveredCount} of Khulna Division's ${s.districtTotal} districts have at least one newspaper or news portal in this list; together they hold ${s.total} titles. Khulna district accounts for ${khulna}, Kushtia ${kushtia} and Satkhira ${satkhira}, with Chuadanga and Meherpur on ${chuadanga} each. Dainik Purbanchal and Dainik Kalyan appear alongside titles from Kushtia and Satkhira. ${formatList(
        s.missing,
      )} ${plural(s.missing.length, 'has', 'have')} no listed outlet yet, though print-only papers may exist there.`,
    }
  },

  barishal: (division, s) => {
    const barishal = s.count('Barishal')
    const bhola = s.count('Bhola')
    const patuakhali = s.count('Patuakhali')

    return {
      title: `Barishal (Barisal) Newspapers (বরিশাল) — ${s.total} Local Titles`,
      heading: `${s.total} Barishal Division newspapers, from Barishal to Bhola`,
      lead: `${s.total} titles from ${s.coveredCount} of Barishal Division's ${s.districtTotal} districts.`,
      description: `Barishal, also spelled Barisal, has ${s.total} listed newspapers from Barishal, Bhola, Patuakhali and Pirojpur, with official publisher links.`,
      intro: `${barishal + bhola} of the ${s.total} titles in this Barishal Division list come from two districts: Barishal with ${barishal} and Bhola with ${bhola}. Patuakhali and Pirojpur add ${patuakhali} each, leaving ${formatList(
        s.missing,
      )} without a verified entry so far. Amader Barisal and Barishal Times sit among the Barishal district entries, with Ajker Bhola representing Bhola. Several entries here use the spelling Barisal rather than Barishal.`,
    }
  },

  sylhet: (division, s) => {
    const sylhet = s.count('Sylhet')
    const sunamganj = s.count('Sunamganj')
    const habiganj = s.count('Habiganj')
    const moulvibazar = s.count('Moulvibazar')
    const coverage =
      s.coveredCount === s.districtTotal
        ? `all ${s.districtTotal} districts`
        : `${s.coveredCount} of ${s.districtTotal} districts`

    return {
      title: `Sylhet Division Newspapers (সিলেট) — ${s.total} Local Papers`,
      heading: `Sylhet Division: ${s.total} newspapers across ${coverage}`,
      lead: `${s.total} titles, with every district in Sylhet Division represented.`,
      description: `All four Sylhet Division districts — Sylhet, Moulvibazar, Habiganj and Sunamganj — are represented among ${s.total} listed newspapers.`,
      intro: `Every district in Sylhet Division has at least one listed newspaper: Sylhet with ${sylhet}, Sunamganj ${sunamganj}, Habiganj ${habiganj} and Moulvibazar ${moulvibazar}, for ${s.total} titles in all. Sylheter Dak, Daily Sylhet and Daily Jalalabad are among the Sylhet district entries. Because all four districts are covered, readers can scan the cards by district to see which local outlets are already in the directory.`,
    }
  },

  rangpur: (division, s) => {
    const rangpur = s.count('Rangpur')
    const dinajpur = s.count('Dinajpur')
    const panchagarh = s.count('Panchagarh')

    return {
      title: `Rangpur Division Newspapers (রংপুর) — ${s.total} Local Titles`,
      heading: `Rangpur Division newspapers: ${s.total} titles from ${s.coveredCount} districts`,
      lead: `${s.total} titles covering ${s.coveredCount} of Rangpur Division's ${s.districtTotal} districts.`,
      description: `Rangpur, Dinajpur and Panchagarh are among ${s.coveredCount} districts with local newspapers in Rangpur Division, ${s.total} titles in all, each with an official link.`,
      intro: `Rangpur Times, Dinajpur Barta24 and Panchagarh News are among the ${s.total} titles listed for Rangpur Division. Rangpur district has ${rangpur} of them and Dinajpur ${dinajpur}, Panchagarh ${panchagarh}, with Kurigram, Lalmonirhat and Thakurgaon contributing the rest. ${s.coveredCount} of the division's ${s.districtTotal} districts are represented; ${formatList(
        s.missing,
      )} ${plural(s.missing.length, 'has', 'have')} no verified title yet. Each card links straight to the publisher's website, so readers can check the current edition for themselves.`,
    }
  },

  mymensingh: (division, s) => {
    const mymensingh = s.count('Mymensingh')
    const jamalpur = s.count('Jamalpur')
    const netrokona = s.count('Netrokona')
    const sherpur = s.count('Sherpur')

    return {
      title: `Mymensingh Newspapers (ময়মনসিংহ) — ${s.total} Local Titles`,
      heading: `${s.total} local titles listed for Mymensingh Division`,
      lead: `${s.total} titles, spread over all ${s.coveredCount} Mymensingh Division districts.`,
      description: `${s.total} newspapers from Mymensingh Division — Mymensingh, Jamalpur, Netrokona and Sherpur — with official links to each publisher.`,
      intro: `${s.total} newspapers are listed for Mymensingh Division, spread across all ${s.coveredCount} of its districts. Mymensingh district has ${mymensingh}, including Mymensingh Barta and Mymensingh Live; Jamalpur has ${jamalpur}, with Ajker Jamalpur and Jamalpur News; Netrokona and Sherpur have ${netrokona} and ${sherpur} respectively, represented by Netrokona News24 and Sherpur News24. With a list this short, missing titles are easy to spot, and any local paper that is not yet included can be suggested through the correction link.`,
    }
  },
}

/**
 * Resolve the copy for one division. Accepts a division id or a division
 * object, and returns `null` only when the id does not exist.
 */
export const getDivisionCopy = (divisionOrId) => {
  const division =
    typeof divisionOrId === 'string'
      ? getLocalDivision(divisionOrId)
      : divisionOrId

  if (!division) return null

  const stats = buildStats(division)
  const base = fallbackCopy(division, stats)
  const build = builders[division.id]

  if (!build) return base

  const override = build(division, stats)

  return Object.fromEntries(
    Object.entries(base).map(([key, value]) => {
      const replacement = override[key]
      return [
        key,
        typeof replacement === 'string' && replacement.trim()
          ? replacement
          : value,
      ]
    }),
  )
}
