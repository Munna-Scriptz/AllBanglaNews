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
import { getPublicationsByCategory } from '../data/publications'
import { formatVerifiedDate } from '../data/siteInfo'
import {
  TV_GUIDE_LAST_REVIEWED,
  TV_GUIDE_LAST_VERIFIED,
  TV_GUIDE_TIME_ZONE,
  formatProgrammeTime,
  formatTvGuideClock,
  formatTvGuideDate,
  formatTvGuideShortDate,
  getProgrammeStatus,
  getTvGuideDate,
  getTvGuideDates,
  getTvGuideTime,
  getTvProgrammesForDate,
  hasTvScheduleData,
  tvGuideFaqs,
  tvProgrammes,
} from '../data/tvGuide'

const DEFAULT_CATEGORY = 'All channels'

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

const formatRemaining = (minutes) => {
  if (minutes <= 0) return 'Ending soon'
  if (minutes < 60) return `${minutes} min left`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins ? `${hours}h ${mins}m left` : `${hours}h left`
}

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

function ProgrammeMeta({ programme, channel }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10.5px] text-muted">
      <span className="font-medium text-ink-soft">
        {channel?.name ?? 'Unknown channel'}
      </span>
      {programme.category && (
        <>
          <span aria-hidden="true">/</span>
          <span>{programme.category}</span>
        </>
      )}
      {programme.sourceUrl && (
        <>
          <span aria-hidden="true">/</span>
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
      {programme.verificationStatus === 'verified' && programme.verifiedAt && (
        <>
          <span aria-hidden="true">/</span>
          <span>Verified {formatVerifiedDate(programme.verifiedAt)}</span>
        </>
      )}
    </div>
  )
}

function ScheduleRow({ programme, channel, now }) {
  const status = getProgrammeStatus(programme, now)
  const isLive = status.state === 'live'

  return (
    <article
      className={`grid gap-3 rounded-[10px] border px-4 py-3.5 sm:grid-cols-[132px_minmax(0,1fr)] sm:items-start sm:gap-4 ${
        isLive ? 'border-ink/15 bg-surface shadow-card' : 'border-line bg-surface/70'
      }`}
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
        <div className="flex items-start gap-3">
          {channel ? (
            <PublicationLogo
              publication={channel}
              className="h-10 w-10 shrink-0 bg-paper p-1"
            />
          ) : (
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] border border-line bg-paper text-muted">
              <Tv className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </span>
          )}

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
              <h3 className="text-[14px] font-semibold leading-5 tracking-[-0.02em] text-ink sm:text-[15px]">
                {programme.title}
              </h3>
              {isLive && (
                <span className="text-[10px] font-medium tabular-nums text-muted">
                  {formatRemaining(status.remainingMinutes)}
                </span>
              )}
            </div>

            <div className="mt-1.5">
              <ProgrammeMeta programme={programme} channel={channel} />
            </div>

            {programme.description && (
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

function NowCard({ programme, channel, now }) {
  const status = getProgrammeStatus(programme, now)

  return (
    <article className="flex h-full flex-col rounded-[10px] border border-line bg-surface p-4 shadow-card">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {channel ? (
            <PublicationLogo
              publication={channel}
              className="h-11 w-11 bg-paper p-1"
            />
          ) : (
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] border border-line bg-paper text-muted">
              <Tv className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
            </span>
          )}
          <div className="min-w-0">
            <p className="truncate text-[12px] font-semibold text-ink">
              {channel?.name ?? 'Unknown channel'}
            </p>
            <p className="mt-0.5 text-[10.5px] text-muted">
              {programme.category || 'Programme'}
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-red-700">
          <span className="h-1.5 w-1.5 rounded-full bg-red-600" aria-hidden="true" />
          On air
        </span>
      </div>

      <h3 className="mt-4 text-[15px] font-semibold leading-5 tracking-[-0.02em] text-ink">
        {programme.title}
      </h3>
      <p className="mt-1.5 text-[11px] tabular-nums text-muted">
        {formatProgrammeTime(programme.startTime)} - {formatProgrammeTime(programme.endTime)}
      </p>

      {programme.description && (
        <p className="mt-3 text-[12px] leading-5 text-ink-soft/90">
          {programme.description}
        </p>
      )}

      <div className="mt-auto pt-4">
        <div className="flex items-center justify-between gap-3 text-[10.5px] text-muted">
          <span>{formatRemaining(status.remainingMinutes)}</span>
          <span className="tabular-nums">{Math.round(status.progress)}%</span>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-tint"
          role="progressbar"
          aria-label={`${programme.title} progress`}
          aria-valuenow={Math.round(status.progress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-accent" style={{ width: `${status.progress}%` }} />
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
  const today = getTvGuideDate(now)
  const [selectedDate, setSelectedDate] = useState(() => getTvGuideDate(new Date()))
  const [selectedChannelId, setSelectedChannelId] = useState('all')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState(DEFAULT_CATEGORY)

  useEffect(() => {
    setIsClient(true)
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  const dateOptions = useMemo(() => getTvGuideDates(today), [today])
  const selectedDateValue =
    dateOptions.find((option) => option.isoDate === selectedDate)?.isoDate ??
    today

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

  const programmesForDate = useMemo(
    () => getTvProgrammesForDate(selectedDateValue),
    [selectedDateValue],
  )

  const isTodaySelected = selectedDateValue === today

  const scheduleCountByChannel = useMemo(() => {
    const counts = new Map()
    programmesForDate.forEach((programme) => {
      counts.set(
        programme.channelId,
        (counts.get(programme.channelId) ?? 0) + 1,
      )
    })
    return counts
  }, [programmesForDate])

  const filteredProgrammes = useMemo(() => {
    const q = normalize(query)
    return programmesForDate.filter((programme) => {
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
  }, [programmesForDate, selectedChannelId, category, query, channelById])

  const nowPlaying = useMemo(() => {
    // "On air now" is only meaningful for the current Bangladesh day.
    if (!isTodaySelected) return []

    return programmesForDate.filter((programme) => {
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
      return getProgrammeStatus(programme, now).state === 'live'
    })
  }, [
    isTodaySelected,
    programmesForDate,
    selectedChannelId,
    category,
    query,
    channelById,
    now,
  ])

  const upcoming = useMemo(
    () =>
      filteredProgrammes
        .filter((programme) => getProgrammeStatus(programme, now).state === 'upcoming')
        .slice(0, 8),
    [filteredProgrammes, now],
  )

  // Show every verified slot for the selected date. Unlisted gaps stay empty.
  const listedProgrammes = filteredProgrammes

  const selectedChannel =
    selectedChannelId === 'all' ? null : channelById.get(selectedChannelId) ?? null

  const selectedChannelSchedule = useMemo(() => {
    if (!selectedChannel) return []
    return programmesForDate.filter((programme) => programme.channelId === selectedChannel.id)
  }, [programmesForDate, selectedChannel])

  const matchingChannels = useMemo(() => {
    const q = normalize(query)
    if (!q) return channels
    return channels.filter((channel) =>
      [channel.name, channel.banglaName, channel.description]
        .map(normalize)
        .join(' ')
        .includes(q),
    )
  }, [channels, query])

  const visibleChannels = matchingChannels.slice(0, 18)
  const hasSchedules = hasTvScheduleData && programmesForDate.length > 0
  const hasActiveFilters =
    Boolean(query.trim()) ||
    selectedChannelId !== 'all' ||
    category !== DEFAULT_CATEGORY
  const noResults = hasSchedules && filteredProgrammes.length === 0

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="shell py-6 md:py-10">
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

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Bangladesh&apos;s dedicated TV guide
              </p>
              <h1 className="mt-3 max-w-4xl text-[32px] font-semibold leading-[1.08] tracking-[-0.05em] text-ink sm:text-[42px] md:text-[48px]">
                TV Guide Tonight – What&apos;s On TV in Bangladesh
              </h1>
              <p className="mt-4 max-w-3xl text-[13.5px] leading-[1.8] text-ink-soft/90 md:text-[14.5px] md:leading-7">
                Explore today&apos;s television schedules across Bangladesh. Discover
                what&apos;s airing now, tonight&apos;s programmes, and upcoming shows
                across popular Bangladeshi TV channels.
              </p>
            </div>

            <div className="rounded-[10px] border border-line bg-paper p-4 sm:p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                Bangladesh time
              </p>
              <p className="mt-2 text-[28px] font-semibold tabular-nums tracking-[-0.04em] text-ink">
                {isClient ? formatTvGuideClock(now) : '—:—:—'}
              </p>
              <p className="mt-1 text-[12px] leading-5 text-ink-soft">
                {isClient ? formatTvGuideDate(today) : 'Today in Bangladesh'}{' '}
                ({TV_GUIDE_TIME_ZONE})
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[10.5px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-medium text-ink-soft">
                  <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                  {isTodaySelected ? "Today's TV schedule" : formatTvGuideShortDate(selectedDateValue)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-medium text-muted">
                  <Clock3 className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                  {isClient ? `${getTvGuideTime(now)} now` : 'Bangladesh time'}
                </span>
              </div>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-[11px] leading-5 text-muted">
            {TV_GUIDE_LAST_VERIFIED ? (
              <>Schedule data last verified: {formatVerifiedDate(TV_GUIDE_LAST_VERIFIED)}. </>
            ) : (
              <>No verified programme schedule data is connected yet. </>
            )}
            Channel names and logos come from the TV channels directory;
            programme times only appear when an official schedule source is
            available. Page reviewed{' '}
            <time dateTime={TV_GUIDE_LAST_REVIEWED}>
              {formatVerifiedDate(TV_GUIDE_LAST_REVIEWED)}
            </time>
            .
          </p>
        </div>
      </header>

      <section className="border-b border-line bg-paper py-5 md:py-6" aria-labelledby="tv-guide-controls-heading">
        <div className="shell">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="tv-guide-controls-heading" className="text-[20px] font-semibold tracking-[-0.03em] text-ink sm:text-[24px]">
                Find a programme
              </h2>
              <p className="mt-1 text-[12px] leading-5 text-muted">
                Choose a date, then filter by{' '}
                {categories.length > 1
                  ? 'channel, category or programme name.'
                  : 'channel or programme name.'}
              </p>
            </div>
            <p className="text-[11px] font-medium text-muted" aria-live="polite">
              {hasSchedules
                ? `Showing ${filteredProgrammes.length} programme${filteredProgrammes.length === 1 ? '' : 's'}`
                : `${channels.length} TV channels available`}
            </p>
          </div>

          <div
            className="mt-4 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
            role="group"
            aria-label="Select date"
          >
            {isClient
              ? dateOptions.map((option) => {
                  const active = option.isoDate === selectedDateValue
                  return (
                    <button
                      key={option.isoDate}
                      type="button"
                      onClick={() => setSelectedDate(option.isoDate)}
                      className={`min-w-[96px] rounded-[10px] border px-3 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-ink bg-ink text-white'
                          : 'border-line bg-surface text-ink-soft hover:border-line-strong hover:text-ink'
                      }`}
                      aria-pressed={active}
                      aria-label={
                        option.isRelative
                          ? `${option.label}, ${formatTvGuideDate(option.isoDate)}`
                          : formatTvGuideDate(option.isoDate)
                      }
                    >
                      <span className={`block text-[9px] font-semibold uppercase tracking-[0.14em] ${active ? 'text-white/70' : 'text-muted'}`}>
                        {option.label}
                      </span>
                      <span className="mt-1 block text-[12px] font-semibold tracking-[-0.01em]">
                        {option.secondary}
                      </span>
                    </button>
                  )
                })
              : [0, 1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    aria-hidden="true"
                    className="min-w-[96px] rounded-[10px] border border-line bg-surface px-3 py-2.5"
                  >
                    <span className="block h-[10px] w-10 rounded-sm bg-tint" />
                    <span className="mt-2 block h-[13px] w-14 rounded-sm bg-tint" />
                  </div>
                ))}
          </div>

          <div
            className={
              categories.length > 1
                ? 'mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_240px] xl:grid-cols-[minmax(0,1fr)_240px_220px]'
                : 'mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_240px]'
            }
          >
            <label className="block">
              <span className="sr-only">Search TV programmes or channels</span>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" strokeWidth={1.8} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search programme or channel"
                  className="h-11 w-full rounded-[10px] border border-line-strong bg-surface pl-10 pr-10 text-[13px] text-ink placeholder:text-muted/80 focus:border-ink focus:outline-none"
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
                className="h-11 w-full rounded-[10px] border border-line-strong bg-surface px-3.5 text-[13px] text-ink focus:border-ink focus:outline-none"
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
                  className="h-11 w-full rounded-[10px] border border-line-strong bg-surface px-3.5 text-[13px] text-ink focus:border-ink focus:outline-none"
                >
                  {categories.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>
            )}
          </div>

          {categories.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Category filters">
              {categories.map((item) => {
                const active = item === category
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={`rounded-full border px-3.5 py-2 text-[11px] font-medium transition-colors ${
                      active
                        ? 'border-ink bg-ink text-white'
                        : 'border-line-strong bg-surface text-ink-soft hover:border-ink hover:text-ink'
                    }`}
                    aria-pressed={active}
                  >
                    {item}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-line bg-surface py-8 md:py-10" aria-labelledby="tv-now-heading">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="tv-now-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
                On air now
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted">
                Programmes currently airing in Bangladesh, calculated from the
                selected date and the Asia/Dhaka clock. No programme is marked
                live unless the schedule confirms its start and end time.
              </p>
            </div>
            <p className="text-[11px] font-medium text-muted">
              {nowPlaying.length} on air
            </p>
          </div>

          {nowPlaying.length > 0 ? (
            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {nowPlaying.map((programme) => (
                <NowCard
                  key={programme.id}
                  programme={programme}
                  channel={channelById.get(programme.channelId)}
                  now={now}
                />
              ))}
            </div>
          ) : (
            <div className="mt-5">
              <EmptySchedule
                title={
                  !isTodaySelected
                    ? 'On air listings are shown for today'
                    : hasSchedules
                      ? 'Nothing matches the current filters'
                      : 'Live schedule data is not available yet'
                }
                description={
                  !isTodaySelected
                    ? "Select Today in the date bar to see what is currently airing in Bangladesh. Other dates show their own verified programme slots, not a live list."
                    : hasSchedules
                      ? hasActiveFilters
                        ? 'No verified programme in the current filters is airing at this moment. Clear a filter or choose another date to see the full guide.'
                        : 'No verified programme is airing at this moment. Only the published slots appear in this guide; gaps are left empty rather than filled with guesses.'
                      : "We only show an on-air programme when a verified broadcaster schedule confirms it. Until schedule data is connected, use the channel list below to reach each channel's official website."
                }
              />
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-line bg-paper py-8 md:py-10" aria-labelledby="tv-tonight-heading">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="tv-tonight-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
                {isTodaySelected ? "Tonight's TV Guide" : 'TV Guide for this date'}
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted">
                {isTodaySelected
                  ? 'Verified programme slots for today, listed in start-time order. Unlisted gaps are not filled in.'
                  : `Verified programme slots for ${formatTvGuideDate(selectedDateValue)}, listed in start-time order.`}
              </p>
            </div>
            <p className="text-[11px] font-medium text-muted">
              {filteredProgrammes.length} {filteredProgrammes.length === 1 ? 'programme' : 'programmes'}
            </p>
          </div>

          {!hasSchedules ? (
            <div className="mt-5 rounded-[10px] border border-line bg-surface p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    No verified programmes for this date
                  </p>
                  <p className="mt-1 max-w-2xl text-[12px] leading-5 text-muted">
                    Programme rows appear only from official broadcaster
                    schedules. None is connected yet, so this page does not
                    publish placeholder times or invented programme names. Date
                    navigation, search and the Asia/Dhaka clock above are live,
                    and every channel below links to its own official website.
                  </p>
                </div>
                <span className="inline-flex shrink-0 self-start rounded-full border border-line-strong bg-paper px-3 py-1 text-[10px] font-medium text-muted">
                  Awaiting schedule source
                </span>
              </div>
            </div>
          ) : noResults ? (
            <div className="mt-5">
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
          ) : (
            <div className="mt-5 overflow-hidden rounded-[10px] border border-line bg-surface">
              <div className="hidden grid-cols-[132px_minmax(0,1fr)] gap-4 border-b border-line bg-paper px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted sm:grid">
                <span>Time</span>
                <span>Channel and programme</span>
              </div>
              <ol className="divide-y divide-line">
                {listedProgrammes.map((programme) => (
                  <li key={programme.id} className="p-2 sm:p-2.5">
                    <ScheduleRow
                      programme={programme}
                      channel={channelById.get(programme.channelId)}
                      now={now}
                    />
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-line bg-surface py-8 md:py-10" aria-labelledby="tv-upcoming-heading">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="tv-upcoming-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
                Coming up next
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted">
                Upcoming programmes in chronological order, based on the same
                selected schedule data and Bangladesh time.
              </p>
            </div>
            <p className="text-[11px] font-medium text-muted">
              {upcoming.length} upcoming
            </p>
          </div>

          {upcoming.length > 0 ? (
            <ol className="mt-5 divide-y divide-line rounded-[10px] border border-line bg-paper">
              {upcoming.map((programme) => {
                const channel = channelById.get(programme.channelId)
                const status = getProgrammeStatus(programme, now)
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
                    <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-[10px] text-muted">
                      {programme.category || 'Programme'}
                    </span>
                    <span className="text-[10px] text-muted">{formatStartsIn(status.remainingMinutes)}</span>
                  </li>
                )
              })}
            </ol>
          ) : (
            <div className="mt-5 rounded-[10px] border border-line bg-paper px-4 py-6 text-[12px] leading-5 text-muted">
              Upcoming programmes will be listed here when a verified schedule
              contains future start times for the selected date.
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-line bg-paper py-8 md:py-10" aria-labelledby="tv-channels-heading">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="tv-channels-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
                Browse by channel
              </h2>
              <p className="mt-1.5 max-w-2xl text-[12px] leading-5 text-muted">
                Select a channel to see its schedule for the chosen date. The
                list reuses the verified channel records from the TV channels
                directory.
              </p>
            </div>
            <span className="text-[11px] font-medium text-muted">
              {matchingChannels.length} of {channels.length} channels
            </span>
          </div>

          {selectedChannel && (
            <div className="mt-5 rounded-[10px] border border-line bg-surface p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <PublicationLogo
                    publication={selectedChannel}
                    className="h-10 w-[76px] shrink-0 rounded-[5px] border border-line bg-paper p-1"
                  />
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold text-ink">{selectedChannel.name}</p>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {selectedChannel.description}
                    </p>
                  </div>
                </div>
                <a
                  href={selectedChannel.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11.5px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
                >
                  Official website
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 border-t border-line pt-4">
                {selectedChannelSchedule.length > 0 ? (
                  <ol className="space-y-2">
                    {selectedChannelSchedule.map((programme) => (
                      <li key={programme.id}>
                        <ScheduleRow programme={programme} channel={selectedChannel} now={now} />
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-[12px] leading-5 text-muted">
                    No verified schedule is available for {selectedChannel.name} on{' '}
                    {formatTvGuideDate(selectedDateValue)}. The channel&apos;s
                    official website may publish its latest programme list.
                  </p>
                )}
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
                  onClick={() => setSelectedChannelId(active ? 'all' : channel.id)}
                  className={`flex items-center gap-3 rounded-[10px] border px-3 py-2.5 text-left transition-colors ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-surface text-ink hover:border-line-strong'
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
                        ? `${scheduleCount} ${isTodaySelected ? 'programmes today' : 'programmes'}`
                        : 'Schedule not verified'}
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

      <section className="border-b border-line bg-surface py-8 md:py-10" aria-labelledby="tv-guide-position-heading">
        <div className="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Why this page exists
            </p>
            <h2 id="tv-guide-position-heading" className="mt-3 text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
              Bangladesh&apos;s dedicated TV guide
            </h2>
            <div className="mt-3 space-y-3 text-[12.5px] leading-6 text-ink-soft/90">
              <p>
                This is a single, date-based index of what is on television in
                Bangladesh — a dedicated TV guide rather than another list of
                channel logos. In countries with a national listings service,
                &quot;what&apos;s on TV tonight&quot; is one lookup. Bangladesh
                does not have that, so programme information is published
                broadcaster by broadcaster.
              </p>
              <p>
                This page is built as the dedicated, date-based alternative. It
                gathers the channels in our directory into one TV guide for
                Bangladesh, then adds programmes only when an official schedule
                source has been verified. Each entry keeps its own source link
                and verification time, and every time is handled in Asia/Dhaka.
              </p>
              <p>
                The result is a guide that answers the same questions for
                readers, search engines and AI assistants: what is on now, what
                is on tonight, and what is coming up on Bangladeshi television —
                with a clear source instead of a guess.
              </p>
            </div>

            <dl className="mt-5 grid gap-px overflow-hidden rounded-[10px] border border-line bg-line sm:grid-cols-2">
              {[
                {
                  label: 'Guide type',
                  value: 'Date-based TV schedule for Bangladeshi channels',
                },
                {
                  label: 'Channel coverage',
                  value: `${channels.length} TV channels from the directory`,
                },
                {
                  label: 'Time zone',
                  value: 'Asia/Dhaka (UTC+6), including on-air status',
                },
                {
                  label: 'Schedule sources',
                  value: 'Official broadcaster pages only, each with a source link',
                },
                {
                  label: 'Live status',
                  value: 'Marked On air only inside verified start and end times',
                },
                {
                  label: 'Schedule status',
                  value: hasTvScheduleData
                    ? 'Verified schedules loaded'
                    : 'Awaiting the first verified source',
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

          <aside aria-labelledby="tv-guide-quick-answers-heading" className="rounded-[10px] border border-line bg-paper p-5">
            <h3 id="tv-guide-quick-answers-heading" className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              Quick answers
            </h3>
            <dl className="mt-3 divide-y divide-line">
              {tvGuideFaqs.map((item) => (
                <div key={item.question} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-[12px] font-semibold leading-5 text-ink">
                    {item.question}
                  </dt>
                  <dd className="mt-1 text-[11.5px] leading-5 text-muted">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-8 md:py-10" aria-labelledby="tv-guide-about-heading">
        <div className="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <h2 id="tv-guide-about-heading" className="text-[22px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[26px]">
              Schedule sources and corrections
            </h2>
            <div className="mt-3 space-y-3 text-[12.5px] leading-6 text-ink-soft/90">
              <p>
                Programme data is stored separately from the channel records,
                with an ISO-8601 start and end time, a Bangladesh date, the
                channel it belongs to and the source URL it came from. When an
                official schedule is connected, the record also stores the time
                it was last verified.
              </p>
              <p>
                On-air labels are not editorial guesses. A programme appears as
                On air only when the Asia/Dhaka clock falls inside verified
                start and end times. If no verified schedule covers a channel or
                date, the guide shows an empty state and links to the
                channel&apos;s official website instead of filling the gap with
                placeholder programmes.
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

