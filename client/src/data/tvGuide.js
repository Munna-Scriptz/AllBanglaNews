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
 *   id: 'somoy-tv-2026-12-08-1900-news',
 *   channelId: 'somoy-tv',            // matches publications.js id
 *   title: 'Programme title',
 *   description: 'Optional programme description.',
 *   category: 'News',                 // News, Entertainment, Sports, Movies, etc.
 *   startTime: '2026-12-08T19:00:00+06:00', // ISO-8601 with Asia/Dhaka offset
 *   endTime: '2026-12-08T20:00:00+06:00',
 *   date: '2026-12-08',               // YYYY-MM-DD in Asia/Dhaka
 *   sourceUrl: 'https://example.com/schedule',
 *   lastVerifiedAt: '2026-12-08T10:00:00+06:00',
 * }
 */

export const TV_GUIDE_TIME_ZONE = 'Asia/Dhaka'
export const TV_GUIDE_LOCALE = 'en-BD'

// Set when a real schedule source is connected and reviewed.
export const TV_GUIDE_LAST_VERIFIED = null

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
      "On-air status is calculated from each programme's ISO-8601 start and end time in the Asia/Dhaka timezone. A programme is marked On air only when the current Bangladesh time falls inside a verified schedule slot.",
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

export const tvScheduleSources = []

export const tvProgrammes = []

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
