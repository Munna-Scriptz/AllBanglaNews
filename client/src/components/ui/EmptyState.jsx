import { SearchX } from 'lucide-react'
import { cn } from '../../utils/helpers'

export default function EmptyState({
  title = 'No publications found',
  description = 'Try a different name, language or category.',
  actionLabel,
  onAction,
  size = 'default',
  className,
}) {
  const compact = size === 'compact'

  return (
    <div
      role="status"
      className={cn(
        'flex flex-col items-center justify-center rounded-[10px] border border-dashed border-line-strong bg-surface/70 text-center',
        compact ? 'px-4 py-7' : 'px-6 py-16',
        className,
      )}
    >
      <span
        className={cn(
          'grid place-items-center rounded-full border border-line bg-paper text-muted',
          compact ? 'h-9 w-9' : 'h-11 w-11',
        )}
      >
        <SearchX
          className={compact ? 'h-4 w-4' : 'h-5 w-5'}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </span>
      <h3
        className={cn(
          'font-semibold tracking-[-0.02em] text-ink',
          compact ? 'mt-3 text-[13px]' : 'mt-5 text-[16px]',
        )}
      >
        {title}
      </h3>
      <p
        className={cn(
          'max-w-sm leading-6 text-muted',
          compact ? 'mt-1 text-[11.5px]' : 'mt-1.5 text-[13px]',
        )}
      >
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className={cn(
            'rounded-[7px] border border-line-strong bg-surface font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white',
            compact ? 'mt-3 px-3 py-1.5 text-[11.5px]' : 'mt-5 px-4 py-2 text-[12.5px]',
          )}
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
