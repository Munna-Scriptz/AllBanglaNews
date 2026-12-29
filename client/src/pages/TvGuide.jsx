import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  Search,
  Tv,
  X,
} from 'lucide-react'
import PublicationLogo from '../components/newspaper/PublicationLogo'
import NowCard from '../components/tv/NowCard'
import { getPublicationsByCategory } from '../data/publications'
import {
  TV_GUIDE_LAST_REVIEWED,
  formatVerifiedDate,
} from '../data/siteInfo'
import {
  TV_GUIDE_TIME_ZONE,
  formatProgrammeRemaining,
  formatProgrammeTime,
  formatTvGuideClock,
  formatTvGuideDate,
  getProgrammeStatus,
  getTvGuideDayIndex,
  getTvGuideTime,
  getTvGuideWeekdays,
  getTvProgrammesForDay,
  hasTvScheduleData,
  isOvernightProgramme,
  tvGuideFaqs,
  tvProgrammes,
} from '../data/tvGuide'

const DEFAULT_CATEGORY = 'All categories'

// Read the day rendered into prerendered HTML on the first client render so
// hydration matches byte-for-byte even if the visitor arrives on a later day.
// The mount effect below immediately switches to the viewer's real weekday.
const getInitialSelectedDay = () => {
  if (typeof document !== 'undefined') {
    const attr = document
      .getElementById('tv-guide-schedule')
      ?.getAttribute('data-initial-day')
    if (attr) {
      const parsed = Number(attr)
      if (Number.isInteger(parsed) && parsed >= 0 && parsed <= 6) return parsed
    }
  }
  return getTvGuideDayIndex(new Date())
}

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

const formatStartsIn = (minutes) => {
  if (minutes <= 0) return 'Starting soon'
  if (minutes < 60) return `Starts in ${minutes} min`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins ? `Starts in ${hours}h ${mins}m` : `Starts in ${hours}h`
}

function EmptySchedule({ title, description }) {
  return (
    <div className="rounded-[10px] border border-dashed border-line-strong bg-paper px-5 py-10 text-center sm:px-6 sm:py-12">
      <div className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-muted">
        <Tv className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </div>
      <p className="mt-4 text-[15px] font-semibold tracking-[-0.02em] text-ink">
        {title}
      </p>
      <p className="mx-auto mt-2 max-w-xl text-[12.5px] leading-6 text-muted">
        {description}
      </p>
    </div>
  )
}

function ProgrammeMeta({ programme, channel, showChannel = true }) {
  const hasCategory = Boolean(programme.category)
  const hasSource = Boolean(programme.sourceUrl)
  const hasVerification =
    programme.verificationStatus === 'verified' ||
    programme.verificationStatus === 'estimated'

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] text-muted">
      {showChannel && (
        <span className="font-medium text-ink-soft">
          {channel?.name ?? 'Unknown channel'}
        </span>
      )}
      {hasCategory && (
        <>
          {showChannel && <span aria-hidden="true">/</span>}
          <span>{programme.category}</span>
        </>
      )}
      {hasSource && (
        <>
          {(showChannel || hasCategory) && <span aria-hidden="true">/</span>}
          <a
            href={programme.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-accent"
          >
            Source
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
          </a>
        </>
      )}
      {programme.verificationStatus === 'verified' && (
        <>
          {(showChannel || hasCategory || hasSource) && (
            <span aria-hidden="true">/</span>
          )}
          <span className="font-medium text-ink-soft">Verified schedule</span>
        </>
      )}
      {programme.verificationStatus === 'estimated' && (
        <>
          {(showChannel || hasCategory || hasSource) && (
            <span aria-hidden="true">/</span>
          )}
          <span
            className="font-medium text-amber-700"
            title={
              programme.notes ||
              'At least part of this time is estimated rather than confirmed.'
            }
          >
            Estimated timing
          </span>
        </>
      )}
      {programme.sourceType === 'official_archive' && (
        <>
          {(showChannel || hasCategory || hasSource || hasVerification) && (
            <span aria-hidden="true">/</span>
          )}
          <span>Archive source</span>
        </>
      )}
    </div>
  )
}

function ScheduleRow({
  programme,
  channel,
  now,
  dayIndex,
  showStatus = false,
  showChannel = true,
}) {
  const status = showStatus
    ? getProgrammeStatus(programme, dayIndex, now)
    : { state: 'scheduled', progress: 0, remainingMinutes: 0 }
  const isLive = status.state === 'live'
  const TitleTag = showChannel ? 'h3' : 'p'

  return (
    <article
      className={
        showChannel
          ? `grid gap-3 rounded-[10px] border px-4 py-3.5 sm:grid-cols-[132px_minmax(0,1fr)] sm:items-start sm:gap-4 ${isLive ? 'border-ink/15 bg-surface shadow-card' : 'border-line bg-surface/70'}`
          : `grid gap-2 sm:grid-cols-[112px_minmax(0,1fr)] sm:items-start sm:gap-4 ${isLive ? 'rounded-[8px] bg-red-50/60 px-2.5 py-2' : ''}`
      }
    >
      <div className="flex items-start justify-between gap-3 sm:block">
        <div>
          <p className="text-[13px] font-semibold tabular-nums tracking-[-0.01em] text-ink">
            {formatProgrammeTime(programme.startTime)}
          </p>
          <p className="mt-0.5 text-[11px] tabular-nums text-muted">
            to {formatProgrammeTime(programme.endTime)}
          </p>
        </div>
        {isLive && (
          <span className="mt-0 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-red-700 sm:mt-2">
            <span className="h-1.5 w-1.5 rounded-full bg-red-600" aria-hidden="true" />
            On air
          </span>
        )}
      </div>

      <div className="min-w-0">
        <div className={showChannel ? 'flex items-start gap-3' : ''}>
          {showChannel &&
            (channel ? (
              <PublicationLogo
                publication={channel}
                className="h-10 w-10 shrink-0 bg-paper p-1"
              />
            ) : (
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] border border-line bg-paper text-muted">
                <Tv className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </span>
            ))}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
              <TitleTag className="text-[14px] font-semibold leading-5 tracking-[-0.02em] text-ink sm:text-[15px]">
                {programme.title}
              </TitleTag>
              {isLive && (
                <span className="text-[10px] font-medium tabular-nums text-muted">
                  {formatProgrammeRemaining(status.remainingMinutes)}
                </span>
              )}
            </div>

            <div className="mt-1">
              <ProgrammeMeta
                programme={programme}
                channel={channel}
                showChannel={showChannel}
              />
            </div>

            {programme.description && showChannel && (
              <p className="mt-2 max-w-3xl text-[12px] leading-5 text-ink-soft/90">
                {programme.description}
              </p>
            )}

            {isLive && (
              <div className="mt-3">
                <div
                  className="h-1.5 overflow-hidden rounded-full bg-tint"
                  role="progressbar"
                  aria-label={`${programme.title} progress`}
                  aria-valuenow={Math.round(status.progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-accent transition-[width] duration-500"
                    style={{ width: `${status.progress}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function TvGuide() {
  const channels = useMemo(
    () =>
      getPublicationsByCategory('tv')
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name)),
    [],
  )
  const channelById = useMemo(
    () => new Map(channels.map((channel) => [channel.id, channel])),
    [channels],
  )
  const [now, setNow] = useState(() => new Date())
  const [isClient, setIsClient] = useState(false)
  const [selectedDay, setSelectedDay] = useState(getInitialSelectedDay)
  // Before mount (SSR and first hydration render) treat the prerendered day as
  // today so labels match the static HTML; after mount use the live Dhaka day.
  const currentDay = isClient ? getTvGuideDayIndex(now) : selectedDay
  const [selectedChannelId, setSelectedChannelId] = useState('all')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(DEFAULT_CATEGORY)
  const [viewMode, setViewMode] = useState('channel')

  useEffect(() => {
    setIsClient(true)
    // Prerendered HTML uses the build day's weekday; switch to the viewer's
    // current Bangladesh weekday as soon as the page mounts.
    setSelectedDay(getTvGuideDayIndex(new Date()))
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  const weekdayOptions = useMemo(() => getTvGuideWeekdays(), [])
  const selectedWeekday =
    weekdayOptions.find((option) => option.value === selectedDay) ??
    weekdayOptions[0]
  const isTodaySelected = selectedDay === currentDay

  const categories = useMemo(() => {
    const values = Array.from(
      new Set(
        tvProgrammes
          .map((programme) => programme.category?.trim())
          .filter(Boolean),
      ),
    ).sort((a, b) => a.localeCompare(b))
    return [DEFAULT_CATEGORY, ...values]
  }, [])

  const programmesForDay = useMemo(
    () => getTvProgrammesForDay(selectedDay),
    [selectedDay],
  )

  const scheduleCountByChannel = useMemo(() => {
    const counts = new Map()
    programmesForDay.forEach((programme) => {
      counts.set(
        programme.channelId,
        (counts.get(programme.channelId) ?? 0) + 1,
      )
    })
    return counts
  }, [programmesForDay])

  const filteredProgrammes = useMemo(() => {
    const q = normalize(query)
    return programmesForDay.filter((programme) => {
      if (selectedChannelId !== 'all' && programme.channelId !== selectedChannelId) {
        return false
      }
      if (category !== DEFAULT_CATEGORY && programme.category !== category) {
        return false
      }
      if (!q) return true
      const channel = channelById.get(programme.channelId)
      const haystack = [
        programme.title,
        programme.description,
        programme.category,
        channel?.name,
        channel?.banglaName,
      ]
        .map(normalize)
        .join(' ')
      return haystack.includes(q)
    })
  }, [programmesForDay, selectedChannelId, category, query, channelById])

  const nowPlaying = useMemo(() => {
    // On-air status is only meaningful in the browser, for the current
    // Bangladesh weekday. Include overnight slots from yesterday still running.
    if (!isClient || !isTodaySelected) return []

    const candidates = getTvProgrammesForDay(currentDay).map((programme) => ({
      programme,
      dayIndex: currentDay,
    }))
    const previousDay = (currentDay + 6) % 7
    getTvProgrammesForDay(previousDay)
      .filter(isOvernightProgramme)
      .forEach((programme) => {
        candidates.push({ programme, dayIndex: previousDay })
      })

    return candidates.filter(({ programme, dayIndex }) => {
      if (selectedChannelId !== 'all' && programme.channelId !== selectedChannelId) {
        return false
      }
      if (category !== DEFAULT_CATEGORY && programme.category !== category) {
        return false
      }
      const q = normalize(query)
      if (q) {
        const channel = channelById.get(programme.channelId)
        const haystack = [
          programme.title,
          programme.description,
          programme.category,
          channel?.name,
        ]
          .map(normalize)
          .join(' ')
        if (!haystack.includes(q)) return false
      }
      return getProgrammeStatus(programme, dayIndex, now).state === 'live'
    })
  }, [
    isClient,
    isTodaySelected,
    currentDay,
    selectedChannelId,
    category,
    query,
    channelById,
    now,
  ])

  const upcoming = useMemo(() => {
    if (!isClient || !isTodaySelected) return []
    return filteredProgrammes
      .filter(
        (programme) =>
          getProgrammeStatus(programme, selectedDay, now).state === 'upcoming',
      )
      .slice(0, 8)
  }, [filteredProgrammes, isClient, isTodaySelected, selectedDay, now])

  const selectedChannel =
    selectedChannelId === 'all' ? null : channelById.get(selectedChannelId) ?? null

  // Group today's (or the selected weekday's) filtered programmes per channel,
  // keeping chronological order inside each channel block.
  const programmesByChannel = useMemo(() => {
    const groups = new Map()
    filteredProgrammes.forEach((programme) => {
      const list = groups.get(programme.channelId) ?? []
      list.push(programme)
      groups.set(programme.channelId, list)
    })
    return channels
      .filter((channel) => groups.has(channel.id))
      .map((channel) => ({
        channel,
        programmes: groups.get(channel.id),
      }))
  }, [channels, filteredProgrammes])

  const scheduledChannelIds = useMemo(
    () => new Set(tvProgrammes.map((programme) => programme.channelId)),
    [],
  )

  // Scheduled channels come first so every channel with a published guide is
  // visible inside the first 18 cards instead of being cut off alphabetically.
  const matchingChannels = useMemo(() => {
    const q = normalize(query)
    const base = !q
      ? channels
      : channels.filter((channel) =>
        [channel.name, channel.banglaName, channel.description]
          .map(normalize)
          .join(' ')
          .includes(q),
      )
    return base
      .slice()
      .sort((a, b) => {
        const aRank = scheduledChannelIds.has(a.id) ? 0 : 1
        const bRank = scheduledChannelIds.has(b.id) ? 0 : 1
        return aRank - bRank || a.name.localeCompare(b.name)
      })
  }, [channels, query, scheduledChannelIds])

  const visibleChannels = matchingChannels.slice(0, 18)
  const hasSchedules = hasTvScheduleData && programmesForDay.length > 0
  const scheduledChannelCount = scheduledChannelIds.size
  const channelsWithDaySchedule = useMemo(
    () =>
      channels.filter(
        (channel) => (scheduleCountByChannel.get(channel.id) ?? 0) > 0,
      ),
    [channels, scheduleCountByChannel],
  )
  const hasActiveFilters =
    Boolean(query.trim()) ||
    selectedChannelId !== 'all' ||
    category !== DEFAULT_CATEGORY
  const noResults = hasSchedules && filteredProgrammes.length === 0
  const scheduledChannelNames = channels
    .filter((channel) => scheduledChannelIds.has(channel.id))
    .map((channel) => channel.name)
    .join(', ')

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="shell py-3 md:py-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-ink">Home</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3 w-3" strokeWidth={1.8} /></li>
              <li>
                <Link to="/tv-channels" className="transition-colors hover:text-ink">TV Channels</Link>
              </li>
              <li aria-hidden="true"><ChevronRight className="h-3 w-3" strokeWidth={1.8} /></li>
              <li aria-current="page" className="text-ink-soft">TV Guide</li>
            </ol>
          </nav>

          <div className="mt-2.5 grid gap-3 sm:grid-cols-[minmax(0,1fr)_236px] sm:items-center sm:gap-5 md:mt-3.5">
            <div>
              <h1 className="max-w-4xl text-[25px] font-semibold leading-[1.1] tracking-[-0.04em] text-ink sm:text-[34px] md:text-[38px]">
                TV Guide Bangladesh Today
              </h1>
              <p className="mt-1.5 max-w-3xl text-[12px] leading-[1.5] text-ink-soft/90 md:text-[13.5px] md:leading-6">
                Today&apos;s programmes and channel-wise TV schedules in
                Bangladesh Standard Time (BST, UTC+6). Check what&apos;s on TV
                now and find the TV guide tonight across Bangladesh&apos;s
                popular channels.
              </p>

              <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-medium text-ink-soft sm:text-[12px]">
                <CalendarDays className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} aria-hidden="true" />
                <span>
                  Schedule last updated:{' '}
                  <time dateTime={TV_GUIDE_LAST_REVIEWED} className="font-semibold text-ink">
                    {formatVerifiedDate(TV_GUIDE_LAST_REVIEWED)}
                  </time>
                </span>
                <span aria-hidden="true" className="text-muted">·</span>
                <span>All times in Bangladesh Standard Time (UTC+6)</span>
              </p>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-line bg-paper p-2.5 sm:p-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] font-semibold uppercase tracking-[0.06em] text-muted sm:tracking-[0.12em]">
                  Bangladesh Standard Time
                </p>

                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider text-emerald-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  Live
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                <p className="text-[24px] font-semibold leading-none tracking-[-0.05em] text-ink tabular-nums sm:text-[26px]">
                  {isClient ? formatTvGuideClock(now) : '—:—:—'}
                </p>
                <p className="text-[10px] font-medium text-ink-soft">
                  {isClient ? formatTvGuideDate(now) : 'Today in Bangladesh'}
                </p>
              </div>

              <div className="mt-2 flex flex-wrap gap-1.5 border-t border-line pt-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-surface px-1.5 py-0.5 text-[9px] font-medium text-ink-soft">
                  <CalendarDays className="h-3 w-3 text-muted" strokeWidth={1.8} aria-hidden="true" />
                  {isTodaySelected ? "Today's schedule" : `${selectedWeekday.name} schedule`}
                </span>

                <span className="inline-flex items-center gap-1 rounded-md bg-surface px-1.5 py-0.5 text-[9px] font-medium text-ink-soft">
                  <Clock3 className="h-3 w-3 text-muted" strokeWidth={1.8} aria-hidden="true" />
                  {isClient ? `${getTvGuideTime(now)} now` : 'UTC+6'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section
        id="tv-guide-schedule"
        data-initial-day={selectedDay}
        className="border-b border-line bg-paper py-3.5 md:py-6"
        aria-labelledby="tv-guide-schedule-heading"
      >
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h2
              id="tv-guide-schedule-heading"
              className="text-[21px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[24px]"
            >
              {isTodaySelected
                ? "Today's TV Schedule"
                : `${selectedWeekday.name} TV Schedule`}
            </h2>

            <div
              className="inline-flex rounded-[9px] border border-line bg-surface p-0.5"
              role="group"
              aria-label="Schedule layout"
            >
              {[
                { id: 'channel', label: 'By channel' },
                { id: 'timeline', label: 'Time order' },
              ].map((option) => {
                const active = viewMode === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setViewMode(option.id)}
                    aria-pressed={active}
                    className={`rounded-[7px] px-3 py-1.5 text-[11.5px] font-medium transition-colors ${active
                      ? 'bg-ink text-white'
                      : 'text-ink-soft hover:text-ink'
                      }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className="mt-2.5 -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5 scrollbar-none"
            role="group"
            aria-label="Select weekday"
          >
            {weekdayOptions.map((option) => {
              const active = option.value === selectedDay
              const isToday = isClient && option.value === currentDay
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSelectedDay(option.value)}
                  className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[12px] font-medium transition-colors sm:px-3 ${active
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-surface text-ink-soft hover:border-line-strong hover:text-ink'
                    }`}
                  aria-pressed={active}
                  title={`${option.name} schedule`}
                >
                  <span className="sm:hidden">{isToday ? 'Today' : option.short}</span>
                  <span className="hidden sm:inline">
                    {isToday ? `Today (${option.short})` : option.name}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            className={
              categories.length > 1
                ? 'mt-2 grid grid-cols-2 gap-2 sm:mt-2.5 md:grid-cols-[minmax(0,1fr)_190px_160px]'
                : 'mt-2 grid grid-cols-2 gap-2 sm:mt-2.5 md:grid-cols-[minmax(0,1fr)_190px]'
            }
          >
            <label className={`block ${categories.length > 1 ? 'col-span-2 md:col-span-1' : ''}`}>
              <span className="sr-only">Search TV programmes or channels</span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.8} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search programme or channel"
                  className="h-10 w-full rounded-[10px] border border-line-strong bg-surface pl-9 pr-9 text-[13px] text-ink placeholder:text-muted/80 focus:border-ink focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted hover:bg-tint hover:text-ink"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  </button>
                )}
              </div>
            </label>

            <label className="block">
              <span className="sr-only">Filter by channel</span>
              <select
                value={selectedChannelId}
                onChange={(event) => setSelectedChannelId(event.target.value)}
                className="h-10 w-full rounded-[10px] border border-line-strong bg-surface px-2.5 text-[12.5px] text-ink focus:border-ink focus:outline-none sm:px-3 sm:text-[13px]"
              >
                <option value="all">All channels</option>
                {channels.map((channel) => (
                  <option key={channel.id} value={channel.id}>{channel.name}</option>
                ))}
              </select>
            </label>

            {categories.length > 1 && (
              <label className="block">
                <span className="sr-only">Filter by category</span>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="h-10 w-full rounded-[10px] border border-line-strong bg-surface px-2.5 text-[12.5px] text-ink focus:border-ink focus:outline-none sm:px-3 sm:text-[13px]"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>
            )}
          </div>

          {channelsWithDaySchedule.length > 0 && (
            <div
              className="mt-2 flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Quick channel filter"
            >
              <span className="mr-0.5 text-[11px] font-medium text-muted">
                Channel schedule:
              </span>
              <button
                type="button"
                onClick={() => setSelectedChannelId('all')}
                aria-pressed={selectedChannelId === 'all'}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${selectedChannelId === 'all'
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-surface text-ink hover:border-line-strong'
                  }`}
              >
                All ({programmesForDay.length})
              </button>
              {channelsWithDaySchedule.map((channel) => {
                const active = selectedChannelId === channel.id
                const count = scheduleCountByChannel.get(channel.id) ?? 0
                const shortLabel = channel.id === 'btv' ? 'BTV' : channel.name
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => setSelectedChannelId(active ? 'all' : channel.id)}
                    aria-pressed={active}
                    title={`${channel.name} schedule`}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-surface text-ink hover:border-line-strong'
                      }`}
                  >
                    {shortLabel}{' '}
                    <span className={active ? 'text-white/70' : 'text-muted'}>
                      ({count})
                    </span>
                  </button>
                )
              })}
            </div>
          )}

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line pt-2 text-[11px] font-medium text-muted">
            <span>
              {filteredProgrammes.length}{' '}
              {filteredProgrammes.length === 1 ? 'programme' : 'programmes'}
              {viewMode === 'channel'
                ? ` across ${programmesByChannel.length} ${programmesByChannel.length === 1 ? 'channel' : 'channels'}`
                : ''}
            </span>
            <span>
              Bangladesh Standard Time (UTC+6)
              {isClient && isTodaySelected ? ` · ${formatTvGuideDate(now)}` : ''}
            </span>
          </div>

          {!hasSchedules ? (
            <div className="mt-4 rounded-[10px] border border-line bg-surface p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    No published programmes for this weekday
                  </p>
                  <p className="mt-1 max-w-2xl text-[12px] leading-5 text-muted">
                    Programme rows appear only from broadcaster-published
                    schedules.
                  </p>
                </div>
                <span className="inline-flex shrink-0 self-start rounded-full border border-line-strong bg-paper px-3 py-1 text-[10px] font-medium text-muted">
                  Awaiting schedule source
                </span>
              </div>
            </div>
          ) : noResults ? (
            <div className="mt-4">
              <EmptySchedule
                title="No programmes match your filters"
                description="Try a different programme name, choose another channel, or clear the category filter to see the full schedule."
              />
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSelectedChannelId('all')
                  setCategory(DEFAULT_CATEGORY)
                }}
                className="mx-auto mt-4 block rounded-[7px] border border-line-strong bg-surface px-4 py-2 text-[12.5px] font-medium text-ink hover:border-ink hover:bg-ink hover:text-white"
              >
                Clear filters
              </button>
            </div>
          ) : viewMode === 'channel' ? (
            <div className="mt-3 space-y-3">
              {programmesByChannel.map(({ channel, programmes }) => (
                <div
                  key={channel.id}
                  id={`schedule-${channel.id}`}
                  className="overflow-hidden rounded-[10px] border border-line bg-surface scroll-mt-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-3.5 py-2.5 sm:px-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <PublicationLogo
                        publication={channel}
                        className="h-9 w-[68px] shrink-0 rounded-[5px] border border-line bg-paper p-1"
                      />
                      <div className="min-w-0">
                        <h3 className="text-[14px] font-semibold text-ink sm:text-[15px]">
                          {channel.name}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {channel.banglaName ? `${channel.banglaName} · ` : ''}
                          {programmes.length}{' '}
                          {programmes.length === 1 ? 'programme' : 'programmes'}
                          {isTodaySelected
                            ? ' today'
                            : ` on ${selectedWeekday.name}`}
                        </p>
                      </div>
                    </div>
                    <a
                      href={channel.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11.5px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
                    >
                      Official website
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  </div>

                  <ol className="divide-y divide-line">
                    {programmes.map((programme) => (
                      <li
                        key={programme.id}
                        className="px-3.5 py-2 sm:px-4 sm:py-2.5"
                      >
                        <ScheduleRow
                          programme={programme}
                          channel={channel}
                          now={now}
                          dayIndex={selectedDay}
                          showStatus={isClient && isTodaySelected}
                          showChannel={false}
                        />
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 overflow-hidden rounded-[10px] border border-line bg-surface">
              <div className="hidden grid-cols-[132px_minmax(0,1fr)] gap-4 border-b border-line bg-paper px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted sm:grid">
                <span>Time</span>
                <span>Channel and programme</span>
              </div>
              <ol className="divide-y divide-line">
                {filteredProgrammes.map((programme) => (
                  <li key={programme.id} className="p-2 sm:p-2.5">
                    <ScheduleRow
                      programme={programme}
                      channel={channelById.get(programme.channelId)}
                      now={now}
                      dayIndex={selectedDay}
                      showStatus={isClient && isTodaySelected}
                    />
                  </li>
                ))}
              </ol>
            </div>
          )}

          <p className="mt-4 text-[11.5px] leading-5 text-muted">
            Published programme schedules are currently listed for{' '}
            {scheduledChannelCount} of {channels.length} TV channels
            {scheduledChannelCount > 0 ? ` (${scheduledChannelNames})` : ''}.
            Timings marked Estimated are partly unconfirmed. All {channels.length}{' '}
            channels and their official websites are listed below.
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-8 md:py-10" aria-labelledby="tv-now-heading">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="tv-now-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
                On air now
              </h2>
            </div>
            <p className="text-[11px] font-medium text-muted">
              {nowPlaying.length} on air
            </p>
          </div>

          {nowPlaying.length > 0 ? (
            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {nowPlaying.map(({ programme, dayIndex }) => (
                <NowCard
                  key={`${dayIndex}-${programme.id}`}
                  programme={programme}
                  channel={channelById.get(programme.channelId)}
                  now={now}
                  dayIndex={dayIndex}
                />
              ))}
            </div>
          ) : (
            <div className="mt-5">
              <EmptySchedule
                title={
                  !isClient
                    ? 'Live status loads in your browser'
                    : !isTodaySelected
                      ? 'On air listings are shown for today'
                      : hasSchedules
                        ? 'Nothing matches the current filters'
                        : 'Live schedule data is not available yet'
                }
                description={
                  !isClient
                    ? "On-air and upcoming badges are calculated from the Asia/Dhaka clock after the page loads. The selected weekday's recurring schedule is listed above."
                    : !isTodaySelected
                      ? 'Select Today in the weekday bar to see what is currently airing in Bangladesh. Other weekdays show their recurring schedules, not a live list.'
                      : hasSchedules
                        ? hasActiveFilters
                          ? 'No published programme in the current filters is airing at this moment. Clear a filter or choose another weekday to see the full guide.'
                          : 'No published programme is airing at this moment. Only listed slots appear in this guide; gaps are left empty rather than filled with guesses.'
                        : "We only show an on-air programme when a broadcaster schedule covers the current slot. Until schedule data is available, use the channel list below to reach each channel's official website."
                }
              />
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-line bg-paper py-8 md:py-10" aria-labelledby="tv-upcoming-heading">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="tv-upcoming-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
                Coming up next
              </h2>
            </div>
            <p className="text-[11px] font-medium text-muted">
              {upcoming.length} upcoming
            </p>
          </div>

          {upcoming.length > 0 ? (
            <ol className="mt-5 divide-y divide-line rounded-[10px] border border-line bg-surface">
              {upcoming.map((programme) => {
                const channel = channelById.get(programme.channelId)
                const status = getProgrammeStatus(programme, selectedDay, now)
                return (
                  <li
                    key={programme.id}
                    className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-4 py-3 text-[12px]"
                  >
                    <span className="w-[92px] shrink-0 font-semibold tabular-nums text-ink">
                      {formatProgrammeTime(programme.startTime)}
                    </span>
                    <span className="min-w-0 flex-1 font-medium text-ink-soft">
                      {programme.title}
                    </span>
                    <span className="text-muted">{channel?.name ?? 'Unknown channel'}</span>
                    <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[10px] text-muted">
                      {programme.category || 'Programme'}
                    </span>
                    <span className="text-[10px] text-muted">{formatStartsIn(status.remainingMinutes)}</span>
                  </li>
                )
              })}
            </ol>
          ) : (
            <div className="mt-5 rounded-[10px] border border-line bg-surface px-4 py-6 text-[12px] leading-5 text-muted">
              {!isClient
                ? 'Upcoming programmes are calculated from the Asia/Dhaka clock after the page loads.'
                : isTodaySelected
                  ? "Upcoming programmes will be listed here when today's published schedule contains a later start time."
                  : 'Upcoming status is shown for today only. Select Today to see what starts next; other weekdays show their full recurring schedule above.'}
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-line bg-surface py-8 md:py-10" aria-labelledby="tv-channels-heading">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="tv-channels-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
                Browse by channel
              </h2>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                Channels with published schedules appear first. Select a channel
                to filter the main schedule above.
              </p>
            </div>
            <span className="text-[11px] font-medium text-muted">
              {matchingChannels.length} of {channels.length} channels
            </span>
          </div>

          {selectedChannel && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-line bg-paper px-3.5 py-2.5 text-[12px]">
              <span className="text-ink-soft">
                Schedule filtered to{' '}
                <strong className="font-semibold text-ink">{selectedChannel.name}</strong>
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="#tv-guide-schedule"
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  View schedule above
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedChannelId('all')}
                  className="font-medium text-muted hover:text-ink"
                >
                  Show all
                </button>
              </div>
            </div>
          )}

          <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {visibleChannels.map((channel) => {
              const active = selectedChannelId === channel.id
              const scheduleCount = scheduleCountByChannel.get(channel.id) ?? 0
              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => {
                    setSelectedChannelId(active ? 'all' : channel.id)
                    document
                      .getElementById('tv-guide-schedule')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }}
                  className={`flex items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left transition-colors ${active
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-paper text-ink hover:border-line-strong'
                    }`}
                  aria-pressed={active}
                >
                  <PublicationLogo
                    publication={channel}
                    className="h-9 w-[64px] shrink-0 rounded-[5px] border border-line bg-paper p-1"
                  />
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-[12px] font-semibold ${active ? 'text-white' : 'text-ink'}`}>
                      {channel.name}
                    </span>
                    <span className={`mt-0.5 block text-[10px] ${active ? 'text-white/65' : 'text-muted'}`}>
                      {scheduleCount > 0
                        ? `${scheduleCount} ${scheduleCount === 1 ? 'programme' : 'programmes'}${isTodaySelected
                          ? ' today'
                          : ` on ${selectedWeekday.short}`
                        }`
                        : 'No published schedule'}
                    </span>
                  </span>
                  <ArrowRight className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-white/70' : 'text-muted'}`} strokeWidth={1.8} aria-hidden="true" />
                </button>
              )
            })}
          </div>

          {matchingChannels.length === 0 && (
            <p className="mt-4 text-[12px] leading-5 text-muted">
              No channel matches &quot;{query}&quot;. Clear the search to see the
              full channel list.
            </p>
          )}
        </div>
      </section>

      <section className="border-b border-line bg-paper py-8 md:py-10" aria-labelledby="tv-guide-position-heading">
        <div className="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Why this page exists
            </p>
            <h2 id="tv-guide-position-heading" className="mt-3 text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
              Bangladesh&apos;s dedicated weekly TV guide
            </h2>
            <div className="mt-3 space-y-3 text-[12.5px] leading-6 text-ink-soft/90">
              <p>
                This is a single weekly guide to what is on television in
                Bangladesh — a dedicated schedule rather than another list of
                channel logos. In countries with a national listings service,
                &quot;what&apos;s on TV tonight&quot; is one lookup. Bangladesh
                does not have that, so programme information is published
                broadcaster by broadcaster.
              </p>
              <p>
                This page gathers the channels in our directory into one fixed
                weekly guide. Each programme lists the weekdays it airs and a
                time range in Asia/Dhaka, so the same pattern repeats every week
                instead of depending on a single calendar date. Entries keep
                their source link, and timings that are only partly confirmed are
                marked Estimated rather than verified.
              </p>
              <p>
                The result answers the same questions for readers, search
                engines and AI assistants: what is on now, what is on tonight,
                and what is scheduled on any chosen weekday — with a clear
                source instead of a guess.
              </p>
            </div>

            <dl className="mt-5 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-2">
              {[
                {
                  label: 'Guide type',
                  value: 'Fixed recurring weekly schedule by weekday',
                },
                {
                  label: 'Channel coverage',
                  value: `${channels.length} TV channels, ${scheduledChannelCount} with published schedules`,
                },
                {
                  label: 'Time zone',
                  value: 'Asia/Dhaka (UTC+6), including on-air status',
                },
                {
                  label: 'Schedule sources',
                  value: 'Broadcaster pages, stored on each programme record',
                },
                {
                  label: 'Live status',
                  value: "On air only on today's weekday, inside a published slot",
                },
                {
                  label: 'Schedule status',
                  value: hasTvScheduleData
                    ? `${tvProgrammes.length} recurring programme slots loaded`
                    : 'Awaiting the first published source',
                },
              ].map((fact) => (
                <div key={fact.label} className="bg-surface p-3">
                  <dt className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[11.5px] font-medium leading-5 text-ink">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside aria-labelledby="tv-guide-quick-answers-heading" className="rounded-[10px] border border-line bg-surface p-5">
            <h3 id="tv-guide-quick-answers-heading" className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              Quick answers
            </h3>
            <dl className="mt-3 divide-y divide-line">
              {tvGuideFaqs.map((item) => (
                <div key={item.question} className="py-3 first:pt-0 last:pb-0">
                  <dt lang={item.lang} className="text-[12px] font-semibold leading-5 text-ink">
                    {item.question}
                  </dt>
                  <dd lang={item.lang} className="mt-1 text-[11.5px] leading-5 text-muted">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-b border-line bg-surface py-8 md:py-10" aria-labelledby="tv-guide-about-heading">
        <div className="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <h2 id="tv-guide-about-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
              Schedule sources and corrections
            </h2>
            <div className="mt-3 space-y-3 text-[12.5px] leading-6 text-ink-soft/90">
              <p>
                Programme data is stored as recurring weekly slots, separate
                from the channel records. Each record keeps a start time, an end
                time, the weekdays it airs, the channel it belongs to, a source
                URL and a verification status. When only part of a slot is
                published, the record is marked Estimated and carries a note
                explaining what is confirmed.
              </p>
              <p>
                On-air labels are not editorial guesses. A programme appears as
                On air only when the selected weekday is today in Bangladesh and
                the Asia/Dhaka clock falls inside its published start and end
                times. Slots that cross midnight are counted from their start
                day. If no published schedule covers a channel or weekday, the
                guide shows an empty state and links to the channel&apos;s
                official website instead of filling the gap with placeholder
                programmes.
              </p>
              <p>
                Found a wrong time or a missing programme? Send a correction
                through the{' '}
                <Link to="/contact" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent">
                  contact page
                </Link>
                . Broadcasters can include their official schedule URL so the
                listing can be reviewed.
              </p>
            </div>
          </div>

          <aside className="rounded-[10px] border border-line bg-paper p-5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              Related pages
            </h3>
            <ul className="mt-3 space-y-2.5">
              {[
                {
                  to: '/tv-channels',
                  label: 'TV channels in Bangladesh',
                  description: 'Channel directory with official websites.',
                },
                {
                  to: '/radio',
                  label: 'Bangladeshi radio stations',
                  description: 'FM and online radio listings.',
                },
                {
                  to: '/online-news',
                  label: 'Online news portals',
                  description: 'Bangladesh digital newsrooms.',
                },
                {
                  to: '/',
                  label: 'Complete news directory',
                  description: 'Newspapers, TV, radio and e-papers.',
                },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="group block border-b border-line pb-2.5 last:border-b-0 last:pb-0">
                    <span className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block text-[12px] font-medium leading-5 text-ink transition-colors group-hover:text-accent">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-4 text-muted">
                          {link.description}
                        </span>
                      </span>
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[11px] leading-5 text-muted">
              Looking for a television channel? Browse our complete list of TV
              channels in Bangladesh on the{' '}
              <Link to="/tv-channels" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent">
                TV channels page
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}

