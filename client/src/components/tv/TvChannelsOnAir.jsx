import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { getPublicationsByCategory } from '../../data/publications'
import {
  getProgrammeStatus,
  getTvGuideDayIndex,
  getTvProgrammesForDay,
  isOvernightProgramme,
} from '../../data/tvGuide'
import NowCard from './NowCard'

const ON_AIR_LIMIT = 5

/**
 * Bridge from the TV channel directory to the live guide. The cards are
 * intentionally client-only: "on air" depends on the reader's current time, so
 * prerendering a snapshot would show stale programmes. The section heading and
 * guide link are in the prerendered markup, and the same status helpers and
 * NowCard component as /tv-guide decide what is live in the browser.
 */
export default function TvChannelsOnAir() {
  const [now, setNow] = useState(null)

  useEffect(() => {
    setNow(new Date())
    const timer = window.setInterval(() => setNow(new Date()), 30000)
    return () => window.clearInterval(timer)
  }, [])

  const channelById = useMemo(
    () =>
      new Map(
        getPublicationsByCategory('tv').map((channel) => [
          channel.id,
          channel,
        ]),
      ),
    [],
  )

  const onAir = useMemo(() => {
    if (!now) return []

    const today = getTvGuideDayIndex(now)
    const yesterday = (today + 6) % 7
    const candidates = getTvProgrammesForDay(today)
      .map((programme) => ({ programme, dayIndex: today }))
      .concat(
        getTvProgrammesForDay(yesterday)
          .filter(isOvernightProgramme)
          .map((programme) => ({ programme, dayIndex: yesterday })),
      )

    return candidates
      .filter(
        ({ programme, dayIndex }) =>
          getProgrammeStatus(programme, dayIndex, now).state === 'live',
      )
      .slice(0, ON_AIR_LIMIT)
  }, [now])

  return (
    <section
      className="mt-5 rounded-[10px] border border-line bg-paper p-4 sm:p-5"
      aria-labelledby="tv-channels-on-air-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="tv-channels-on-air-heading"
              className="text-[18px] font-semibold tracking-[-0.03em] text-ink sm:text-[20px]"
            >
              On air now
            </h2>
            {onAir.length > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-red-700">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-red-600"
                  aria-hidden="true"
                />
                {onAir.length} live
              </span>
            )}
          </div>
          <p className="mt-1 text-[11.5px] leading-5 text-muted">
            Up to five programmes airing right now, taken from the live TV guide.
          </p>
        </div>

        <Link
          to="/tv-guide"
          className="inline-flex shrink-0 items-center gap-2 rounded-[7px] bg-ink px-4 py-2.5 text-[12.5px] font-medium text-white transition-colors hover:bg-accent"
        >
          Open TV guide &amp; schedule
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>

      {onAir.length > 0 ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {onAir.map(({ programme, dayIndex }) => (
            <li key={`${dayIndex}-${programme.id}`}>
              <Link
                to="/tv-guide"
                className="group block h-full rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <NowCard
                  programme={programme}
                  channel={channelById.get(programme.channelId)}
                  now={now}
                  dayIndex={dayIndex}
                  className="transition-[transform,border-color,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:border-line-strong group-hover:shadow-lift"
                />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-[12px] leading-5 text-ink-soft">
          {now
            ? 'No listed programme is airing at this moment. The TV guide shows the full weekly schedule.'
            : 'Open the TV guide for today’s full schedule.'}
        </p>
      )}
    </section>
  )
}
