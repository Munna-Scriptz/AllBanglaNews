import {
  WORLDWIDE_LAST_VERIFIED,
  formatVerifiedDate,
} from './siteInfo.js'

/**
 * Curated Bengali-language newspapers and publications based outside
 * Bangladesh. This page has its own dataset so it does not change the main
 * directory category counts. Every entry links to the publisher's own site.
 */
export const worldwidePublications = [
  {
    id: 'ww-anandabazar-patrika',
    name: 'Anandabazar Patrika',
    nativeName: 'আনন্দবাজার পত্রিকা',
    country: 'India',
    city: 'Kolkata',
    language: 'Bengali',
    type: 'Daily newspaper',
    website: 'https://www.anandabazar.com/',
    logo: '/logos/worldwide/anandabazar.svg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Kolkata-based Bengali daily from ABP Group, covering West Bengal, national and international news alongside sports, business and culture.',
  },
  {
    id: 'ww-bartaman-patrika',
    name: 'Bartaman Patrika',
    nativeName: 'বর্তমান',
    country: 'India',
    city: 'Kolkata',
    language: 'Bengali',
    type: 'Daily newspaper',
    website: 'https://bartamanpatrika.com/',
    logo: '/logos/worldwide/bartaman.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Kolkata Bengali daily covering West Bengal politics, regional reporting, sports, entertainment and national affairs.',
  },
  {
    id: 'ww-ei-samay',
    name: 'Ei Samay',
    nativeName: 'এই সময়',
    country: 'India',
    city: 'Kolkata',
    language: 'Bengali',
    type: 'Daily newspaper',
    website: 'https://eisamay.com/',
    logo: '/logos/worldwide/ei-samay.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Bengali daily launched in Kolkata in 2012, publishing West Bengal, Indian and international news for print and online readers.',
  },
  {
    id: 'ww-sangbad-pratidin',
    name: 'Sangbad Pratidin',
    nativeName: 'সংবাদ প্রতিদিন',
    country: 'India',
    city: 'Kolkata',
    language: 'Bengali',
    type: 'Daily newspaper',
    website: 'https://www.sangbadpratidin.in/',
    logo: '/logos/worldwide/sangbad-pratidin.svg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Kolkata Bengali daily newspaper covering state politics, sports, entertainment and breaking news from India and abroad.',
  },
  {
    id: 'ww-aajkaal',
    name: 'Aajkaal',
    nativeName: 'আজকাল',
    country: 'India',
    city: 'Kolkata',
    language: 'Bengali',
    type: 'Daily newspaper',
    website: 'https://www.aajkaal.in/',
    logo: '/logos/worldwide/aajkaal.svg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Bengali newspaper published from Kolkata, with coverage of West Bengal, national news, business, culture and sport.',
  },
  {
    id: 'ww-uttarbanga-sambad',
    name: 'Uttarbanga Sambad',
    nativeName: 'উত্তরবঙ্গ সংবাদ',
    country: 'India',
    city: 'Siliguri',
    language: 'Bengali',
    type: 'Daily newspaper',
    website: 'https://uttarbangasambad.com/',
    logo: '/logos/worldwide/uttarbanga-sambad.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Siliguri-based Bengali daily focused on North Bengal, with regional, national and international reporting.',
  },
  {
    id: 'ww-janomot',
    name: 'Janomot',
    nativeName: 'জনমত',
    country: 'United Kingdom',
    city: 'London',
    language: 'Bengali',
    type: 'Weekly newspaper',
    website: 'https://www.janomot.com/',
    logo: '/logos/worldwide/janomot.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A London-based Bengali weekly serving British Bengali readers with UK, Bangladesh and community news.',
  },
  {
    id: 'ww-london-bangla',
    name: 'London Bangla',
    nativeName: 'লন্ডন বাংলা',
    country: 'United Kingdom',
    city: 'London',
    language: 'Bengali',
    type: 'Newspaper',
    website: 'https://londonbangla.com/',
    logo: '/logos/worldwide/london-bangla.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A London community newspaper publishing local, UK, Bangladesh and international news for Bengali readers.',
  },
  {
    id: 'ww-bangla-post-uk',
    name: 'Bangla Post',
    nativeName: 'বাংলাপোস্ট',
    country: 'United Kingdom',
    city: 'London',
    language: 'Bengali',
    type: 'Newspaper',
    website: 'https://banglapost.co.uk/',
    logo: '/logos/worldwide/bangla-post-uk.jpg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A UK Bengali newspaper from London covering community affairs, Bangladesh, international news, sport and opinion.',
  },
  {
    id: 'ww-bangla-sanglap',
    name: 'Bangla Sanglap',
    nativeName: 'বাংলা সংলাপ',
    country: 'United Kingdom',
    city: 'London',
    language: 'Bengali',
    type: 'Newspaper',
    website: 'https://banglasanglap.co.uk/',
    logo: '/logos/worldwide/bangla-sanglap.jpg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A London-based bilingual Bengali newspaper launched in 2010, covering British Bangladeshi community news, politics and international affairs.',
  },
  {
    id: 'ww-thikana',
    name: 'Thikana News',
    nativeName: 'ঠিকানা',
    country: 'United States',
    city: 'New York',
    language: 'Bengali',
    type: 'Newspaper',
    website: 'https://thikananews.com/',
    logo: '/logos/worldwide/thikana.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A New York-based Bengali newspaper covering US community news, immigration, Bangladesh and world affairs.',
  },
  {
    id: 'ww-bangla-patrika-usa',
    name: 'Bangla Patrika USA',
    nativeName: 'বাংলা পত্রিকা ইউএসএ',
    country: 'United States',
    city: 'Long Island City',
    language: 'Bengali',
    type: 'Weekly newspaper',
    website: 'https://www.banglapatrikausa.com/',
    logo: '/logos/worldwide/bangla-patrika-usa.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A weekly Bengali newspaper published from Long Island City, New York, covering the Bangladeshi community, US news and Bangladesh.',
  },
  {
    id: 'ww-weekly-bangla-mail',
    name: 'Weekly Bangla Mail',
    nativeName: 'বাংলা মেইল',
    country: 'Canada',
    city: 'Toronto',
    language: 'Bengali',
    type: 'Weekly newspaper',
    website: 'https://thebanglamail.com/',
    logo: '/logos/worldwide/weekly-bangla-mail.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Toronto-based Bengali weekly newspaper covering Canadian community news, Bangladesh and international affairs.',
  },
  {
    id: 'ww-the-bengali-times',
    name: 'The Bengali Times',
    nativeName: 'দ্য বেঙ্গলি টাইমস',
    country: 'Canada',
    city: 'Toronto',
    language: 'Bengali',
    type: 'Digital weekly',
    website: 'https://thebengalitimes.com/',
    logo: '/logos/worldwide/the-bengali-times.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Toronto-based Bengali digital weekly covering Canadian community news, Bangladesh, sport, entertainment and opinion.',
  },
  {
    id: 'ww-shukhobor24',
    name: 'Shukhobor24',
    nativeName: 'সুখবর২৪',
    country: 'Canada',
    city: 'Toronto',
    language: 'Bengali',
    type: 'Online news portal',
    website: 'https://shukhobor24.com/',
    logo: '/logos/worldwide/shukhobor24.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Toronto-based Bengali online news portal covering Canadian community affairs, Bangladesh and international stories.',
  },
  {
    id: 'ww-bangla-express',
    name: 'Bangla Express',
    nativeName: 'বাংলা এক্সপ্রেস',
    country: 'United Arab Emirates',
    city: 'Dubai',
    language: 'Bengali',
    type: 'Online newspaper',
    website: 'https://banglaexpressonline.com/',
    logo: '/logos/worldwide/bangla-express.png',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'A Bengali online newspaper for the Bangladeshi community in the UAE, covering Dubai, Abu Dhabi, Emirates news and Bangladesh.',
  },
]

/**
 * Bengali-language services from international broadcasters. These are kept
 * separate from the country listings because they are not local newspapers.
 */
export const internationalBengaliMedia = [
  {
    id: 'ww-bbc-bangla',
    name: 'BBC News Bangla',
    nativeName: 'বিবিসি নিউজ বাংলা',
    country: 'United Kingdom',
    city: 'London',
    language: 'Bengali',
    type: 'International broadcaster',
    website: 'https://www.bbc.com/bengali',
    logo: '/logos/worldwide/bbc-bangla.svg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      "The BBC's Bengali-language news service, providing reporting and analysis from the UK and around the world for Bengali audiences.",
  },
  {
    id: 'ww-voa-bangla',
    name: 'VOA Bangla',
    nativeName: 'ভিওএ বাংলা',
    country: 'United States',
    city: 'Washington, D.C.',
    language: 'Bengali',
    type: 'International broadcaster',
    website: 'https://www.voabangla.com/',
    logo: '/logos/worldwide/voa-bangla.svg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      'The Bengali service of Voice of America, covering US, South Asian and international news for Bengali-speaking audiences.',
  },
  {
    id: 'ww-dw-bangla',
    name: 'DW Bangla',
    nativeName: 'ডিডব্লিউ বাংলা',
    country: 'Germany',
    city: 'Bonn',
    language: 'Bengali',
    type: 'International broadcaster',
    website: 'https://www.dw.com/bn/',
    logo: '/logos/worldwide/dw-bangla.svg',
    verified: true,
    lastVerified: WORLDWIDE_LAST_VERIFIED,
    description:
      "Deutsche Welle's Bengali-language service, offering German, European and international reporting for Bengali readers.",
  },
]

export const worldwideCountryOrder = [
  'India',
  'United Kingdom',
  'United States',
  'Canada',
  'United Arab Emirates',
]

export const worldwideCountries = worldwideCountryOrder.filter((country) =>
  worldwidePublications.some((item) => item.country === country),
)

export function getWorldwidePublicationsByCountry() {
  return worldwideCountries
    .map((country) => ({
      country,
      items: worldwidePublications.filter((item) => item.country === country),
    }))
    .filter((group) => group.items.length > 0)
}

/** Verified Bengali-language newspapers published in India. */
export const indianBanglaPublications = worldwidePublications.filter(
  (item) => item.country === 'India',
)

const verifiedDate = formatVerifiedDate(WORLDWIDE_LAST_VERIFIED)

export const indianBanglaNewspaperFaqs = [
  {
    question: 'Which Bangla newspapers are published in India?',
    answer: `This list includes ${indianBanglaPublications.length} Bengali-language newspapers published in India, among them Anandabazar Patrika, Bartaman and Sangbad Pratidin. Every entry links to the publisher’s official website; last verified ${verifiedDate}.`,
  },
  {
    question: 'How many Indian Bangla newspapers are listed?',
    answer: `There are ${indianBanglaPublications.length} verified Indian Bangla newspaper entries, last verified ${verifiedDate}. The worldwide directory also includes Bengali publications from other countries.`,
  },
  {
    question: 'Where can I read an Indian Bangla e-paper?',
    answer:
      'Several publishers in this list offer digital editions. Open the official site from a listing to see current e-paper access; this directory does not host newspaper pages.',
  },
  {
    question: 'ভারতে কোন বাংলা পত্রিকা পড়া যায়?',
    lang: 'bn',
    answer: `আনন্দবাজার পত্রিকা, বর্তমান ও সংবাদ প্রতিদিন সহ ${indianBanglaPublications.length}টি ভারতীয় বাংলা পত্রিকা এখানে তালিকাভুক্ত আছে।`,
  },
  {
    question: 'ভারতীয় বাংলা ই-পেপার কোথায়?',
    lang: 'bn',
    answer:
      'প্রতিটি তালিকার অফিসিয়াল ওয়েবসাইট লিংক থেকে বর্তমান ই-পেপার সুবিধা দেখতে পারেন।',
  },
]
