/**
 * TV guide schedule data.
 *
 * Keep programme schedules separate from the channel directory records in
 * publications.js. Only verified broadcaster schedule data should be added
 * here. Do not add sample programmes, invented times, or guessed "live"
 * statuses.
 *
 * Expected programme shape:
 * {
 *   id: 'btv-2026-12-08-2000-news',
 *   channelId: 'btv',                  // matches publications.js id
 *   title: 'Programme title',
 *   description: 'Optional programme description.',
 *   category: 'News',
 *   startTime: '2026-12-08T20:00:00+06:00', // ISO-8601 with Asia/Dhaka offset
 *   endTime: '2026-12-08T20:50:00+06:00',
 *   date: '2026-12-08',                 // YYYY-MM-DD in Asia/Dhaka
 *   sourceUrl: 'https://example.com/schedule',
 *   sourceType: 'official',
 *   verificationStatus: 'verified',
 *   verifiedAt: '2026-12-08',
 *   lastVerifiedAt: '2026-12-08',      // kept for older schema consumers
 * }
 *
 * Unlisted gaps are deliberately left empty. Never invent a programme to
 * bridge two verified slots.
 */

export const TV_GUIDE_TIME_ZONE = 'Asia/Dhaka'
export const TV_GUIDE_LOCALE = 'en-BD'

// Set when a real schedule source is connected and reviewed.
export const TV_GUIDE_LAST_VERIFIED = '2026-12-08'

// Date the guide page itself was last reviewed (not a schedule date).
export const TV_GUIDE_LAST_REVIEWED = '2026-12-08'

/**
 * Plain-language answers about how this guide works. The same strings power
 * the visible quick answers and the FAQPage structured data, so they must stay
 * accurate and free of invented schedule claims.
 */
export const tvGuideFaqs = [
  {
    question: 'What is on TV tonight in Bangladesh?',
    answer:
      "Tonight's programmes appear in the Tonight's TV Guide section, ordered by start time and grouped by channel. Only programmes from a verified broadcaster schedule are listed; if a channel's schedule has not been verified yet, the page says so instead of guessing.",
  },
  {
    question: 'Is there a single TV guide for all Bangladeshi TV channels?',
    answer:
      'Bangladesh does not have one national TV listing service used by every channel, so programme information is published broadcaster by broadcaster. This page is built as a single date-based guide for the TV channels in our directory and expands as official schedules are connected.',
  },
  {
    question: 'How does the guide decide which programme is on air now?',
    answer:
      "On-air status is calculated from each programme's ISO-8601 start and end time in the Asia/Dhaka timezone. The On air list is shown only for today's selected date, and a programme is marked On air only when the current Bangladesh time falls inside its verified slot.",
  },
  {
    question: 'Which Bangladeshi channels are included in the TV guide?',
    answer:
      "The guide reuses the TV channel records in our directory, including news and entertainment broadcasters. Every channel card links to the broadcaster's official website so you can check its own schedule when a verified listing is not available.",
  },
  {
    question: 'Why do some channels show no programme schedule?',
    answer:
      'Schedules are added only from official broadcaster sources, with a source link and verification time recorded for each programme. Channels without a connected or reviewed source show an empty state rather than placeholder programmes.',
  },
]

const BTV_SOURCE_URL = 'https://migrate.btvlive.gov.bd/channel/BTV'

export const tvScheduleSources = [
  {
    channelId: 'btv',
    name: 'BTV programme guide',
    url: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    timezone: TV_GUIDE_TIME_ZONE,
  },
]

/**
 * Verified schedule slots. Every record below is sourced from the official
 * BTV programme guide page and preserves its source URL and verification
 * metadata. Gaps between listed times are intentionally not filled.
 */
export const tvProgrammes = [
  {
    id: 'btv-2026-12-08-0800-ajker-sokal',
    channelId: 'btv',
    title: 'সরাসরি সংগীতানুষ্ঠান: আজকের সকাল',
    category: 'Music',
    startTime: '2026-12-08T08:00:00+06:00',
    endTime: '2026-12-08T08:45:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-0925-krishi-o-khamarir-kotha',
    channelId: 'btv',
    title: 'কৃষি ভিত্তিক অনুষ্ঠান: কৃষি ও খামারির কথা',
    category: 'Education',
    startTime: '2026-12-08T09:25:00+06:00',
    endTime: '2026-12-08T09:50:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-1035-nupurer-chonde',
    channelId: 'btv',
    title: 'শিশু-কিশোরদের অংশগ্রহণে নৃত্য বিষয়ক অনুষ্ঠান: নূপুরের ছন্দে',
    category: 'Entertainment',
    startTime: '2026-12-08T10:35:00+06:00',
    endTime: '2026-12-08T11:05:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-1130-amader-muktijuddho',
    channelId: 'btv',
    title: 'মুক্তিযুদ্ধ বিষয়ক অনুষ্ঠান: আমাদের মুক্তিযুদ্ধ',
    category: 'Documentary',
    startTime: '2026-12-08T11:30:00+06:00',
    endTime: '2026-12-08T11:55:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-1155-promotional-filler',
    channelId: 'btv',
    title: 'প্রমোশনাল/ফিলার',
    category: 'Filler',
    startTime: '2026-12-08T11:55:00+06:00',
    endTime: '2026-12-08T12:00:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-1200-amader-rosui-ghor',
    channelId: 'btv',
    title: 'রান্না বিষয়ক অনুষ্ঠান: আমাদের রসুই ঘর',
    category: 'Lifestyle',
    startTime: '2026-12-08T12:00:00+06:00',
    endTime: '2026-12-08T12:20:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-1700-dolonchapa',
    channelId: 'btv',
    title: 'নজরুল সঙ্গীতের অনুষ্ঠান: দোলনচাঁপা',
    category: 'Music',
    startTime: '2026-12-08T17:00:00+06:00',
    endTime: '2026-12-08T18:00:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-1945-promotional-filler',
    channelId: 'btv',
    title: 'প্রমোশনাল/ফিলার',
    category: 'Filler',
    startTime: '2026-12-08T19:45:00+06:00',
    endTime: '2026-12-08T20:00:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-2000-8pm-news',
    channelId: 'btv',
    title: 'রাত ৮ টার সংবাদ',
    category: 'News',
    startTime: '2026-12-08T20:00:00+06:00',
    endTime: '2026-12-08T20:50:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-2050-promotional-filler',
    channelId: 'btv',
    title: 'প্রমোশনাল/ফিলার',
    category: 'Filler',
    startTime: '2026-12-08T20:50:00+06:00',
    endTime: '2026-12-08T21:00:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-2100-thake-tobuo-bhalobasha',
    channelId: 'btv',
    title: 'এ সপ্তাহের নাটক: থাকে তবুও ভালোবাসা',
    category: 'Drama',
    startTime: '2026-12-08T21:00:00+06:00',
    endTime: '2026-12-08T21:45:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-2200-the-music-legends',
    channelId: 'btv',
    title: 'সংগীতানুষ্ঠান: দ্যা মিউজিক লেজেন্ডস',
    category: 'Music',
    startTime: '2026-12-08T22:00:00+06:00',
    endTime: '2026-12-08T23:05:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
  {
    id: 'btv-2026-12-08-2305-banchao-dhoritri-banchuk-pran',
    channelId: 'btv',
    title: 'পরিবেশ ও জলবায়ু বিষয়ক অনুষ্ঠান: বাঁচাও ধরিত্রী বাঁচুক প্রাণ',
    category: 'Documentary',
    startTime: '2026-12-08T23:05:00+06:00',
    endTime: '2026-12-08T23:30:00+06:00',
    date: '2026-12-08',
    sourceUrl: BTV_SOURCE_URL,
    sourceType: 'official',
    verificationStatus: 'verified',
    verifiedAt: '2026-12-08',
    lastVerifiedAt: '2026-12-08',
  },
]

export const hasTvScheduleData = tvProgrammes.length > 0

export const getTvGuideDate = (value = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TV_GUIDE_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(value)

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
  return `${values.year}-${values.month}-${values.day}`
}

export const getTvGuideTime = (value = new Date()) =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: TV_GUIDE_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(value)

export const formatTvGuideDate = (isoDate) => {
  const date = new Date(`${isoDate}T00:00:00+06:00`)
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: TV_GUIDE_TIME_ZONE,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export const formatTvGuideShortDate = (isoDate) => {
  const date = new Date(`${isoDate}T00:00:00+06:00`)
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: TV_GUIDE_TIME_ZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date)
}

export const formatTvGuideClock = (value = new Date()) =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: TV_GUIDE_TIME_ZONE,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(value)

export const formatProgrammeTime = (isoTimestamp) =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: TV_GUIDE_TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(isoTimestamp))

export const getProgrammeStatus = (programme, now = new Date()) => {
  const start = new Date(programme.startTime).getTime()
  const end = new Date(programme.endTime).getTime()
  const current = now.getTime()

  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    return { state: 'unknown', progress: 0, remainingMinutes: 0 }
  }

  if (current < start) {
    return {
      state: 'upcoming',
      progress: 0,
      remainingMinutes: Math.max(0, Math.round((start - current) / 60000)),
    }
  }

  if (current >= end) {
    return { state: 'ended', progress: 100, remainingMinutes: 0 }
  }

  const duration = end - start
  const elapsed = current - start
  return {
    state: 'live',
    progress: Math.min(100, Math.max(0, (elapsed / duration) * 100)),
    remainingMinutes: Math.max(0, Math.round((end - current) / 60000)),
  }
}

export const getTvProgrammesForDate = (isoDate) =>
  tvProgrammes
    .filter((programme) => programme.date === isoDate)
    .sort(
      (a, b) =>
        new Date(a.startTime).getTime() - new Date(b.startTime).getTime(),
    )

export const getTvGuideDates = (baseDate = getTvGuideDate()) => {
  const dates = []
  const start = new Date(`${baseDate}T00:00:00+06:00`)

  for (let offset = -1; offset <= 3; offset += 1) {
    const date = new Date(start)
    date.setUTCDate(start.getUTCDate() + offset)
    const isoDate = getTvGuideDate(date)
    const hasSchedules = getTvProgrammesForDate(isoDate).length > 0
    const isToday = isoDate === baseDate
    const isTomorrow =
      isoDate ===
      getTvGuideDate(new Date(start.getTime() + 24 * 60 * 60 * 1000))

    // Only expose yesterday when real historical schedules exist.
    if (offset === -1 && !hasSchedules) continue

    const weekday = new Intl.DateTimeFormat('en-GB', {
      timeZone: TV_GUIDE_TIME_ZONE,
      weekday: 'short',
    }).format(new Date(`${isoDate}T00:00:00+06:00`))
    const dayMonth = new Intl.DateTimeFormat('en-GB', {
      timeZone: TV_GUIDE_TIME_ZONE,
      day: 'numeric',
      month: 'short',
    }).format(new Date(`${isoDate}T00:00:00+06:00`))

    const isRelative = isToday || isTomorrow || offset === -1

    dates.push({
      isoDate,
      label: isToday
        ? 'Today'
        : isTomorrow
          ? 'Tomorrow'
          : offset === -1
            ? 'Yesterday'
            : weekday,
      weekday,
      dayMonth,
      // Keep the weekday visible even when the first line is a relative label.
      secondary: isRelative ? `${weekday} ${dayMonth}` : dayMonth,
      isRelative,
      isToday,
      hasSchedules,
    })
  }

  return dates
}
