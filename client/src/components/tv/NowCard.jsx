import { Tv } from 'lucide-react'
import PublicationLogo from '../newspaper/PublicationLogo'
import {
  formatProgrammeRemaining,
  formatProgrammeTime,
  getProgrammeStatus,
} from '../../data/tvGuide'

/**
 * Card for a programme that is airing right now. Shared by the TV guide's
 * "On air now" grid and the /tv-channels preview so both show the same
 * channel logo, category, progress and remaining time.
 */
export default function NowCard({
  programme,
  channel,
  now,
  dayIndex,
  className = '',
}) {
  const status = getProgrammeStatus(programme, dayIndex, now)

  return (
    <article
      className={`flex h-full flex-col rounded-[10px] border border-line bg-surface p-4 shadow-card ${className}`}
    >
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
              {programme.verificationStatus === 'estimated' && (
                <>
                  {' '}
                  <span
                    className="text-amber-700"
                    title={programme.notes || undefined}
                  >
                    · estimated time
                  </span>
                </>
              )}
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
          <span>{formatProgrammeRemaining(status.remainingMinutes)}</span>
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
