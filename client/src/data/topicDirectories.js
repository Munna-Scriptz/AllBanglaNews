import { publications } from './publications.js'

/**
 * Curated topic directories for entertainment and sports coverage.
 *
 * Two rules govern this data:
 *   1. Every listing links to a publisher-owned page. Where a publisher has a
 *      dedicated topic section, that section is the destination rather than the
 *      homepage, so visitors land on relevant coverage straight away.
 *   2. Nothing is ranked. The order inside each section is editorial and makes
 *      no claim about traffic, circulation or audience size.
 *
 * Logos are never invented: an entry reuses the logo already stored for the
 * matching publication record. Outlets that are not in the main directory fall
 * back to the typographic tile rendered by PublicationLogo.
 */

export const TOPIC_DIRECTORIES_LAST_REVIEWED = '2026-12-10'

export const ENTERTAINMENT_PATH = '/entertainment-news'
export const SPORTS_PATH = '/sports-newspapers'

const publicationById = new Map(
  publications.map((publication) => [publication.id, publication]),
)

const resolvePublication = (entry) => {
  const existing = entry.publicationId
    ? publicationById.get(entry.publicationId)
    : null

  if (existing) return existing

  return {
    id: entry.id,
    name: entry.name,
    banglaName: entry.banglaName ?? null,
    website: entry.url,
    language: entry.language,
    logo: entry.logo ?? null,
  }
}

const buildEntries = (entries) =>
  entries.map((entry) => ({
    ...entry,
    publication: resolvePublication(entry),
  }))

const entertainmentSources = [
  {
    id: 'cinemawala-news',
    group: 'specialist',
    name: 'Cinemawala News',
    url: 'https://cinemawalanews.com/',
    language: 'Bangla',
    type: 'Specialist entertainment portal',
    topics: ['Cinema', 'OTT', 'Television', 'Music', 'Theatre', 'Celebrities'],
    note: 'Bangla entertainment portal covering cinema, OTT releases, television, music, theatre and celebrity news.',
  },
  {
    id: 'chobir-kagoj',
    group: 'specialist',
    name: 'Chobir Kagoj',
    banglaName: 'ছবির কাগজ',
    url: 'https://chobirkagoj.com/',
    language: 'Bangla',
    type: 'Specialist entertainment portal',
    topics: ['Culture', 'Cinema', 'Arts', 'Entertainment'],
    note: 'Culture and entertainment publication covering films, television, arts and creative storytelling.',
  },
  {
    id: 'prothom-alo-entertainment',
    publicationId: 'prothom-alo',
    group: 'section',
    name: 'Prothom Alo',
    url: 'https://www.prothomalo.com/entertainment',
    language: 'Bangla',
    type: 'Newspaper section',
    sectionLabel: 'Entertainment',
    topics: ['Dhallywood', 'OTT', 'Television', 'Music', 'Drama'],
  },
  {
    id: 'bangla-tribune-entertainment',
    publicationId: 'bangla-tribune',
    group: 'section',
    name: 'Bangla Tribune',
    url: 'https://www.banglatribune.com/entertainment',
    language: 'Bangla',
    type: 'Online news section',
    sectionLabel: 'Entertainment',
    topics: ['Cinema', 'OTT', 'Music', 'Stage', 'Television'],
  },
  {
    id: 'jago-news-24-entertainment',
    publicationId: 'jago-news24',
    group: 'section',
    name: 'Jago News 24',
    url: 'https://www.jagonews24.com/entertainment',
    language: 'Bangla',
    type: 'Online news section',
    sectionLabel: 'Entertainment',
    topics: ['Showbiz', 'Celebrities', 'Movies', 'Television'],
  },
  {
    id: 'dhaka-post-entertainment',
    publicationId: 'dhaka-post',
    group: 'section',
    name: 'Dhaka Post',
    url: 'https://www.dhakapost.com/entertainment',
    language: 'Bangla',
    type: 'Online news section',
    sectionLabel: 'Entertainment',
    topics: ['Dhallywood', 'Bollywood', 'Hollywood', 'Celebrities'],
  },
  {
    id: 'risingbd-entertainment',
    publicationId: 'risingbd',
    group: 'section',
    name: 'RisingBD',
    url: 'https://www.risingbd.com/entertainment',
    language: 'Bangla',
    type: 'Online news section',
    sectionLabel: 'Entertainment',
    topics: ['Celebrity news', 'Films', 'Television', 'Showbiz'],
  },
  {
    id: 'channel-i-entertainment',
    publicationId: 'channel-i',
    group: 'section',
    name: 'Channel i Online',
    url: 'https://www.channelionline.com/category/entertainment/',
    language: 'Bangla',
    type: 'TV network section',
    sectionLabel: 'Entertainment',
    topics: ['Entertainment', 'Showbiz', 'Cinema', 'Television'],
  },
  {
    id: 'rtv-entertainment',
    publicationId: 'rtv',
    group: 'section',
    name: 'RTV Online',
    url: 'https://rtvonline.com/entertainment',
    language: 'Bangla',
    type: 'TV network section',
    sectionLabel: 'Entertainment',
    topics: ['Celebrity news', 'Cinema', 'Television', 'Showbiz'],
  },
  {
    id: 'the-daily-star-entertainment',
    publicationId: 'the-daily-star',
    group: 'section',
    name: 'The Daily Star',
    url: 'https://www.thedailystar.net/entertainment',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Entertainment',
    topics: ['Television', 'Film', 'Music', 'Theatre', 'Showbiz'],
  },
  {
    id: 'dhaka-tribune-showtime',
    publicationId: 'dhaka-tribune',
    group: 'section',
    name: 'Dhaka Tribune',
    url: 'https://www.dhakatribune.com/showtime',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Showtime',
    topics: ['Film', 'Music', 'Culture', 'Celebrities'],
  },
  {
    id: 'jugantor-entertainment',
    publicationId: 'jugantor',
    group: 'section',
    name: 'Jugantor',
    url: 'https://www.jugantor.com/entertainment',
    language: 'Bangla',
    type: 'Newspaper section',
    sectionLabel: 'Dhallywood',
    topics: ['Dhallywood', 'Bangla cinema', 'Actors', 'Showbiz'],
  },
  {
    id: 'daily-sun-entertainment',
    publicationId: 'daily-sun',
    group: 'section',
    name: 'Daily Sun',
    url: 'https://www.daily-sun.com/entertainment',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Entertainment',
    topics: ['Dhallywood', 'Film industry', 'Actors', 'Entertainment'],
  },
]

const sportsSources = [
  {
    id: 'bdcrictime',
    publicationId: 'exp-bdcrictime-com',
    group: 'specialist',
    name: 'BDCricTime',
    url: 'https://bdcrictime.com/',
    language: 'Bangla',
    type: 'Cricket specialist',
    topics: [
      'Cricket',
      'Live scores',
      'Commentary',
      'Fixtures',
      'Statistics',
      'Player profiles',
    ],
    note: 'Cricket-focused publication with live scorecards, commentary, fixtures, statistics and player profiles.',
  },
  {
    id: 'cricfrenzy',
    publicationId: 'exp-cricfrenzy-com',
    group: 'specialist',
    name: 'Cricfrenzy',
    url: 'https://cricfrenzy.com/',
    language: 'Bangla',
    type: 'Cricket specialist',
    topics: [
      'Cricket',
      'Bangladesh cricket',
      'BPL',
      'International cricket',
      'Interviews',
      'Match analysis',
    ],
    note: 'Cricket-first newsroom covering Bangladesh and international cricket, interviews and match analysis.',
  },
  {
    id: 'sportsmail24',
    publicationId: 'exp-sportsmail24-com',
    group: 'specialist',
    name: 'SportsMail24',
    url: 'https://www.sportsmail24.com/',
    language: 'Bangla',
    type: 'Multi-sport portal',
    topics: [
      'Cricket',
      'Football',
      'Interviews',
      'Sports features',
      'National sports',
    ],
    note: 'Multi-sport outlet publishing match reports, interviews and features from Bangladesh and abroad.',
  },
  {
    id: 'crifo-sports',
    publicationId: 'exp-crifosports-com',
    group: 'specialist',
    name: 'Crifo Sports',
    url: 'https://www.crifosports.com/',
    language: 'Bangla',
    type: 'Multi-sport portal',
    topics: [
      'Cricket',
      'Football',
      'Hockey',
      'Basketball',
      'Badminton',
      'Tennis',
      'Athletics',
    ],
    note: 'Dedicated sports outlet covering cricket, football, hockey, basketball, badminton, tennis and athletics.',
  },
  {
    id: 'khelar-desh',
    group: 'specialist',
    name: 'Khelar Desh',
    banglaName: 'খেলার দেশ',
    url: 'https://www.khelardesh.com/',
    language: 'Bangla',
    type: 'Multi-sport portal',
    topics: [
      'Football',
      'Cricket',
      'International sports',
      'Bangladesh sports',
    ],
    note: 'Independent Bangladeshi sports portal covering football, cricket and international sporting events.',
  },
  {
    id: 't-sports',
    publicationId: 'exp-tsports-com',
    group: 'specialist',
    name: 'T Sports',
    url: 'https://www.tsports.com/',
    language: 'Bangla',
    type: 'Sports broadcaster',
    topics: [
      'Live sports',
      'Broadcasts',
      'Match schedules',
      'Results',
      'Highlights',
      'Sports news',
    ],
    note: 'Sports broadcaster whose site carries sports news, match schedules, results and highlights.',
  },
  {
    id: 'prothom-alo-sports',
    publicationId: 'prothom-alo',
    group: 'section',
    name: 'Prothom Alo',
    url: 'https://www.prothomalo.com/sports',
    language: 'Bangla',
    type: 'Newspaper section',
    sectionLabel: 'Sports',
    topics: [
      'Cricket',
      'Football',
      'International sports',
      'Bangladesh sports',
    ],
  },
  {
    id: 'jago-news-24-sports',
    publicationId: 'jago-news24',
    group: 'section',
    name: 'Jago News 24',
    url: 'https://www.jagonews24.com/sports',
    language: 'Bangla',
    type: 'Online news section',
    sectionLabel: 'Sports',
    topics: [
      'Cricket',
      'Football',
      'Bangladesh sports',
      'International sports',
    ],
  },
  {
    id: 'the-daily-star-sports',
    publicationId: 'the-daily-star',
    group: 'section',
    name: 'The Daily Star',
    url: 'https://www.thedailystar.net/sports',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Sports',
    topics: [
      'Cricket',
      'Football',
      'Tennis',
      'International sports',
      'Bangladesh sports',
    ],
  },
]

const entertainmentEntries = buildEntries(entertainmentSources)
const sportsEntries = buildEntries(sportsSources)

const splitGroups = (entries) => ({
  specialists: entries.filter((entry) => entry.group === 'specialist'),
  sections: entries.filter((entry) => entry.group === 'section'),
})

const entertainmentFaqs = [
  {
    question: 'What is on this entertainment news page?',
    answer:
      'The page lists Bangladeshi entertainment news websites in two groups: specialist entertainment portals and the entertainment sections of established newspapers, online newsrooms and TV networks. Every listing opens a publisher-owned page; the directory does not host or republish entertainment articles.',
  },
  {
    question: 'Which websites cover Dhallywood and Bangla cinema?',
    answer:
      'Dhallywood and Bangla cinema coverage appears across the specialist portals and the newspaper sections listed here, including Prothom Alo, Jugantor, Bangla Tribune and several English-language outlets. Check each publisher for its current mix of film, television and celebrity reporting.',
  },
  {
    question: 'Do these sites cover OTT, television and music?',
    answer:
      'Yes. Most entries cover more than film: OTT releases, television, music and theatre are common topics. Each card lists the topics a publisher currently presents, so you can choose a site that matches the coverage you want.',
  },
  {
    question: 'What does বিনোদন mean on these sites?',
    answer:
      'বিনোদন (binodon) is Bengali for entertainment. A Bangla entertainment portal or newspaper section with বিনোদন in its menu is the same kind of publisher listed on this page, covering cinema, television, music and celebrity news in Bengali.',
  },
  {
    question: 'Why is this page not a source of breaking entertainment news?',
    answer:
      'All Bangla Newspapers is a directory. It helps you find the publisher that reports a story, then sends you to that publisher. For the latest entertainment news, follow the links on this page to the outlet that maintains the coverage.',
  },
  {
    question: 'How is this entertainment list maintained?',
    answer:
      'Entries are limited to publisher-owned pages that have been reviewed. Lists like this can go stale when a publisher changes its section URLs, so broken or moved links can be reported through the contact page and are corrected in the next review.',
  },
]

const sportsFaqs = [
  {
    question: 'Which sports do Bangladeshi sports news websites cover?',
    answer:
      'Cricket and football dominate, but the specialist portals here also cover hockey, basketball, badminton, tennis, athletics and international events. Newspaper sports sections add match reports, interviews, fixtures and analysis.',
  },
  {
    question: 'Where can I follow live cricket scores and commentary?',
    answer:
      'The cricket specialists on this page, BDCricTime and Cricfrenzy, describe live scorecards, commentary and match analysis. T Sports, a sports broadcaster, publishes schedules, results and highlights. For the official score, always use the publisher or broadcaster page linked here.',
  },
  {
    question: 'Is this a list of sports newspapers in Bangladesh?',
    answer:
      'Only partly. Much Bangladeshi sports coverage is published by digital portals, so this page mixes specialist sports websites with the sports sections of established newspapers and labels each entry by type.',
  },
  {
    question: 'Do these websites cover the BPL and the national team?',
    answer:
      'The specialist cricket outlets cover Bangladesh cricket, the Bangladesh Premier League, international series and player news. Newspaper sports sections cover the national team alongside domestic leagues and other sports.',
  },
  {
    question: 'Why are only some sports sites listed?',
    answer:
      'A publication is added when its own website provides a usable sports page. Sites that could not be reviewed, or whose only evidence was a listing on another directory, are left out rather than presented as verified. Suggestions are welcome through the contact page.',
  },
  {
    question: 'Is this page ranking the best sports website in Bangladesh?',
    answer:
      'No. The order is editorial and groups specialist outlets before newspaper sections. No traffic, readership or popularity claim is made, and no outlet pays for placement.',
  },
]

const criteria = [
  {
    title: 'Publisher-owned pages only',
    description:
      'Every link opens the outlet’s own website or its own topic section. The directory does not mirror articles or host copies.',
  },
  {
    title: 'Direct topic sections',
    description:
      'Where a newspaper or broadcaster has a dedicated section, the card links straight to it instead of the homepage.',
  },
  {
    title: 'No invented claims',
    description:
      'Listings describe the coverage a publisher presents. No traffic, circulation, readership or ranking figures are claimed.',
  },
  {
    title: 'Corrections are welcome',
    description:
      'Section URLs change. Report a moved or broken link and it is checked and corrected at the next review.',
  },
]

const buildDirectory = ({
  id,
  path,
  label,
  shortLabel,
  eyebrow,
  heading,
  intro,
  seo,
  sources,
  specialistHeading,
  specialistIntro,
  sectionHeading,
  sectionIntro,
  coverageNotes,
  faqs,
  exploreLinks,
}) => {
  const entries = sources
  const { specialists, sections } = splitGroups(entries)
  const languages = [...new Set(entries.map((entry) => entry.language))]

  return {
    id,
    path,
    label,
    shortLabel,
    eyebrow,
    heading,
    intro,
    seo,
    entries,
    specialists,
    sections,
    specialistHeading,
    specialistIntro,
    sectionHeading,
    sectionIntro,
    coverageNotes,
    faqs,
    criteria,
    exploreLinks,
    languages,
    lastReviewed: TOPIC_DIRECTORIES_LAST_REVIEWED,
  }
}

export const entertainmentDirectory = buildDirectory({
  id: 'entertainment-news',
  path: ENTERTAINMENT_PATH,
  label: 'Entertainment News',
  shortLabel: 'Entertainment',
  eyebrow: 'Curated entertainment directory',
  heading: 'Bangladeshi Entertainment News Websites',
  intro:
    'Find Bangladeshi entertainment news websites covering Dhallywood, Bangla cinema, television, OTT, music and celebrity news. The list brings together specialist entertainment portals and the entertainment sections of established publishers, and every card opens the publisher’s own site.',
  seo: {
    title:
      'Entertainment News Websites in Bangladesh – Bangla Showbiz & More',
    description:
      "Find Bangladeshi entertainment news websites covering Dhallywood, Bangla cinema, television, OTT, music and celebrity news. Visit each publisher's official site.",
    imageAlt:
      'Entertainment news websites in Bangladesh — Dhallywood, Bangla cinema and showbiz',
    itemListName: 'Bangladeshi entertainment news websites',
  },
  sources: entertainmentEntries,
  specialistHeading: 'Specialist entertainment publications',
  specialistIntro:
    'Bangla-language portals that publish entertainment coverage as their main subject rather than one section among many.',
  sectionHeading: 'Entertainment sections of established publishers',
  sectionIntro:
    'Newspapers, online newsrooms and TV networks that maintain a dedicated entertainment section. Each card opens that section directly.',
  coverageNotes: [
    {
      title: 'Dhallywood and Bangla cinema',
      description:
        'Film reporting from the Bangladeshi industry, including releases, actors and industry news.',
    },
    {
      title: 'Television and OTT',
      description:
        'Drama, variety programming and streaming releases, covered by both specialist portals and newspaper sections.',
    },
    {
      title: 'Music, theatre and culture',
      description:
        'Music releases, stage productions and cultural coverage appear across the Bangla and English entries.',
    },
    {
      title: 'Celebrity and showbiz',
      description:
        'Celebrity interviews, event coverage and social-media stories published by the outlets themselves.',
    },
  ],
  faqs: entertainmentFaqs,
  exploreLinks: [
    {
      to: SPORTS_PATH,
      label: 'Sports news websites',
      description: 'Cricket, football and multi-sport coverage in Bangladesh.',
    },
    {
      to: '/online-news',
      label: 'Bangladeshi online newspapers',
      description: 'The complete online newsroom directory behind this list.',
    },
    {
      to: '/tv-channels',
      label: 'Television channels',
      description: 'Bangladeshi broadcasters with official websites and live pages.',
    },
    {
      to: '/tv-guide',
      label: 'TV guide',
      description: 'A recurring weekly schedule for channels with published listings.',
    },
  ],
})

export const sportsDirectory = buildDirectory({
  id: 'sports-newspapers',
  path: SPORTS_PATH,
  label: 'Sports News',
  shortLabel: 'Sports',
  eyebrow: 'Curated sports directory',
  heading: 'Sports News Websites in Bangladesh',
  intro:
    'Explore Bangladesh sports news websites for cricket, football, live scores, local leagues, match reports and more. The list covers specialist sports portals and the sports sections of established publishers, with every link opening the publisher’s official site.',
  seo: {
    title: 'Sports News Websites in Bangladesh – Cricket, Football & More',
    description:
      'Explore Bangladesh sports news websites for cricket, football, live scores, local leagues, match reports and more. Browse publishers and visit their official sites.',
    imageAlt:
      'Sports news websites in Bangladesh — cricket, football and multi-sport coverage',
    itemListName: 'Sports news websites in Bangladesh',
  },
  sources: sportsEntries,
  specialistHeading: 'Specialist sports publications',
  specialistIntro:
    'Bangla-language outlets that report on sport as their main subject, including dedicated cricket newsrooms and multi-sport portals.',
  sectionHeading: 'Sports sections of established publishers',
  sectionIntro:
    'Newspapers and online newsrooms that publish a dedicated sports section alongside general news. Each card opens that section directly.',
  coverageNotes: [
    {
      title: 'Cricket',
      description:
        'National team coverage, the Bangladesh Premier League, international series, live scores and statistics.',
    },
    {
      title: 'Football',
      description:
        'Domestic leagues, the national side and international competitions, with match reports and analysis.',
    },
    {
      title: 'Multi-sport',
      description:
        'Hockey, basketball, badminton, tennis, athletics and other events covered by the larger portals.',
    },
    {
      title: 'Broadcast schedules',
      description:
        'Results, fixtures and highlights published by sports broadcasters alongside written coverage.',
    },
  ],
  faqs: sportsFaqs,
  exploreLinks: [
    {
      to: ENTERTAINMENT_PATH,
      label: 'Entertainment news websites',
      description: 'Cinema, television, OTT and celebrity coverage in Bangladesh.',
    },
    {
      to: '/online-news',
      label: 'Bangladeshi online newspapers',
      description: 'The full online newsroom directory behind this list.',
    },
    {
      to: '/bangla-newspapers',
      label: 'Bangla newspapers',
      description: 'National and regional Bengali dailies with official links.',
    },
    {
      to: '/tv-channels',
      label: 'Television channels',
      description: 'Broadcasters, including sports and general entertainment channels.',
    },
  ],
})

/**
 * Ordered registry of topic directories.
 *
 * This is the only place a topic page is declared. Adding the next topic means
 * adding one object here: its route, page component, SEO metadata, sitemap
 * entry and footer link are all generated from this list.
 */
export const topicDirectoryList = [entertainmentDirectory, sportsDirectory]

export const topicDirectories = Object.fromEntries(
  topicDirectoryList.map((directory) => [directory.id, directory]),
)

export const getTopicDirectory = (id) => topicDirectories[id] ?? null
