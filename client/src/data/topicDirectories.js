import { publications } from './publications.js'
import { TOPIC_DIRECTORIES_LAST_REVIEWED } from './siteInfo.js'

/**
 * Curated topic directories for specialist and subject-section coverage.
 *
 * Two rules govern this data:
 *   1. Every listing links to a publisher-owned page. Where a publisher has a
 *      dedicated topic section, that section is the destination rather than the
 *      homepage, so visitors land on relevant coverage straight away.
 *   2. Nothing is ranked. The order inside each section is editorial and makes
 *      no claim about traffic, circulation or audience size.
 *
 * Logos are never invented: an entry reuses the logo already stored for the
 * matching publication record. A topic-only outlet may use a reviewed logo
 * saved under /logos/topics/. Outlets without a verified logo fall back to the
 * typographic tile rendered by PublicationLogo.
 */

export const ENTERTAINMENT_PATH = '/entertainment-news'
export const SPORTS_PATH = '/sports-newspapers'

const publicationById = new Map(
  publications.map((publication) => [publication.id, publication]),
)

const resolvePublication = (entry) => {
  const existing = entry.publicationId
    ? publicationById.get(entry.publicationId)
    : null

  // A topic-only outlet can carry a reviewed logo of its own. For records that
  // already have a logo, the main-directory asset always wins.
  if (existing) {
    return entry.logo && !existing.logo
      ? { ...existing, logo: entry.logo }
      : existing
  }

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
    publicationId: 'cinemawala-news',
    group: 'specialist',
    name: 'Cinemawala News',
    url: 'https://cinemawalanews.com/',
    logo: '/logos/topics/cinemawala-news.png',
    language: 'Bangla',
    type: 'Specialist entertainment portal',
    topics: ['Cinema', 'OTT', 'Television', 'Music', 'Theatre', 'Celebrities'],
    note: 'Bangla entertainment portal covering cinema, OTT releases, television, music, theatre and celebrity news.',
  },
  {
    id: 'chobir-kagoj',
    publicationId: 'chobir-kagoj',
    group: 'specialist',
    name: 'Chobir Kagoj',
    banglaName: 'ছবির কাগজ',
    url: 'https://chobirkagoj.com/',
    logo: '/logos/topics/chobir-kagoj.png',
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
    logo: '/logos/topics/bdcrictime.png',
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
    logo: '/logos/topics/cricfrenzy.png',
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
    logo: '/logos/topics/sportsmail24.png',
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
    logo: '/logos/topics/crifo-sports.webp',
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
    logo: '/logos/topics/khelar-desh.png',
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

const educationSources = [
  {
    id: 'education-dainik-shiksha',
    publicationId: 'exp-dainikshiksha-com',
    group: 'specialist',
    name: 'Dainik Shiksha',
    url: 'https://www.dainikshiksha.com/',
    language: 'Bangla',
    type: 'Specialist education publication',
    topics: [
      'Education policy',
      'Schools',
      'Colleges',
      'Teachers',
      'MPO',
      'Examinations',
      'Recruitment',
    ],
    note: 'Bangla education publication covering education administration, teachers, institutions, examinations and recruitment-related updates.',
  },
  {
    id: 'education-the-daily-campus',
    publicationId: 'exp-thedailycampus-com',
    group: 'specialist',
    name: 'The Daily Campus',
    url: 'https://thedailycampus.com/',
    language: 'Bangla',
    type: 'Education and youth news publication',
    topics: [
      'Campus',
      'University admission',
      'Scholarships',
      'BCS',
      'Jobs',
      'Education news',
    ],
    note: 'Education-focused publisher covering campus news, admission, scholarships, BCS and career-related topics.',
  },
  {
    id: 'education-prothom-alo',
    publicationId: 'prothom-alo',
    group: 'section',
    name: 'Prothom Alo',
    url: 'https://www.prothomalo.com/education',
    language: 'Bangla',
    type: 'Newspaper section',
    sectionLabel: 'Education',
    topics: [
      'Education policy',
      'Examinations',
      'Admissions',
      'Universities',
      'Scholarships',
    ],
    note: 'Dedicated education section of Prothom Alo.',
  },
  {
    id: 'education-the-daily-star',
    publicationId: 'the-daily-star',
    group: 'section',
    name: 'The Daily Star',
    url: 'https://www.thedailystar.net/news/bangladesh/education',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Education',
    topics: ['Education policy', 'Schools', 'Universities', 'Admissions'],
    note: 'Bangladesh education coverage from The Daily Star.',
  },
  {
    id: 'education-dhaka-tribune',
    publicationId: 'dhaka-tribune',
    group: 'section',
    name: 'Dhaka Tribune',
    url: 'https://www.dhakatribune.com/bangladesh/education',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Education',
    topics: [
      'Education policy',
      'Schools',
      'Universities',
      'Examinations',
    ],
    note: 'Dedicated Bangladesh education section of Dhaka Tribune.',
  },
]

const technologySources = [
  {
    id: 'technology-tech-shohor',
    publicationId: 'exp-techshohor-com',
    group: 'specialist',
    name: 'Tech Shohor',
    url: 'https://techshohor.com/',
    logo: '/logos/topics/techshohor.png',
    language: 'Bangla',
    type: 'Specialist technology publication',
    topics: [
      'Technology',
      'Telecom',
      'Gadgets',
      'ICT',
      'Startups',
      'Digital services',
    ],
    note: 'Bangladeshi technology and telecom publication covering gadgets, ICT and digital developments.',
  },
  {
    id: 'technology-daily-ict-news',
    publicationId: 'exp-dailyictnews-com',
    group: 'specialist',
    name: 'Daily ICT News',
    url: 'https://www.dailyictnews.com/',
    logo: '/logos/topics/dailyictnews.png',
    language: 'Bangla',
    type: 'Specialist technology publication',
    topics: [
      'ICT',
      'Science and technology',
      'Gadgets',
      'AI',
      'Cybersecurity',
      'Digital rights',
    ],
    note: 'Bangla ICT-focused publication with technology, gadget, science, AI and cybersecurity coverage.',
  },
  {
    id: 'technology-prothom-alo',
    publicationId: 'prothom-alo',
    group: 'section',
    name: 'Prothom Alo',
    url: 'https://www.prothomalo.com/technology',
    language: 'Bangla',
    type: 'Newspaper section',
    sectionLabel: 'Technology',
    topics: [
      'Technology',
      'Gadgets',
      'AI',
      'Cybersecurity',
      'Freelancing',
      'Science',
    ],
    note: 'Dedicated technology section of Prothom Alo.',
  },
  {
    id: 'technology-the-daily-star',
    publicationId: 'the-daily-star',
    group: 'section',
    name: 'The Daily Star',
    url: 'https://www.thedailystar.net/tech-startup',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Tech & Startup',
    topics: ['Technology', 'Startups', 'Digital economy', 'Innovation'],
    note: 'Technology and startup coverage from The Daily Star.',
  },
  {
    id: 'technology-dhaka-tribune',
    publicationId: 'dhaka-tribune',
    group: 'section',
    name: 'Dhaka Tribune',
    url: 'https://www.dhakatribune.com/feature/tech',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Tech',
    topics: [
      'Technology',
      'Gadgets',
      'Digital innovation',
      'Tech features',
    ],
    note: 'Technology features and reporting from Dhaka Tribune.',
  },
]

const jobSources = [
  {
    id: 'jobs-bdjobs',
    group: 'specialist',
    name: 'Bdjobs.com',
    url: 'https://bdjobs.com/',
    logo: '/logos/topics/bdjobs.webp',
    language: 'Bangla and English',
    type: 'Job search platform',
    topics: [
      'Private jobs',
      'Career resources',
      'Employer listings',
      'Job search',
    ],
    note: 'Established Bangladesh job platform. This is a recruitment platform, not a newspaper.',
  },
  {
    id: 'jobs-teletalk-alljobs',
    group: 'specialist',
    name: 'Teletalk Alljobs',
    url: 'https://alljobs.teletalk.com.bd/',
    logo: '/logos/topics/teletalk-alljobs.png',
    language: 'Bangla and English',
    type: 'Government recruitment platform',
    topics: [
      'Government jobs',
      'Application notices',
      'Recruitment',
      'Admit cards',
    ],
    note: 'Official Teletalk recruitment portal used for government recruitment applications. Confirm each notice on the recruiting authority’s official website.',
  },
  {
    id: 'jobs-bpsc',
    group: 'specialist',
    name: 'Bangladesh Public Service Commission',
    url: 'https://bpsc.gov.bd/pages/notification-circulars',
    logo: '/logos/topics/bpsc.png',
    language: 'Bangla and English',
    type: 'Official recruitment authority',
    topics: [
      'BCS',
      'Government recruitment',
      'Examination notices',
      'Recruitment circulars',
    ],
    note: 'Official BPSC notice and circular page; an authoritative primary source, not a news publisher.',
  },
  {
    id: 'jobs-dainik-shiksha',
    publicationId: 'exp-dainikshiksha-com',
    group: 'specialist',
    name: 'Dainik Shiksha',
    url: 'https://www.dainikshiksha.com/',
    language: 'Bangla',
    type: 'Education and recruitment publication',
    topics: [
      'Teacher recruitment',
      'MPO',
      'Education jobs',
      'Education administration',
    ],
    note: 'Education publication that reports on teacher recruitment and education-sector employment.',
  },
  {
    id: 'jobs-the-daily-campus',
    publicationId: 'exp-thedailycampus-com',
    group: 'specialist',
    name: 'The Daily Campus',
    url: 'https://thedailycampus.com/',
    language: 'Bangla',
    type: 'Education and career publication',
    topics: ['BCS', 'Jobs', 'Career', 'Campus', 'Scholarships'],
    note: 'Education and youth publication with BCS, jobs and career coverage.',
  },
  {
    id: 'jobs-prothom-alo',
    publicationId: 'prothom-alo',
    group: 'section',
    name: 'Prothom Alo',
    url: 'https://www.prothomalo.com/chakri',
    language: 'Bangla',
    type: 'Newspaper career section',
    sectionLabel: 'চাকরি',
    topics: [
      'Job news',
      'Recruitment',
      'Career advice',
      'Interviews',
    ],
    note: 'Dedicated চাকরি (career) section of Prothom Alo.',
  },
]

const healthSources = [
  {
    id: 'health-prothom-alo',
    publicationId: 'prothom-alo',
    group: 'section',
    name: 'Prothom Alo',
    url: 'https://www.prothomalo.com/topic/%E0%A6%B8%E0%A7%8D%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A7%8D%E0%A6%AF',
    language: 'Bangla',
    type: 'Newspaper topic section',
    sectionLabel: 'স্বাস্থ্য',
    topics: [
      'Health',
      'Public health',
      'Disease prevention',
      'Healthcare',
    ],
    note: 'Prothom Alo’s স্বাস্থ্য (health) topic page.',
  },
  {
    id: 'health-the-daily-star',
    publicationId: 'the-daily-star',
    group: 'section',
    name: 'The Daily Star',
    url: 'https://www.thedailystar.net/health',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Health',
    topics: [
      'Public health',
      'Healthcare',
      'Medical research',
      'Health policy',
    ],
    note: 'Dedicated health section of The Daily Star.',
  },
  {
    id: 'health-dhaka-tribune',
    publicationId: 'dhaka-tribune',
    group: 'section',
    name: 'Dhaka Tribune',
    url: 'https://www.dhakatribune.com/bangladesh/health',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Health',
    topics: [
      'Public health',
      'Hospitals',
      'Disease outbreaks',
      'Health policy',
    ],
    note: 'Bangladesh health section of Dhaka Tribune.',
  },
  {
    id: 'health-bdnews24',
    publicationId: 'bdnews24',
    group: 'section',
    name: 'bdnews24.com',
    url: 'https://bangla.bdnews24.com/health',
    language: 'Bangla',
    type: 'Online news section',
    sectionLabel: 'স্বাস্থ্য',
    topics: ['Health', 'Public health', 'Dengue', 'Disease prevention'],
    note: 'Bangla health section of bdnews24.com.',
  },
]

const agricultureSources = [
  {
    id: 'agriculture-the-agro-news',
    publicationId: 'the-agro-news',
    group: 'specialist',
    name: 'The Agro News',
    url: 'https://theagronews.com/',
    logo: '/logos/topics/agro-news.png',
    language: 'Bangla',
    type: 'Specialist agriculture publication',
    topics: [
      'Crop production',
      'Fisheries',
      'Livestock',
      'Agribusiness',
      'Rural economy',
      'Agricultural technology',
    ],
    note: 'Bangladesh-focused agricultural news publication covering crops, fisheries, livestock and agribusiness.',
  },
  {
    id: 'agriculture-agrinewsbd',
    publicationId: 'agrinewsbd',
    group: 'specialist',
    name: 'AgriNewsBD',
    url: 'https://agrinewsbd.com/',
    logo: '/logos/topics/agrinewsbd.png',
    language: 'Bangla',
    type: 'Specialist agriculture publication',
    topics: ['Agriculture', 'Farming', 'Crops', 'Fisheries', 'Livestock'],
    note: 'Bangla agricultural news portal covering farming, crops, fisheries and livestock.',
  },
  {
    id: 'agriculture-prothom-alo',
    publicationId: 'prothom-alo',
    group: 'section',
    name: 'Prothom Alo',
    url: 'https://www.prothomalo.com/topic/%E0%A6%95%E0%A7%83%E0%A6%B7%E0%A6%BF/article',
    language: 'Bangla',
    type: 'Newspaper topic section',
    sectionLabel: 'কৃষি',
    topics: ['Agriculture', 'Farming', 'Crops', 'Farmers'],
    note: 'Prothom Alo’s কৃষি (agriculture) topic page.',
  },
  {
    id: 'agriculture-dhaka-tribune',
    publicationId: 'dhaka-tribune',
    group: 'section',
    name: 'Dhaka Tribune',
    url: 'https://www.dhakatribune.com/bangladesh/agriculture',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Agriculture',
    topics: ['Agriculture', 'Farmers', 'Crops', 'Agricultural policy'],
    note: 'Dedicated Bangladesh agriculture section of Dhaka Tribune.',
  },
  {
    id: 'agriculture-the-business-standard',
    publicationId: 'business-standard',
    group: 'section',
    name: 'The Business Standard',
    url: 'https://www.tbsnews.net/agriculture',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Agriculture',
    topics: ['Agriculture', 'Agribusiness', 'Markets', 'Fisheries'],
    note: 'Agriculture reporting from The Business Standard.',
  },
  {
    id: 'agriculture-bdnews24',
    publicationId: 'bdnews24',
    group: 'section',
    name: 'bdnews24.com',
    url: 'https://bdnews24.com/agriculture',
    language: 'English',
    type: 'Online news section',
    sectionLabel: 'Agriculture',
    topics: ['Agriculture', 'Farming', 'Rural economy'],
    note: 'Agriculture section of bdnews24.com.',
  },
  {
    id: 'agriculture-the-daily-star',
    publicationId: 'the-daily-star',
    group: 'section',
    name: 'The Daily Star',
    url: 'https://www.thedailystar.net/business/agriculture',
    language: 'English',
    type: 'Newspaper section',
    sectionLabel: 'Agriculture',
    topics: [
      'Agriculture',
      'Agribusiness',
      'Markets',
      'Food systems',
    ],
    note: 'Agriculture coverage within The Daily Star’s business section.',
  },
  {
    id: 'agriculture-bss',
    publicationId: 'bss',
    group: 'section',
    name: 'Bangladesh Sangbad Sangstha (BSS)',
    banglaName: 'বাংলাদেশ সংবাদ সংস্থা',
    url: 'https://www.bssnews.net/bangla/national/agriculture-news',
    language: 'Bangla',
    type: 'News agency section',
    sectionLabel: 'কৃষি',
    topics: [
      'Agriculture',
      'Fisheries',
      'Livestock',
      'Rural development',
    ],
    note: 'Official BSS Bangla agriculture-news section; link directly to the agency’s own section.',
  },
]

const entertainmentEntries = buildEntries(entertainmentSources)
const sportsEntries = buildEntries(sportsSources)
const educationEntries = buildEntries(educationSources)
const technologyEntries = buildEntries(technologySources)
const jobEntries = buildEntries(jobSources)
const healthEntries = buildEntries(healthSources)
const agricultureEntries = buildEntries(agricultureSources)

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
  notice,
  seo,
  sources,
  specialistHeading,
  specialistIntro,
  specialistEmpty,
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
    notice,
    seo,
    entries,
    specialists,
    sections,
    specialistHeading,
    specialistIntro,
    specialistEmpty,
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

export const educationDirectory = buildDirectory({
  id: 'education-news',
  path: '/education-news',
  label: 'Education News',
  shortLabel: 'Education',
  eyebrow: 'Curated education directory',
  heading: 'Education News Websites in Bangladesh',
  intro:
    'Find Bangladeshi education news websites covering schools, colleges, universities, examinations, admissions, scholarships, teachers and education policy. This directory brings together specialist education publications and dedicated education sections from established publishers. Each listing opens the publisher’s own website.',
  seo: {
    title: 'Education News Websites in Bangladesh | SSC, HSC & Admission',
    description:
      'Find Bangladesh education news websites covering schools, colleges, universities, exams, admissions and scholarships. Compare Bangla and English publishers.',
    imageAlt:
      'Education news websites in Bangladesh covering schools, examinations, admissions and universities',
    itemListName: 'Education news websites in Bangladesh',
  },
  keywordStrategy: {
    primary: ['education news websites in Bangladesh'],
    secondary: [
      'Bangladesh education news websites',
      'Bangla education news websites',
      'education news sources Bangladesh',
    ],
    supporting: [
      'SSC and HSC exam updates',
      'university admission news',
      'teacher recruitment news',
      'scholarship news Bangladesh',
    ],
    intentNotes:
      'Target source-discovery intent. Use SSC, HSC, admission and result phrases only as supporting coverage themes; this page is not a results or admission service.',
  },
  sources: educationEntries,
  specialistHeading: 'Specialist education publications',
  specialistIntro:
    'Education-focused Bangladeshi publishers covering schools, colleges, universities, teachers, examinations and education administration.',
  sectionHeading: 'Education sections of established publishers',
  sectionIntro:
    'Newspapers and newsrooms with dedicated education coverage. Each listing opens the publisher’s own education page.',
  coverageNotes: [
    {
      title: 'Schools, colleges and examinations',
      description:
        'Education reporting about schools, colleges, curricula, SSC and HSC examinations, results and education administration.',
    },
    {
      title: 'University and admission coverage',
      description:
        'University news, campus reporting, admission updates and higher-education developments.',
    },
    {
      title: 'Teachers and recruitment',
      description:
        'Teacher-related reporting, MPO updates, recruitment and education-sector employment news.',
    },
    {
      title: 'Scholarships and education policy',
      description:
        'Scholarship coverage, education policy, public decisions and changes affecting students and institutions.',
    },
  ],
  faqs: [
    {
      question: 'Which Bangladesh websites publish education news?',
      answer:
        'This directory lists specialist education publishers alongside education sections from established Bangladeshi newspapers. Each card identifies the source type and links to the publisher’s own website.',
    },
    {
      question: 'Can I find SSC, HSC and admission updates here?',
      answer:
        'Some listed publishers report on SSC and HSC examinations, results and university admissions. This page is a source directory, not an examination-results service; confirm important dates and notices with the relevant education board or institution.',
    },
    {
      question: 'Where can I read Bangla education news?',
      answer:
        'The directory includes Bangla-language education publishers and Bangla newspaper sections. Choose the language shown on each listing and open the original publisher for its latest reporting.',
    },
  ],
  exploreLinks: [
    {
      to: '/job-news',
      label: 'Job and career websites',
      description: 'Job portals, recruitment authorities and career news sources.',
    },
    {
      to: '/technology-news',
      label: 'Technology news websites',
      description: 'ICT, gadgets, AI and digital technology coverage.',
    },
    {
      to: '/online-news',
      label: 'Bangladeshi online newspapers',
      description: 'Browse the wider online newsroom directory.',
    },
    {
      to: '/bangla-newspapers',
      label: 'Bangla newspapers',
      description: 'Explore Bengali-language newspapers from Bangladesh.',
    },
  ],
})

export const technologyDirectory = buildDirectory({
  id: 'technology-news',
  path: '/technology-news',
  label: 'Technology News',
  shortLabel: 'Technology',
  eyebrow: 'Curated technology directory',
  heading: 'Technology News Websites in Bangladesh',
  intro:
    'Explore Bangladeshi technology news websites covering ICT, gadgets, telecom, software, startups, cybersecurity, artificial intelligence and digital innovation. This directory combines specialist technology publications with technology sections from established publishers. Each listing links to its original source.',
  seo: {
    title: 'Technology News Websites in Bangladesh | Bangla Tech',
    description:
      'Find Bangladeshi technology news websites covering ICT, gadgets, telecom, AI, cybersecurity and startups. Browse Bangla and English tech sources.',
    imageAlt:
      'Technology news websites in Bangladesh covering ICT, gadgets, telecom and startups',
    itemListName: 'technology news websites in Bangladesh',
  },
  keywordStrategy: {
    primary: ['technology news websites in Bangladesh'],
    secondary: [
      'Bangla technology news websites',
      'Bangladesh technology news sources',
      'Bangla tech news websites',
    ],
    supporting: [
      'ICT news Bangladesh',
      'gadget news Bangladesh',
      'AI news Bangladesh',
      'telecom news Bangladesh',
      'cybersecurity news Bangladesh',
    ],
    intentNotes:
      'Target discovery of technology publishers. Do not imply that this directory provides product reviews, support or breaking news itself.',
  },
  sources: technologyEntries,
  specialistHeading: 'Specialist technology publications',
  specialistIntro:
    'Bangladeshi technology and ICT publishers focused on gadgets, telecom, software, digital services and technology developments.',
  sectionHeading: 'Technology sections of established publishers',
  sectionIntro:
    'Newspapers and digital newsrooms with dedicated technology or startup coverage. Each listing opens the publisher’s own topic page.',
  coverageNotes: [
    {
      title: 'ICT and digital services',
      description:
        'Bangladesh’s ICT sector, software, digital services, technology policy and the local technology industry.',
    },
    {
      title: 'Gadgets and telecom',
      description:
        'Smartphones, computers, consumer technology, telecom services, product coverage and reviews where published.',
    },
    {
      title: 'AI and cybersecurity',
      description:
        'Artificial intelligence, cyber safety, data security and notable developments in digital technology.',
    },
    {
      title: 'Startups and innovation',
      description:
        'Technology businesses, startups, innovation, entrepreneurship and the digital economy.',
    },
  ],
  faqs: [
    {
      question: 'Which topics do Bangladeshi technology news websites cover?',
      answer:
        'Coverage differs by publisher and can include ICT, gadgets, telecom, software, AI, cybersecurity, startups and digital policy. The topics on each card describe the coverage reviewed for that source.',
    },
    {
      question: 'Where can I read Bangla technology news?',
      answer:
        'The directory includes Bangla-language technology publications as well as technology sections from larger news publishers. The language is identified on each listing.',
    },
    {
      question: 'Does this directory provide gadget reviews or technical support?',
      answer:
        'No. It helps readers find publishers that report on technology and may publish reviews or explainers. Articles, reviews and support remain on each publisher’s own website.',
    },
  ],
  exploreLinks: [
    {
      to: '/education-news',
      label: 'Education news websites',
      description: 'Schools, universities, examinations and admission coverage.',
    },
    {
      to: '/health-news',
      label: 'Health news websites',
      description: 'Public health, hospitals and medical reporting.',
    },
    {
      to: '/business-news',
      label: 'Business and finance',
      description: 'Bangladeshi business, finance and economic publications.',
    },
    {
      to: '/online-news',
      label: 'Bangladeshi online newspapers',
      description: 'Browse the wider online newsroom directory.',
    },
  ],
})

export const jobDirectory = buildDirectory({
  id: 'job-news',
  path: '/job-news',
  label: 'Job & Career Websites',
  shortLabel: 'Jobs & Careers',
  eyebrow: 'Curated job and career directory',
  heading: 'Job Websites & Official Recruitment Portals in Bangladesh',
  intro:
    'Find job-search platforms, official recruitment portals and Bangladeshi publishers covering government and private-sector jobs, BCS, bank recruitment, teaching careers and career guidance. Each listing is labelled by source type so readers can distinguish a job platform from a news publisher or recruiting authority.',
  notice:
    'This is a directory of job platforms, recruitment authorities and career-news publishers — not a live vacancy feed. Always verify the original circular, eligibility requirements, application process and deadline on the recruiting authority’s official website.',
  seo: {
    title: 'Job Websites in Bangladesh | Job Portals & Official Sources',
    description:
      'Compare job websites and official recruitment portals in Bangladesh, including private job platforms, government notices, BCS and career news sources.',
    imageAlt:
      'Job websites and official recruitment portals in Bangladesh',
    itemListName: 'job websites and official recruitment portals in Bangladesh',
  },
  keywordStrategy: {
    primary: [
      'job websites in Bangladesh',
      'job portals Bangladesh',
    ],
    secondary: [
      'government job portal Bangladesh',
      'official job circular websites Bangladesh',
      'Bangladesh career websites',
    ],
    supporting: [
      'BCS recruitment source',
      'bank job circular sources',
      'private job search platform Bangladesh',
      'teacher recruitment news Bangladesh',
    ],
    intentNotes:
      'Do not target “latest job circular” or generic “job circular Bangladesh” as the primary promise unless the page becomes a maintained live vacancy feed. This page is a directory of sources and portals.',
  },
  sources: jobEntries,
  specialistHeading: 'Job platforms and official recruitment sources',
  specialistIntro:
    'Job-search services and recruiting authorities are grouped here separately from newspapers. The type shown on each card explains whether it is a platform or an official source.',
  sectionHeading: 'Career and recruitment coverage from publishers',
  sectionIntro:
    'Newspapers and specialist newsrooms that publish job, recruitment and career-related reporting.',
  coverageNotes: [
    {
      title: 'Private-sector job platforms',
      description:
        'Services where employers publish vacancies and jobseekers search for private-sector opportunities.',
    },
    {
      title: 'Government recruitment and BCS',
      description:
        'Official recruitment authorities and notices for public-service recruitment and BCS examinations.',
    },
    {
      title: 'Bank and teaching careers',
      description:
        'Publisher coverage and official sources relating to bank recruitment, teacher recruitment and education-sector jobs.',
    },
    {
      title: 'Check the original circular',
      description:
        'Use the recruiting authority’s own notice to confirm eligibility, fees, application instructions and closing dates before applying.',
    },
  ],
  faqs: [
    {
      question: 'Which job websites and recruitment portals are listed?',
      answer:
        'The directory includes private job-search platforms, official recruitment sources and Bangladeshi publishers that report on jobs and careers. The source type is displayed on each card.',
    },
    {
      question: 'Does this page show the latest job circulars?',
      answer:
        'No. This page is a directory, not a live vacancy feed. Open the relevant platform or recruiting authority and check the original notice for current vacancies and deadlines.',
    },
    {
      question: 'Where should I verify a government job circular?',
      answer:
        'Use the recruiting authority’s official website and application portal. A newspaper report can help readers discover a circular, but the official notice controls the requirements and deadline.',
    },
  ],
  exploreLinks: [
    {
      to: '/education-news',
      label: 'Education news websites',
      description: 'Education policy, examinations and university updates.',
    },
    {
      to: '/online-news',
      label: 'Bangladeshi online newspapers',
      description: 'Browse publishers that report on national and local news.',
    },
    {
      to: '/bangla-newspapers',
      label: 'Bangla newspapers',
      description: 'Explore Bengali-language newspapers from Bangladesh.',
    },
    {
      to: '/news-agencies',
      label: 'News agencies',
      description: 'Find news agencies and their official websites.',
    },
  ],
})

export const healthDirectory = buildDirectory({
  id: 'health-news',
  path: '/health-news',
  label: 'Health News',
  shortLabel: 'Health',
  eyebrow: 'Curated health directory',
  heading: 'Health News Websites in Bangladesh',
  intro:
    'Find Bangladeshi publishers with dedicated health coverage, including public health, hospitals, disease prevention, healthcare policy and medical research. This directory currently focuses on health sections maintained by established newsrooms; each listing opens the publisher’s own page.',
  seo: {
    title: 'Health News Websites in Bangladesh | Bangla & English Sources',
    description:
      'Find Bangladeshi health news websites covering public health, hospitals, disease prevention, medical research and healthcare policy.',
    imageAlt:
      'Health news websites in Bangladesh covering public health and medical reporting',
    itemListName: 'health news websites in Bangladesh',
  },
  keywordStrategy: {
    primary: ['health news websites in Bangladesh'],
    secondary: [
      'Bangla health news websites',
      'Bangladesh health news sources',
      'medical news publishers Bangladesh',
    ],
    supporting: [
      'public health news Bangladesh',
      'hospital news Bangladesh',
      'healthcare policy news Bangladesh',
      'disease prevention news Bangladesh',
    ],
    intentNotes:
      'Target publisher/source discovery only. Do not target symptom, diagnosis, treatment or medical-advice queries. Keep the directory clearly separate from clinical advice.',
  },
  sources: healthEntries,
  specialistHeading: 'Specialist health publications',
  specialistIntro:
    'This directory currently lists established newsroom health sections rather than standalone specialist health publishers.',
  specialistEmpty:
    'No standalone specialist health publication has been verified for this directory yet. The listings below are health sections maintained by established publishers.',
  sectionHeading: 'Health sections of established publishers',
  sectionIntro:
    'Newspapers and online newsrooms with publisher-owned health coverage. These links open health topics or dedicated health sections, not third-party copies.',
  coverageNotes: [
    {
      title: 'Public health and prevention',
      description:
        'Reporting about public-health programmes, disease prevention, outbreaks and health awareness.',
    },
    {
      title: 'Hospitals and healthcare services',
      description:
        'News about hospitals, healthcare access, medical services and developments in Bangladesh’s health sector.',
    },
    {
      title: 'Medical research and health policy',
      description:
        'Coverage of medical research, expert commentary and public decisions affecting healthcare.',
    },
  ],
  faqs: [
    {
      question: 'Which Bangladesh publishers have health news sections?',
      answer:
        'This directory links to health coverage maintained by Bangladeshi newspapers and online newsrooms. Each listing opens the publisher’s own health page or topic feed.',
    },
    {
      question: 'Can I use this directory for medical advice?',
      answer:
        'No. This is a directory of news publishers, not a medical service. News articles do not replace advice from a qualified healthcare professional.',
    },
    {
      question: 'Where can I read Bangla health news?',
      answer:
        'The directory includes Bangla-language health coverage as well as English-language publisher sections. Check the language label on each listing.',
    },
  ],
  exploreLinks: [
    {
      to: '/agriculture-news',
      label: 'Agriculture news websites',
      description: 'Farming, fisheries, livestock and agricultural reporting.',
    },
    {
      to: '/technology-news',
      label: 'Technology news websites',
      description: 'ICT, AI, gadgets and digital innovation.',
    },
    {
      to: '/news-agencies',
      label: 'News agencies',
      description: 'Find news agencies and their official websites.',
    },
    {
      to: '/online-news',
      label: 'Bangladeshi online newspapers',
      description: 'Browse the wider online newsroom directory.',
    },
  ],
})

export const agricultureDirectory = buildDirectory({
  id: 'agriculture-news',
  path: '/agriculture-news',
  label: 'Agriculture News',
  shortLabel: 'Agriculture',
  eyebrow: 'Curated agriculture directory',
  heading: 'Agriculture News Websites in Bangladesh',
  intro:
    'Discover Bangladeshi agriculture news websites covering farming, crops, fisheries, livestock, farmers’ issues, agribusiness and agricultural technology. This directory combines specialist agriculture publications with agriculture sections from established newspapers and news agencies. Every listing links to the publisher’s own site.',
  seo: {
    title: 'Agriculture News Websites in Bangladesh | কৃষি সংবাদ',
    description:
      'Explore Bangladeshi agriculture news websites covering farming, crops, fisheries, livestock and agribusiness. Visit each publisher’s own page.',
    imageAlt:
      'Agriculture news websites in Bangladesh covering farming, crops, fisheries and livestock',
    itemListName: 'agriculture news websites in Bangladesh',
  },
  keywordStrategy: {
    primary: [
      'agriculture news websites in Bangladesh',
      'Bangla agriculture news websites',
    ],
    secondary: [
      'Bangladesh agriculture news sources',
      'Bangla krishi news websites',
      'agriculture news publishers Bangladesh',
    ],
    supporting: [
      'farming news Bangladesh',
      'fisheries news Bangladesh',
      'livestock news Bangladesh',
      'crop news Bangladesh',
      'agribusiness news Bangladesh',
    ],
    intentNotes:
      'Target agriculture-source discovery. Use crop, fisheries, livestock and agribusiness terms only where the listed publishers genuinely cover them.',
  },
  sources: agricultureEntries,
  specialistHeading: 'Specialist agriculture publications',
  specialistIntro:
    'Bangla-language agriculture publishers focused on farming, crop production, fisheries, livestock and agricultural development.',
  sectionHeading: 'Agriculture sections of established publishers',
  sectionIntro:
    'Newspapers and news agencies with agriculture reporting. Each card opens the publisher’s own topic page or section.',
  coverageNotes: [
    {
      title: 'Farming and crop production',
      description:
        'Agricultural practices, crop production, farmers’ issues, seeds, fertiliser and seasonal developments.',
    },
    {
      title: 'Fisheries and livestock',
      description:
        'Fisheries, aquaculture, livestock, poultry and related rural industries where covered by the publisher.',
    },
    {
      title: 'Agribusiness and rural markets',
      description:
        'Agricultural trade, supply chains, rural markets, food systems and agriculture policy.',
    },
    {
      title: 'Agricultural technology',
      description:
        'Research, farming technology and innovation relevant to Bangladesh’s agriculture sector.',
    },
  ],
  faqs: [
    {
      question: 'Which agriculture news websites in Bangladesh are listed?',
      answer:
        'The directory includes specialist agriculture publishers along with agriculture sections from established newspapers and news agencies. Each listing describes the source and links to its own website.',
    },
    {
      question: 'Do these publishers cover fisheries and livestock?',
      answer:
        'Some listed sources publish coverage about fisheries, aquaculture, livestock and poultry. Review the topics on each card to find the publishers most relevant to your interests.',
    },
    {
      question: 'Can I find live crop or agricultural market prices here?',
      answer:
        'This is a directory of agriculture news sources, not a live market-price service. Follow a publisher or the relevant official authority for current prices and notices.',
    },
  ],
  exploreLinks: [
    {
      to: '/health-news',
      label: 'Health news websites',
      description: 'Public health, hospitals and medical reporting.',
    },
    {
      to: '/business-news',
      label: 'Business and finance',
      description: 'Business, markets and the wider economy.',
    },
    {
      to: '/news-agencies',
      label: 'News agencies',
      description: 'Find news agencies and their official websites.',
    },
    {
      to: '/online-news',
      label: 'Bangladeshi online newspapers',
      description: 'Browse the wider online newsroom directory.',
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
export const topicDirectoryList = [
  entertainmentDirectory,
  sportsDirectory,
  educationDirectory,
  technologyDirectory,
  jobDirectory,
  healthDirectory,
  agricultureDirectory,
]

export const topicDirectories = Object.fromEntries(
  topicDirectoryList.map((directory) => [directory.id, directory]),
)

export const getTopicDirectory = (id) => topicDirectories[id] ?? null
