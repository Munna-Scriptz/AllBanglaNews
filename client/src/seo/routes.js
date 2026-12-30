import {
  categories,
  getCategory,
  getCategoryCount,
} from '../data/publications.js'
import { totalOutletCount } from '../data/directoryStats.js'
import { categoryContent } from '../data/categoryContent.js'
import { divisions } from '../data/localPublications.js'
import { getDivisionCopy } from '../data/divisionSeo.js'
import { divisionImages } from '../data/divisionImages.js'
import {
  TOP_ENGLISH_NEWSPAPERS_PATH,
  TOP_NEWSPAPERS_DATE_PUBLISHED,
  TOP_NEWSPAPERS_PATH,
  topEnglishNewspaperEntries,
  topEnglishNewspaperFaqs,
  topNewspapers,
} from '../data/topNewspapers.js'
import {
  DAILY_NEWSPAPERS_PATH,
  dailyNewspaperFaqs,
  dailyNewspapers,
} from '../data/dailyNewspapers.js'
import {
  indianBanglaNewspaperFaqs,
  indianBanglaPublications,
  worldwidePublications,
} from '../data/banglaNewspapersWorldwide.js'
import { topicDirectoryList } from '../data/topicDirectories.js'
import {
  DAILY_NEWSPAPERS_LAST_VERIFIED,
  TOP_ENGLISH_NEWSPAPERS_LAST_VERIFIED,
  TOP_NEWSPAPERS_LAST_VERIFIED,
  WORLDWIDE_LAST_VERIFIED,
} from '../data/siteInfo.js'
import { tvGuideFaqs } from '../data/tvGuide.js'
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  INDEX_ROBOTS,
  NOINDEX_ROBOTS,
  SITE_NAME,
  absoluteUrl,
  normalizePath,
} from './site.js'

const categorySeo = {
  bangla: {
    title: (count) => `Bangla Newspaper List — ${count} Newspapers in Bangladesh`,
    heading: 'Bangla Newspaper List',
    intro:
      "This all Bangla newspaper list brings together the Bengali-language newspapers in Bangladesh, from national dailies such as Prothom Alo and Ittefaq to regional titles. Looking for a BD newspaper list or a list of Bangladeshi newspapers? Start here. Every entry links to the publisher's official website, where you can find today's news, archived reports and, where available, the e-paper edition.",
    description: (count) =>
      `Browse the Bangla newspaper list of ${count} Bengali-language newspapers in Bangladesh, including Prothom Alo and Ittefaq, with official links and e-papers.`,
    imageAlt: 'Bangla newspaper list from All Bangla Newspapers',
  },
  local: {
    title: 'Local Newspapers (স্থানীয় পত্রিকা) — 8 Divisions',
    heading: 'Bangladeshi Local Newspapers',
    intro:
      'This page groups district-level newspapers and local news portals by Bangladesh’s eight divisions. Coverage varies by district, and each card opens the publisher’s own website rather than a copy of the publication.',
    description: (count) =>
      `Browse ${count} district-level newspapers and local news portals from Dhaka, Chattogram, Rajshahi, Khulna, Barishal, Sylhet, Rangpur and Mymensingh.`,
  },
  online: {
    title: (count) =>
      `Bangladesh Online Newspaper List - All ${count} News Portals`,
    heading: 'Bangladesh Online Newspapers',
    intro:
      'Looking for an all Bangla online newspaper list? This is the complete list of all online newspapers in Bangladesh, including bdnews24, Bangla Tribune and Jago News 24 alongside English and specialist outlets. Each link opens the publisher’s own website, where stories are updated throughout the day.',
    description: (count) =>
      `Browse all ${count} Bangladeshi online newspapers and news portals, including bdnews24, Bangla Tribune, Jago News 24 and English-language outlets.`,
  },
  business: {
    title: 'Bangladeshi Business News (ব্যবসা ও অর্থনীতি) — List',
    heading: 'Business and Finance News in Bangladesh',
    intro:
      'This list covers Bangladeshi business and financial news sources, from market portals and policy coverage to national economic reporting. Each link opens the publisher’s own website, where the latest articles and archives are maintained by the source.',
    description: (count) =>
      `Browse ${count} Bangladeshi business and financial news sources, including Share Biz, Business24BD, Amader Orthoneeti and Banking News BD.`,
  },
  magazines: {
    title: 'Bangladeshi Magazines (ম্যাগাজিন) — Periodicals List',
    heading: 'Magazines and Periodicals in Bangladesh',
    intro:
      'This directory lists Bangladeshi magazines, weekly periodicals and specialist publications alongside the daily newspaper listings. Opening a title takes you to its official website or publisher page for current issues and archives.',
    description: (count) =>
      `Browse ${count} Bangladeshi magazines and periodicals, including Computer Jagat, Kali O Kalam, Weekly Bangalee and Scientific Bangladesh.`,
  },
  agencies: {
    title: 'News Agencies in Bangladesh & World: BSS, UNB, Reuters, AFP',
    heading: 'News Agencies in Bangladesh and Worldwide',
    intro:
      'A news agency distributes reporting to newspapers, broadcasters and websites. Find a news agency in Bangladesh or compare international wire services; each entry opens the organisation’s own site, where public reporting and subscriber services are described by the source.',
    description: (count) =>
      `Browse ${count} news agencies in Bangladesh and worldwide, including BSS, UNB, Reuters, AP, AFP and other wire services, with official links.`,
  },
  epaper: {
    title: 'Bangladeshi E-Paper (ই-পেপার) — Today’s Editions',
    heading: 'Bangladeshi E-Papers',
    intro:
      'This page lists Bangladeshi publications that offer a digital edition. Where a direct e-paper address has been verified, the listing opens that edition; otherwise it opens the publisher’s homepage.',
    description: (count) =>
      `Browse ${count} Bangladeshi e-papers and digital newspaper editions, including Prothom Alo, Ittefaq, Samakal and Dhaka Tribune, with direct publisher links.`,
  },
  radio: {
    title: 'Bangladesh Radio Stations (রেডিও) — FM & Live',
    heading: 'Bangladeshi Radio Stations',
    intro:
      'This page links to Bangladesh Betar, private FM stations and online radio services. Each listing opens the broadcaster’s official site, which carries live audio and programme information when the station provides them.',
    description: (count) =>
      `Browse ${count} Bangladeshi radio stations, including Bangladesh Betar, Radio Foorti and Radio Today, with official websites and live-listening pages.`,
  },
  english: {
    title: (count) => `List of English Newspapers in Bangladesh - All ${count} Titles`,
    heading: 'All English Newspapers in Bangladesh',
    intro:
      "Looking for an all English newspaper in Bangladesh list? This page covers every English-language daily and weekly in the directory, from The Daily Star and Dhaka Tribune to The Financial Express and New Age. For a shorter list of daily English newspapers in Bangladesh, use the top 10 guide linked below.",
    description: (count) =>
      `List of English newspapers in Bangladesh: all ${count} Bangladeshi English titles, with official links to The Daily Star, Dhaka Tribune and Financial Express.`,
  },
  tv: {
    title: 'TV Channels in Bangladesh – Live TV Guide & Schedule',
    heading: 'Television Channels in Bangladesh',
    intro:
      'This list of television channels in Bangladesh covers broadcasters with a public website or live news page, including 24-hour news services, state-owned television and general entertainment channels. For tonight’s schedule, open the dedicated Bangladesh TV schedule guide. Each link opens the broadcaster’s own site; the directory does not host or relay video.',
    description: (count) =>
      `Browse ${count} television channels in Bangladesh, including BTV, Somoy TV, Jamuna TV, NTV and RTV, with official websites and live pages where available.`,
    imageAlt: 'Television channels in Bangladesh from All Bangla Newspapers',
  },
  international: {
    title: 'International News Today — Bangla & World News Sources',
    heading: 'International News Today — Global and Bangla News Sources',
    intro:
      'Follow international news today from global newspapers, broadcasters and news agencies in one directory. Bangla-language services such as BBC Bangla, DW Bangla and VOA Bangla are listed alongside English-language reporting, with a direct link to every publisher.',
    description: (count) =>
      `Browse ${count} international news sources for today’s world headlines, including BBC News, CNN, Al Jazeera, BBC Bangla and DW Bangla, with official links.`,
    imageAlt: 'International news today from global and Bangla news sources',
  },
}

const categoryRoutes = categories
  .filter((category) => category.id !== 'all')
  .map((category) => {
    const seo = categorySeo[category.id]
    const label = category.id === 'epaper' ? 'E-Papers' : category.label
    const count = getCategoryCount(category.id)

    return {
      id: category.id,
      path: category.path,
      label,
      categoryId: category.id,
      pageType: 'CollectionPage',
      heading: seo.heading ?? label,
      intro: seo.intro ?? category.description,
      title: typeof seo.title === 'function' ? seo.title(count) : seo.title,
      description:
        typeof seo.description === 'function'
          ? seo.description(count)
          : seo.description,
      robots: INDEX_ROBOTS,
      image: DEFAULT_OG_IMAGE,
      imageAlt: seo.imageAlt ?? `${label} in the All Bangla Newspapers directory`,
      faqs: categoryContent[category.id]?.faqs,
    }
  })

const divisionRoutes = divisions.map((division) => {
  const image = divisionImages[division.id]
  const copy = getDivisionCopy(division.id)

  return {
    id: `division-${division.id}`,
    path: `/local-newspapers/${division.id}`,
    label: `${division.label} Newspapers`,
    categoryId: 'local',
    divisionId: division.id,
    breadcrumbParent: {
      label: 'Local Newspapers',
      path: '/local-newspapers',
    },
    isDivision: true,
    pageType: 'CollectionPage',
    title: copy.title,
    description: copy.description,
    robots: INDEX_ROBOTS,
    image: absoluteUrl(image.src),
    imageAlt: image.alt,
    imageWidth: 800,
    imageHeight: 500,
  }
})

/**
 * Static editorial pages. Paths and metadata live here so routes.jsx,
 * prerendering, sitemap.xml and llms.txt all read the same definitions.
 */
export const staticPageRoutes = [
  {
    id: 'about',
    path: '/about',
    label: 'About',
    categoryId: null,
    pageType: 'WebPage',
    title: 'About All Bangla Newspapers — Independent News Directory',
    description:
      'Learn how All Bangla Newspapers selects publications, links official websites and e-paper editions, and keeps the Bangladesh newspaper directory independent.',
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'About the All Bangla Newspapers directory',
  },
  {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    categoryId: null,
    pageType: 'WebPage',
    title: 'Contact All Bangla Newspapers — Corrections & Suggestions',
    description:
      'Report a broken newspaper link, suggest a missing publication or send an e-paper URL correction to the All Bangla Newspapers directory.',
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Contact the All Bangla Newspapers directory',
  },
  {
    id: 'privacy',
    path: '/privacy',
    label: 'Privacy',
    categoryId: null,
    pageType: 'WebPage',
    title: 'Privacy Policy — All Bangla Newspapers',
    description:
      'Read how All Bangla Newspapers handles analytics, advertising cookies, search queries and links to external publisher websites.',
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Privacy policy for All Bangla Newspapers',
  },
  {
    id: 'terms',
    path: '/terms',
    label: 'Terms & Disclaimer',
    categoryId: null,
    pageType: 'WebPage',
    title: 'Terms and Disclaimer — All Bangla Newspapers',
    description:
      'Read the terms for using the All Bangla Newspapers directory, including listing accuracy, external links, trademarks, advertising and corrections.',
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Terms and disclaimer for All Bangla Newspapers',
  },
  {
    id: 'daily-newspapers',
    path: DAILY_NEWSPAPERS_PATH,
    label: 'Daily Newspapers',
    categoryId: null,
    pageType: 'CollectionPage',
    title: 'Bangladesh Daily Newspaper List — Bangla & English Dailies',
    description:
      'Bangladesh daily newspaper list: Bangla and English dailies with official website links and short coverage notes for each title.',
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Daily newspapers in Bangladesh — Bangla and English dailies',
    faqs: dailyNewspaperFaqs,
    dateModified: DAILY_NEWSPAPERS_LAST_VERIFIED,
    itemListName: 'Bangladesh daily newspaper list',
    itemListOrder: 'https://schema.org/ItemListUnordered',
    itemList: dailyNewspapers.map((entry) => ({
      name: entry.publication.name,
      url: entry.publication.website,
    })),
  },
  {
    id: 'bangla-newspapers-worldwide',
    path: '/bangla-newspapers-worldwide',
    label: 'Bangla Newspapers Around the World',
    categoryId: null,
    pageType: 'CollectionPage',
    title: 'Bangla Newspapers Worldwide – India, USA, UK, Canada & More',
    description:
      'Discover Bengali newspapers around the world. Browse Bangla newspapers and online publications from India, USA, UK, Canada, UAE and other countries.',
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Bangla newspapers around the world directory',
    dateModified: WORLDWIDE_LAST_VERIFIED,
    itemListName: 'Bangla newspapers around the world',
    itemListOrder: 'https://schema.org/ItemListUnordered',
    itemList: worldwidePublications.map((entry) => ({
      name: entry.name,
      url: entry.website,
    })),
  },
  {
    id: 'indian-bangla-newspapers',
    path: '/indian-bangla-newspapers',
    label: 'Indian Bangla Newspapers',
    categoryId: null,
    pageType: 'CollectionPage',
    breadcrumbParent: {
      label: 'Bangla Newspapers Worldwide',
      path: '/bangla-newspapers-worldwide',
    },
    title: 'Indian Bangla Newspapers — Bengali Newspapers in India',
    description: `Browse ${indianBanglaPublications.length} Bengali-language newspapers published in India, including Anandabazar Patrika, Bartaman and Sangbad Pratidin, with official website links.`,
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'Bengali-language newspapers published in India',
    faqs: indianBanglaNewspaperFaqs,
    dateModified: WORLDWIDE_LAST_VERIFIED,
    itemListName: 'Indian Bangla newspapers',
    itemListOrder: 'https://schema.org/ItemListUnordered',
    itemList: indianBanglaPublications.map((entry) => ({
      name: entry.name,
      url: entry.website,
    })),
  },
  // Topic directories are generated from the registry so a new topic only
  // needs a data entry, not another route or metadata block here.
  ...topicDirectoryList.map((directory) => ({
    id: directory.id,
    path: directory.path,
    label: directory.label,
    categoryId: null,
    pageType: 'CollectionPage',
    title: directory.seo.title,
    description: directory.seo.description,
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: directory.seo.imageAlt,
    faqs: directory.faqs,
    dateModified: directory.lastReviewed,
    itemListName: directory.seo.itemListName,
    itemListOrder: 'https://schema.org/ItemListUnordered',
    itemList: directory.entries.map((entry) => ({
      name: entry.publication.name,
      url: entry.url,
    })),
  })),
  {
    id: 'tv-guide',
    path: '/tv-guide',
    label: 'TV Guide',
    categoryId: null,
    breadcrumbParent: {
      label: 'TV Channels',
      path: '/tv-channels',
    },
    pageType: 'WebPage',
    title: 'TV Guide Bangladesh Today – Live TV Schedule & Programs',
    description:
      "Today's programmes and channel-wise schedules in Bangladesh Standard Time (BST). See what's on TV tonight on BTV, NTV, RTV, ATN Bangla and Maasranga TV.",
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: 'TV Guide Bangladesh Today – live TV schedule and programmes',
    faqs: tvGuideFaqs,
    // WebPage content update date; the schedule review date itself stays
    // TV_GUIDE_LAST_REVIEWED so timings are never claimed re-verified.
    dateModified: '2026-12-29',
  },
  // Editorial "top newspaper" guides. Add future top-N sets here (like
  // categoryRoutes) so route + SEO metadata stays in one place.
  ...[
    {
      id: 'top-newspapers',
      path: TOP_NEWSPAPERS_PATH,
      label: 'Top 10 Newspapers in Bangladesh',
      pageType: 'Article',
      ogType: 'article',
      title: 'Top 10 Newspapers in Bangladesh (2026) – Bangla & English',
      description:
        'Explore 10 leading newspapers in Bangladesh, compare Bangla and English publications, discover their coverage and visit official websites.',
      imageAlt: 'Top 10 newspapers in Bangladesh — editorial guide',
      datePublished: TOP_NEWSPAPERS_DATE_PUBLISHED,
      dateModified: TOP_NEWSPAPERS_LAST_VERIFIED,
      articleSection: 'Bangladesh newspapers',
      itemListName: 'Top 10 newspapers in Bangladesh',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      itemList: topNewspapers.map((entry) => ({
        name: entry.displayName,
        url: entry.publication.website,
      })),
    },
    {
      id: 'top-english-newspapers',
      path: TOP_ENGLISH_NEWSPAPERS_PATH,
      label: 'Top 10 English Newspapers in Bangladesh',
      breadcrumbParent: {
        label: 'English Newspapers',
        path: '/english-newspapers',
      },
      pageType: 'CollectionPage',
      title: 'Top 10 English Newspapers in Bangladesh (2026) - name and links',
      description:
        'Top 10 English newspapers in Bangladesh with names, official website links, e-paper availability and founding details where verified. Includes The Daily Star, Dhaka Tribune and more.',
      imageAlt: 'Top 10 English newspapers in Bangladesh',
      dateModified: TOP_ENGLISH_NEWSPAPERS_LAST_VERIFIED,
      faqs: topEnglishNewspaperFaqs,
      itemListName: 'Top 10 English newspapers in Bangladesh',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      itemList: topEnglishNewspaperEntries.map((entry) => ({
        name: entry.publication.name,
        url: entry.publication.website,
      })),
    },
  ].map((route) => ({
    categoryId: null,
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    ...route,
  })),
]

export const seoRoutes = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    categoryId: null,
    pageType: 'CollectionPage',
    title: 'All Bangla Newspapers & Bangladesh Newspapers List',
    description: `Bangladesh newspaper list: ${totalOutletCount} outlets — Bangla & English dailies, local papers, e-papers, TV, radio, magazines and online news with official links.`,
    robots: INDEX_ROBOTS,
    image: DEFAULT_OG_IMAGE,
    imageAlt: DEFAULT_OG_IMAGE_ALT,
  },
  ...categoryRoutes,
  ...divisionRoutes,
  ...staticPageRoutes,
]

export const notFoundMeta = {
  id: 'not-found',
  path: null,
  label: 'Page not found',
  categoryId: null,
  title: 'Page not found — All Bangla Newspapers',
  description:
    'The page you requested is not in the All Bangla Newspapers directory. Return to the homepage to browse Bangladeshi newspapers, local titles, online news, business publications, magazines, radio stations, e-papers, TV channels and news agencies.',
  robots: NOINDEX_ROBOTS,
  image: DEFAULT_OG_IMAGE,
  imageAlt: DEFAULT_OG_IMAGE_ALT,
  canonical: null,
  isSearch: false,
}

export const getSeoRoute = (pathname) => {
  const normalized = normalizePath(pathname)
  return seoRoutes.find((route) => route.path === normalized) ?? null
}

export const getPageMeta = (pathname, search = '') => {
  const route = getSeoRoute(pathname)
  const query = new URLSearchParams(search).get('q')?.trim() ?? ''

  if (!route) {
    return { ...notFoundMeta }
  }

  if (query) {
    return {
      ...route,
      title: `Search results for “${query}” — ${SITE_NAME}`,
      description: `Search results for “${query}” in the All Bangla Newspapers directory. Use the category filters to narrow the list of Bangladeshi newspapers and news portals.`,
      robots: NOINDEX_ROBOTS,
      canonical: absoluteUrl(route.path),
      isSearch: true,
    }
  }

  return {
    ...route,
    canonical: absoluteUrl(route.path),
    isSearch: false,
  }
}

/** Category metadata used by the static content blocks and internal links. */
export const getCategorySeo = (categoryId) => {
  const category = getCategory(categoryId)
  const seo = categorySeo[categoryId] ?? {}
  const count = getCategoryCount(categoryId)

  return {
    ...category,
    ...seo,
    description:
      typeof seo.description === 'function'
        ? seo.description(count)
        : (seo.description ?? category?.description),
  }
}
