import { getCategoryCount } from './publications.js'
import { formatVerifiedDate } from './siteInfo.js'

/**
 * Original, category-specific guide copy. This content sits alongside the
 * searchable directory and is intentionally written for readers, not repeated
 * keyword lists.
 */
const verified = formatVerifiedDate()
const counts = {
  bangla: getCategoryCount('bangla'),
  english: getCategoryCount('english'),
  online: getCategoryCount('online'),
  agencies: getCategoryCount('agencies'),
  tv: getCategoryCount('tv'),
}

export const categoryContent = {
  bangla: {
    heading: 'About the Bangla newspaper list',
    banglaParagraph:
      'বাংলাদেশের জাতীয়, আঞ্চলিক, ব্যবসা ও খেলাধুলার খবর প্রকাশ করে এমন বাংলা দৈনিক পত্রিকার তালিকা এখানে একত্র করা হয়েছে। প্রতিটি লিংক সরাসরি পত্রিকার অফিসিয়াল ওয়েবসাইটে নিয়ে যাবে, যেখানে আজকের সংবাদ ও ই-পেপার পড়া যাবে।',
    paragraphs: [
      'Bangla newspapers remain the backbone of daily news in Bangladesh. This Bangla newspaper list brings together Bengali-language dailies that publish national, regional, business, sports and cultural reporting, from long-established titles such as Ittefaq and Prothom Alo to newer national dailies.',
      'The list includes national papers, regional titles and publications with printed editions, e-paper editions or online newspapers. A printed edition is the physical newspaper; an e-paper reproduces those pages online; an online Bangla newspaper or news portal updates stories throughout the day. They are different ways to follow newspaper news, and each entry here opens the publisher’s own site.',
      'Start with a national daily if you want broad Bangladesh news and analysis. For district reporting, use the local newspapers directory, where regional titles are grouped by division. You can also search this list by publication name, then check the official site for coverage, archive access and the current edition.',
      'People often search for popular Bangla newspapers, but this directory does not measure circulation, readership or influence. Display order is editorial. For a broader Bangladeshi newspaper list that also includes English-language papers, use the English newspapers directory linked below. This list is a finding aid: it helps you compare sources and reach the right publisher without republishing any stories.',
      'Every entry links directly to the publication’s official website, where you can read today’s stories, browse the archive or open the e-paper edition when one is offered. If a link has changed, use the contact page to suggest a correction.',
    ],
    highlights: [
      'National Bengali dailies and their official websites',
      'Regional titles and routes to division-based local papers',
      'Printed editions, e-papers and online news portals',
      'Direct publisher links, with no republished stories',
    ],
    related: [
      {
        label: 'Top 10 newspapers in Bangladesh',
        to: '/top-newspapers-in-bangladesh',
        description:
          'An editorial guide to ten national dailies, with verified facts.',
      },
      {
        label: 'Bangladesh daily newspaper list',
        to: '/daily-newspapers',
        description:
          'Daily-published Bangla and English papers in one curated list.',
      },
      {
        label: 'Find district-level Bangla newspapers',
        to: '/local-newspapers',
        description:
          'Regional titles grouped by Bangladesh’s eight divisions.',
      },
      {
        label: 'Browse Bangladeshi e-papers',
        to: '/e-paper',
        description:
          'Page-for-page digital editions of leading Bangla dailies.',
      },
      {
        label: 'Explore online Bangla news portals',
        to: '/online-news',
        description:
          'Digital-first newsrooms publishing throughout the day.',
      },
      {
        label: 'Browse business and financial news',
        to: '/business-news',
        description: 'Market, banking and economy coverage.',
      },
      {
        label: 'See all English newspapers in Bangladesh',
        to: '/english-newspapers',
        description: 'English-language dailies and business papers.',
      },
    ],
    faqTitle: 'Bangla newspaper questions',
    faqs: [
      {
        question: 'What is the full Bangla newspaper list?',
        answer: `This page lists ${counts.bangla} Bengali-language newspaper entries in the directory, each linked to the publisher’s official website. The list was last verified ${verified}.`,
      },
      {
        question: 'How many Bangla newspapers are in the list?',
        answer: `There are ${counts.bangla} Bangla newspaper entries, last verified ${verified}. E-paper editions appear in a separate cross-cutting view, so that category count is different.`,
      },
      {
        question: 'Which are the main Bangla dailies?',
        answer:
          'Prothom Alo, Ittefaq, Kaler Kantho, Jugantor and Samakal are national dailies with broad coverage in the list. This is a starting set, not a circulation or popularity ranking.',
      },
      {
        question: 'বাংলাদেশে কতটি বাংলা পত্রিকা আছে?',
        lang: 'bn',
        answer: `এই তালিকায় ${counts.bangla}টি বাংলা সংবাদপত্র রয়েছে, সর্বশেষ যাচাই ${verified}। প্রতিটি লিংক প্রকাশকের অফিসিয়াল ওয়েবসাইটে নিয়ে যায়।`,
      },
      {
        question: 'বাংলা পত্রিকার ই-পেপার কোথায়?',
        lang: 'bn',
        answer: 'ই-পেপার ডাইরেক্টরিতে যাচাই করা ডিজিটাল সংস্করণের লিংক আছে।',
        link: { to: '/e-paper', label: 'ই-পেপার দেখুন' },
      },
    ],
  },
  local: {
    heading: 'About local newspapers and district news outlets',
    banglaParagraph:
      'ঢাকা, চট্টগ্রাম, রাজশাহী, খুলনা, বরিশাল, সিলেট, রংপুর ও ময়মনসিংহ—আটটি বিভাগের জেলা পর্যায়ের পত্রিকা ও স্থানীয় সংবাদ পোর্টাল এখানে বিভাগ অনুযায়ী সাজানো হয়েছে। প্রতিটি কার্ড সংশ্লিষ্ট প্রকাশনার অফিসিয়াল ওয়েবসাইটে নিয়ে যাবে।',
    paragraphs: [
      'Local newspapers cover the districts, towns and communities that national dailies often reach only briefly. This section groups verified district-level titles by Bangladesh’s eight divisions, with each card showing the outlet’s main coverage area. Some are established print papers; others are digital-first local newsrooms.',
      'Coverage varies. A district title may report on one upazila, a whole district or a wider region, and not every district currently has a verified publication in this directory. Listings link to the publisher’s own site and are not ranked by size, traffic or influence.',
    ],
    highlights: [
      'District-level papers across eight divisions',
      'Local news portals and regional dailies',
      'Cards labelled with the main coverage district',
    ],
    related: [
      {
        label: 'Browse Bangla newspapers',
        to: '/bangla-newspapers',
        description: 'National Bengali dailies and regional titles.',
      },
      {
        label: 'Listen to Bangladeshi radio',
        to: '/radio',
        description: 'FM and state stations with official streams.',
      },
      {
        label: 'Find local e-paper editions',
        to: '/e-paper',
        description: 'Digital editions from Bangladeshi publishers.',
      },
    ],
  },
  online: {
    heading: 'About Bangladeshi online news portals',
    banglaParagraph:
      'বাংলাদেশের অনলাইন সংবাদপত্র ও বাংলা নিউজ পোর্টালের তালিকা এখানে দেওয়া হয়েছে। দিনের সর্বশেষ খবর, রাজনীতি, অর্থনীতি, খেলা ও বিনোদনের আপডেট পেতে যেকোনো পোর্টালের অফিসিয়াল সাইটে যান।',
    paragraphs: [
      'Online news portals publish continuously, often breaking stories before the next print edition. This collection covers digital-first Bangla and English newsrooms, including national portals, wire services and specialist outlets.',
      'Use the list to compare sources, follow a developing story or find a newsroom that covers a particular beat. Each link opens the publisher’s own website. For printed editions, visit the Bangla newspaper list; for page-for-page digital editions, see the e-paper directory. The list is a finding aid, not a ranking of accuracy or reach; display order is editorial.',
    ],
    highlights: [
      'Digital-first Bangla newsrooms',
      'National news agencies and wire services',
      'English-language online outlets',
    ],
    related: [
      {
        label: 'Browse the Bangla newspaper list',
        to: '/bangla-newspapers',
        description: 'National Bengali dailies in print and online.',
      },
      {
        label: 'Find today’s e-paper editions',
        to: '/e-paper',
        description: 'Digital editions from Bangladeshi publishers.',
      },
      {
        label: 'Explore Bangladeshi TV channels',
        to: '/tv-channels',
        description: 'News and current-affairs broadcasters.',
      },
    ],
    faqTitle: 'Online newspaper questions',
    faqs: [
      {
        question: 'What are the online newspapers in Bangladesh?',
        answer: `The directory lists ${counts.online} online newspapers and news portals in Bangladesh, including bdnews24, Bangla Tribune and Jago News 24. The list was last verified ${verified}.`,
      },
      {
        question: 'Which Bangla online newspapers are most visited?',
        answer: `The directory does not measure visits or publish a most-visited ranking; it lists ${counts.online} online outlets last verified ${verified}. Use the list to compare sources and open each publisher’s own site.`,
      },
      {
        question: 'বাংলাদেশে কতটি অনলাইন সংবাদপত্র আছে?',
        lang: 'bn',
        answer: `এই তালিকায় ${counts.online}টি অনলাইন সংবাদপত্র ও নিউজ পোর্টাল রয়েছে, সর্বশেষ যাচাই ${verified}।`,
      },
      {
        question: 'বাংলা অনলাইন নিউজ পোর্টাল কোথায়?',
        lang: 'bn',
        answer: 'bdnews24, Bangla Tribune ও Jago News 24 সহ বাংলা নিউজ পোর্টাল এখানে তালিকাভুক্ত আছে।',
      },
    ],
  },
  epaper: {
    heading: 'About Bangladeshi e-papers and digital editions',
    banglaParagraph:
      'আজকের বাংলা ও ইংরেজি পত্রিকার ই-পেপার এখানে খুঁজে পাবেন। যেখানে সরাসরি ই-পেপার লিংক যাচাই করা গেছে, সেখানে লিংকটি সংশ্লিষ্ট পত্রিকার অফিসিয়াল ডিজিটাল সংস্করণে নিয়ে যাবে; অন্যথায় পত্রিকার অফিসিয়াল হোমপেজে নিয়ে যাবে। কিছু ই-পেপার বিনামূল্যে, আবার কিছু সাবস্ক্রিপশনভিত্তিক।',
    paragraphs: [
      'An e-paper reproduces the printed newspaper page by page, usually as a PDF or an interactive reader. This list collects Bangladeshi publications that offer a digital edition, so you can read today’s paper without leaving your browser.',
      'Access rules vary by publisher, and the publisher controls whether an edition is free, registration-only or subscription-only. The links below go to each publisher’s official site; use the publication’s own e-paper section to choose a date and edition. Where a direct e-paper address has been verified, the listing opens that edition; otherwise it keeps the publisher’s homepage so you can find the current issue.',
    ],
    highlights: [
      'Page-for-page digital newspaper editions',
      'Bangla and English dailies in one list',
      'Official publisher links, not copies',
    ],
    related: [
      {
        label: 'Browse Bangla newspapers',
        to: '/bangla-newspapers',
        description: 'The Bengali dailies behind the digital editions.',
      },
      {
        label: 'See all English newspapers',
        to: '/english-newspapers',
        description: 'English-language dailies with online editions.',
      },
      {
        label: 'Explore online news portals',
        to: '/online-news',
        description: 'Continuously updated Bangla news sites.',
      },
    ],
  },
  radio: {
    heading: 'About Bangladeshi radio stations',
    banglaParagraph:
      'বাংলাদেশের এফএম ও রাষ্ট্রীয় রেডিও স্টেশনের অফিসিয়াল ওয়েবসাইট ও লাইভ শোনার লিংক এখানে দেওয়া হয়েছে। সম্প্রচার সময়সূচি ও স্ট্রিমিং সেবা সংশ্লিষ্ট স্টেশন নিয়ন্ত্রণ করে।',
    paragraphs: [
      'Bangladesh’s radio scene includes state broadcaster Bangladesh Betar and a group of private FM stations, most based in Dhaka with online streams for listeners elsewhere. This list links to official station sites where live audio, programme information or contact details are available.',
      'Streams and schedules can change without notice, and some stations may require a player or app. The directory does not host or relay audio; every link opens the broadcaster’s own website. For local newspapers and TV channels, use the related directory sections.',
    ],
    highlights: [
      'State and private FM stations',
      'Official station websites and live players',
      'No third-party streaming aggregators',
    ],
    related: [
      {
        label: 'Browse local newspapers',
        to: '/local-newspapers',
        description: 'District titles grouped by division.',
      },
      {
        label: 'Explore Bangladeshi TV channels',
        to: '/tv-channels',
        description: 'News and current-affairs broadcasters.',
      },
      {
        label: 'Browse online news portals',
        to: '/online-news',
        description: 'Digital-first Bangla newsrooms.',
      },
    ],
  },
  english: {
    heading: 'About the All English Newspapers list',
    banglaParagraph:
      'বাংলাদেশ থেকে প্রকাশিত ইংরেজি দৈনিক ও ব্যবসায়িক পত্রিকার তালিকা এখানে রয়েছে। জাতীয়, আন্তর্জাতিক, অর্থনীতি ও মতামতের ইংরেজি সংবাদ পড়তে প্রতিটি পত্রিকার অফিসিয়াল ওয়েবসাইটে যান।',
    paragraphs: [
      'Bangladesh’s English-language press serves readers who prefer English coverage of national politics, business, culture and international affairs. This list covers all Bangladeshi English newspapers in the directory, from The Daily Star and Dhaka Tribune to business, financial and weekly titles.',
      'English titles often provide analysis and opinion alongside daily news. Each entry links to the publisher’s official website; some also offer e-paper editions, which you can find in the e-paper directory. For Bengali-language titles, use the All Bangla Newspapers list. Together, the two pages cover all Bangla and English newspapers in the directory.',
    ],
    highlights: [
      'All Bangladeshi English newspapers in the directory',
      'National English dailies and business papers',
      'Weekly news magazines and analysis',
      'Official publisher websites and e-paper editions',
    ],
    related: [
      {
        label: 'Top 10 English newspapers in Bangladesh',
        to: '/top-english-newspapers-in-bangladesh',
        description: 'A short list of major English daily names and official links.',
      },
      {
        label: 'Browse all Bangla newspapers',
        to: '/bangla-newspapers',
        description: 'The Bengali-language press, alongside this English list.',
      },
      {
        label: 'Bangladesh daily newspaper list',
        to: '/daily-newspapers',
        description: 'English and Bangla titles that publish every day.',
      },
      {
        label: 'Find English e-papers',
        to: '/e-paper',
        description: 'Digital editions of Bangladeshi English dailies.',
      },
      {
        label: 'Browse business and financial news',
        to: '/business-news',
        description: 'Market, banking and economy coverage.',
      },
      {
        label: 'Browse international publications',
        to: '/international',
        description: 'Global newspapers and news agencies.',
      },
    ],
    faqTitle: 'English newspaper questions',
    faqs: [
      {
        question: 'What are the English newspapers in Bangladesh?',
        answer: `This English newspaper list contains ${counts.english} English-language newspapers and weeklies in Bangladesh, with official links for The Daily Star, Dhaka Tribune, The Financial Express and others. The list was last verified ${verified}.`,
      },
      {
        question: 'How many English newspapers are in the list?',
        answer: `There are ${counts.english} English newspaper entries, last verified ${verified}. The count includes dailies, business papers and weekly titles in the directory.`,
      },
      {
        question: 'Which English daily should I start with?',
        answer:
          'Start with The Daily Star for broad national and international reporting, or Dhaka Tribune for news, business and analysis. The Financial Express is the practical choice for markets; these are starting points, not a ranking.',
        link: {
          to: '/top-english-newspapers-in-bangladesh',
          label: 'See the top 10 English guide',
        },
      },
      {
        question: 'Where can I read English newspapers online?',
        answer:
          'Every entry opens the publisher’s official website, and the e-paper directory lists verified digital editions of several English dailies.',
        link: { to: '/e-paper', label: 'Browse English e-papers' },
      },
      {
        question: 'বাংলাদেশে কতটি ইংরেজি পত্রিকা আছে?',
        lang: 'bn',
        answer: `এই তালিকায় ${counts.english}টি ইংরেজি সংবাদপত্র রয়েছে, সর্বশেষ যাচাই ${verified}।`,
      },
      {
        question: 'ইংরেজি ই-পেপার কোথায় পড়ব?',
        lang: 'bn',
        answer: 'যাচাই করা ইংরেজি ডিজিটাল সংস্করণের লিংক ই-পেপার ডাইরেক্টরিতে আছে।',
        link: { to: '/e-paper', label: 'ই-পেপার দেখুন' },
      },
    ],
  },
  tv: {
    heading: 'About television channels in Bangladesh',
    banglaParagraph:
      'বাংলাদেশের বাংলা টিভি চ্যানেল ও সংবাদ সম্প্রচারকের তালিকা এখানে দেওয়া হয়েছে। লাইভ বাংলা নিউজ, টক শো ও বুলেটিন দেখতে চ্যানেলের অফিসিয়াল ওয়েবসাইট বা লাইভ স্ট্রিম পেজ ব্যবহার করুন।',
    paragraphs: [
      'Bangladesh’s television sector includes 24-hour news channels, general entertainment broadcasters and state-owned television. This list of television channels in Bangladesh focuses on broadcasters with a public website or live news page, so you can follow bulletins, talk shows and current-affairs coverage from the source.',
      'Television channels including Somoy TV, Ekattor TV, Jamuna TV, NTV and RTV publish rolling news and current-affairs programmes. Channels such as Ekushey Television (listed as Ekushey TV), Independent Television (Independent TV) and Diganta TV sit alongside general broadcasters including ATN Bangla, Channel i and Maasranga TV. Listing here is editorial and does not rank outlets by audience, reach or influence.',
      'BTV is the state owned television broadcaster of Bangladesh. Its own history page records the first experimental transmission on 25 December 1964 in what was then East Pakistan; Banglapedia describes the same pilot service. The station later became Bangladesh Television after independence, so the 1964 date belongs to the broadcaster’s origin, not to a private channel.',
      'What a broadcaster puts online varies. Some channels broadcast live bulletins on their own websites; others publish clips, schedules or programme pages. Streaming rights, country restrictions and caption options are controlled by the broadcaster, so check the official page for the channels broadcast in your region rather than assuming every feed is available everywhere.',
      'Use this list to compare coverage, not to choose by popularity alone. For fast text updates, pair a channel with an online news portal or one of the Bangla newspapers in the directory. For major stories, reading more than one source helps you separate reporting from commentary. Every entry opens the publisher’s own site; the directory does not embed video or claim access to paywalled streams.',
      'If a live page has moved, send a correction through the contact page. Schedules, programme names and streaming availability can change without notice.',
    ],
    highlights: [
      '24-hour Bangla news and current-affairs channels',
      'State-owned, private and satellite broadcasters',
      'Official websites, live pages and programme schedules',
      'No ranking by audience, reach or influence',
    ],
    related: [
      {
        label: 'Tonight’s TV guide',
        to: '/tv-guide',
        description: 'What’s on TV tonight in Bangladesh, by weekday.',
      },
      {
        label: 'Explore online news portals',
        to: '/online-news',
        description: 'Text and video reporting from Bangladeshi newsrooms.',
      },
      {
        label: 'Listen to Bangladeshi radio stations',
        to: '/radio',
        description: 'FM and state stations with official live pages.',
      },
      {
        label: 'Browse Bangla newspapers',
        to: '/bangla-newspapers',
        description: 'National Bengali dailies and their websites.',
      },
      {
        label: 'See international broadcasters',
        to: '/international',
        description: 'Global news channels and publications.',
      },
    ],
    sources: [
      {
        label: 'BTV history',
        url: 'https://btv.gov.bd/site/page/e487d0cb-a283-4640-9bed-fa73044d84bd/%E0%A6%87%E0%A6%A4%E0%A6%BF%E0%A6%B9%E0%A6%BE%E0%A6%B8',
      },
      {
        label: 'Banglapedia: Television',
        url: 'https://en.banglapedia.org/index.php/Television',
      },
    ],
    faqTitle: 'TV channel questions',
    faqs: [
      {
        question: 'How many TV channels are in Bangladesh?',
        answer: `The directory lists ${counts.tv} television channels in Bangladesh, last verified ${verified}. The list covers news, entertainment and state broadcasters with a public website or live page.`,
      },
      {
        question: 'What are the Bangladeshi news channels?',
        answer:
          'News channels in the list include Somoy TV, Ekattor TV, Jamuna TV, NTV and RTV, alongside BTV’s state service. Each entry opens the broadcaster’s own site; listing order is editorial.',
      },
      {
        question: 'Where can I watch Bangladeshi TV channels live?',
        answer:
          'Open a channel’s official website or live page from its directory card; availability and stream rights are set by the broadcaster. The directory does not host video.',
      },
      {
        question: 'Where is tonight’s TV guide?',
        answer: 'Tonight’s Bangladesh TV schedule is on the dedicated TV guide page.',
        link: { to: '/tv-guide', label: 'Open the TV guide' },
      },
      {
        question: 'বাংলাদেশে কতটি টিভি চ্যানেল আছে?',
        lang: 'bn',
        answer: `এই তালিকায় ${counts.tv}টি টিভি চ্যানেল রয়েছে, সর্বশেষ যাচাই ${verified}।`,
      },
      {
        question: 'আজ রাতের টিভি গাইড কোথায়?',
        lang: 'bn',
        answer: 'আজ রাতের টিভি সময়সূচি আলাদা টিভি গাইড পাতায় আছে।',
        link: { to: '/tv-guide', label: 'টিভি গাইড দেখুন' },
      },
    ],
  },
  business: {
    heading: 'About Bangladeshi business and financial news',
    banglaParagraph:
      'বাংলাদেশের ব্যবসা, অর্থনীতি, পুঁজিবাজার ও ব্যাংকিং সংবাদের প্রকাশনা এখানে একত্র করা হয়েছে। প্রতিটি লিংক সংশ্লিষ্ট প্রকাশনার অফিসিয়াল ওয়েবসাইটে নিয়ে যাবে, যেখানে বাজার তথ্য ও অর্থনৈতিক প্রতিবেদন পাওয়া যাবে।',
    paragraphs: [
      'Business coverage in Bangladesh ranges from daily newspapers with dedicated market sections to specialist portals tracking stocks, banking, commodities and personal finance. This list brings those sources together so readers can compare reporting and market information in one place.',
      'Some entries are full newsrooms with original reporting; others are specialist data or market sites. Access rules, subscription requirements and update frequency are controlled by each publisher. The directory does not provide investment advice and does not rank outlets by accuracy, traffic or influence.',
    ],
    highlights: [
      'Business dailies and financial newspapers',
      'Stock-market and banking news portals',
      'Economy, trade and personal-finance coverage',
    ],
    related: [
      {
        label: 'Browse Bangla newspapers',
        to: '/bangla-newspapers',
        description: 'National Bengali dailies with business sections.',
      },
      {
        label: 'Explore online news portals',
        to: '/online-news',
        description: 'Digital-first newsrooms covering the economy.',
      },
      {
        label: 'See all English newspapers',
        to: '/english-newspapers',
        description: 'English-language business and financial dailies.',
      },
    ],
  },
  magazines: {
    heading: 'About Bangladeshi magazines and periodicals',
    banglaParagraph:
      'বাংলাদেশের সাপ্তাহিক, মাসিক, সাহিত্য, বিজ্ঞান, প্রযুক্তি ও বিশেষ আগ্রহের ম্যাগাজিনের তালিকা এখানে রয়েছে। প্রকাশনার সময়সূচি ও পড়ার নিয়ম সংশ্লিষ্ট প্রকাশক নির্ধারণ করে।',
    paragraphs: [
      'Bangladesh has a long magazine tradition, from literary and current-affairs monthlies to technology, science, travel and specialist periodicals. This section collects publications that maintain a public web presence, whether they publish full issues online or selected articles.',
      'Publication frequency, archive access and subscription rules vary widely. Some magazines are print-first with a small online archive; others publish continuously on the web. Each link opens the publisher’s own site, and inclusion is not a ranking of editorial quality or reach.',
    ],
    highlights: [
      'Literary, current-affairs and specialist magazines',
      'Weekly, monthly and occasional periodicals',
      'Official publisher websites and archives',
    ],
    related: [
      {
        label: 'Browse Bangla newspapers',
        to: '/bangla-newspapers',
        description: 'Daily news publications and their websites.',
      },
      {
        label: 'Explore online news portals',
        to: '/online-news',
        description: 'Digital-first reporting and analysis.',
      },
      {
        label: 'See Bangladeshi e-papers',
        to: '/e-paper',
        description: 'Digital newspaper editions and archives.',
      },
    ],
  },
  agencies: {
    heading: 'About news agencies in Bangladesh and worldwide',
    banglaParagraph:
      'বাংলাদেশ ও বিশ্বের সংবাদ সংস্থা, ওয়্যার সার্ভিস ও সিন্ডিকেটেড সংবাদ সরবরাহকারীর তালিকা এখানে দেওয়া হয়েছে। সংস্থাগুলো তাদের নিজস্ব নিউজরুম ও গ্রাহকদের মাধ্যমে সংবাদ পরিবেশন করে।',
    paragraphs: [
      'A news agency, or wire service, distributes reporting that newspapers, broadcasters and websites then edit and publish. This list includes Bangladeshi agencies such as BSS, UNB and BNA alongside international services including Reuters, AP and AFP.',
      'Agency websites may be written for subscribers, editors or the general public, and some stories are not freely available. Each link opens the organisation’s own site. The directory does not republish wire copy and does not claim that every agency covers Bangladesh in the same depth.',
      'Use this page to find the original source of a wire report, then compare it with the newspapers and online news portals that publish agency copy. Listings are editorial and are not ranked by reach, accuracy or influence.',
    ],
    highlights: [
      'Bangladesh-based agencies and global wire services',
      'Official agency websites and public reporting',
      'A finding aid, not a ranking of news outlets',
    ],
    related: [
      {
        label: 'Browse Bangla newspapers',
        to: '/bangla-newspapers',
        description: 'Daily papers and their newsroom websites.',
      },
      {
        label: 'Bangladesh daily newspaper list',
        to: '/daily-newspapers',
        description: 'Bangla and English dailies that publish every day.',
      },
      {
        label: 'Browse online news portals',
        to: '/online-news',
        description: 'Digital newsrooms that publish agency reporting.',
      },
      {
        label: 'See international publications',
        to: '/international',
        description: 'Global newspapers and broadcasters.',
      },
    ],
    faqTitle: 'News agency questions',
    faqs: [
      {
        question: 'What is a news agency?',
        answer: `A news agency distributes reporting to newspapers, broadcasters and websites, which then edit and publish it. The directory lists ${counts.agencies} agencies and wire services, last verified ${verified}.`,
      },
      {
        question: 'What are the news agencies in Bangladesh?',
        answer:
          'Bangladeshi agencies in the list include BSS, UNB and BNA, each linked to its own site. The entries also include international wire services, and the order is editorial.',
      },
      {
        question: 'What is the difference between a news agency and a newspaper?',
        answer:
          'An agency supplies reporting to many outlets; a newspaper publishes its own edition for readers. Agency copy can appear in several papers, which is why the original source is useful.',
      },
      {
        question: 'What are the biggest international news agencies?',
        answer:
          'Reuters, AP and AFP are major international services included here, but this directory does not measure size, reach or audience. The list is a finding aid, not a ranking.',
      },
      {
        question: 'সংবাদ সংস্থা কী?',
        lang: 'bn',
        answer: 'সংবাদ সংস্থা পত্রিকা, টিভি ও ওয়েবসাইটের জন্য সংবাদ সরবরাহ করে।',
      },
      {
        question: 'বাংলাদেশে কোন সংবাদ সংস্থা আছে?',
        lang: 'bn',
        answer: `তালিকায় BSS, UNB ও BNA সহ ${counts.agencies}টি সংবাদ সংস্থা ও ওয়্যার সার্ভিস রয়েছে, সর্বশেষ যাচাই ${verified}।`,
      },
    ],
  },
  international: {
    heading: 'About international news today and Bangla-language sources',
    banglaParagraph:
      'বিশ্বের বিভিন্ন দেশের সংবাদপত্র, নিউজ এজেন্সি ও আন্তর্জাতিক সংবাদমাধ্যমের তালিকা এখানে রয়েছে। বিবিসি বাংলা, ডয়চে ভেলে বাংলা ও ভিওএ বাংলাসহ বাংলা ভাষার আন্তর্জাতিক সংবাদসেবাও এখানে পাবেন।',
    paragraphs: [
      'International publications add context to Bangladesh’s news, from South Asian politics to global markets and conflict reporting. This selection includes global news agencies, newspapers and broadcasters with strong online coverage.',
      'These links leave the All Bangla Newspapers directory and open the publisher’s own website. Paywalls, registration requirements and regional availability are set by each publication. The selection focuses on outlets with accessible online reporting and, where available, Bangla-language services. It is a reading list, not a claim that every outlet covers Bangladesh equally.',
      'For international news in Bangla, sources such as BBC Bangla, DW Bangla and VOA Bangla explain world events for Bengali readers. Readers looking for international news bangla coverage can compare those services with English-language outlets such as BBC News, Al Jazeera and Reuters to see how the same story is framed in each language.',
    ],
    highlights: [
      'Global news agencies and wire services',
      'International newspapers and magazines',
      'World broadcasters with online reporting',
    ],
    related: [
      {
        label: 'Browse all English newspapers in Bangladesh',
        to: '/english-newspapers',
        description: 'Bangladeshi English-language dailies.',
      },
      {
        label: 'Explore Bangladeshi online news',
        to: '/online-news',
        description: 'National portals and news agencies.',
      },
      {
        label: 'See Bangladeshi TV channels',
        to: '/tv-channels',
        description: 'Local news and current-affairs broadcasters.',
      },
    ],
  },
}
