import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import {
  browseCategories,
  getNavigationCount,
} from '../../data/navigation'
import { cn } from '../../utils/helpers'
import CategoryIcon from './CategoryIcon'

export default function CategoryNavigation({
  variant = 'cards',
  activeId = 'all',
  onSelect,
  includeAll = true,
  showCounts = true,
  className,
}) {
  const items = includeAll
    ? browseCategories
    : browseCategories.filter((category) => category.id !== 'all')

  const scrollRef = useRef(null)
  // Initial value matches SSR markup; useEffect turns the fade off when the
  // row fits without scrolling or has been scrolled all the way to the end.
  const [hasMoreRight, setHasMoreRight] = useState(true)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return undefined

    const updateFade = () => {
      const maxScrollLeft = el.scrollWidth - el.clientWidth
      setHasMoreRight(maxScrollLeft > 4 && el.scrollLeft < maxScrollLeft - 4)
    }

    updateFade()
    el.addEventListener('scroll', updateFade, { passive: true })

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateFade)
        : null
    resizeObserver?.observe(el)

    return () => {
      el.removeEventListener('scroll', updateFade)
      resizeObserver?.disconnect()
    }
  }, [items.length])

  if (variant === 'cards') {
    return (
      <div
        ref={scrollRef}
        className={cn(
          'hide-scrollbar -mx-1 flex snap-x gap-2.5 overflow-x-auto px-1 pb-1 sm:gap-3',
          hasMoreRight && 'scroll-fade-right',
          className,
        )}
        aria-label="Browse categories"
      >
        {items.map((category) => {
          const isActive = activeId === category.id
          const count = getNavigationCount(category.id)

          return (

            <Link
              key={category.id}
              to={category.path}
              onClick={
                category.linkOnly ? undefined : () => onSelect?.(category.id)
              }
              className={cn(
                'group relative flex min-h-[60px] w-fit shrink-0 snap-start flex-row items-center gap-2.5 rounded-[10px] border p-2.5 transition-all duration-200 sm:min-h-[80px] sm:flex-col sm:items-stretch sm:justify-between sm:gap-2 sm:p-3',
                isActive
                  ? 'border-ink bg-ink text-white shadow-card'
                  : 'border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-line-strong hover:shadow-card',
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Mobile layout: icon + label + count attached */}
              <span className="flex min-w-0 flex-row items-center gap-2 sm:hidden">
                <span
                  className={cn(
                    'grid h-7 w-7 shrink-0 place-items-center rounded-[6px]',
                    isActive ? 'bg-white/10 text-white' : 'bg-tint text-ink-soft group-hover:text-accent',
                  )}
                >
                  <CategoryIcon name={category.icon} className="h-4 w-4" />
                </span>

                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold leading-[1.25] tracking-[-0.01em] flex gap-2">
                    {category.label}
                    <ArrowUpRight
                      className={cn(
                        'h-3.5 w-3.5 shrink-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                        isActive ? 'text-white/60' : 'text-muted',
                      )}
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>

                  {showCounts && (
                    <span className={cn(
                      'mt-1 block text-[9px] font-medium leading-4',
                      isActive ? 'text-white/60' : 'text-muted',
                    )}>
                      {count} {category.countLabel}
                    </span>
                  )}
                </span>
              </span>

              {/* Desktop layout */}
              <div className="hidden min-w-0 items-center gap-2 sm:flex">
                <span
                  className={cn(
                    'grid h-7 w-7 shrink-0 place-items-center rounded-[6px]',
                    isActive ? 'bg-white/10 text-white' : 'bg-tint text-ink-soft group-hover:text-accent',
                  )}
                >
                  <CategoryIcon name={category.icon} className="h-4 w-4" />
                </span>

                <span className="min-w-0 flex-1 whitespace-normal break-words text-[12px] font-semibold leading-[1.35]">
                  {category.label}
                </span>

                <ArrowUpRight
                  className={cn(
                    'h-3.5 w-3.5 shrink-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5',
                    isActive ? 'text-white/60' : 'text-muted',
                  )}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              {/* Desktop count: completely separate row */}
              {showCounts && (
                <span className={cn(
                  'hidden text-[10px] font-medium leading-4 sm:block',
                  isActive ? 'text-white/60' : 'text-muted',
                )}>
                  {count} {category.countLabel}
                </span>
              )}
            </Link>

          )
        })}
      </div>
    )
  }

  return (

    <div
      ref={scrollRef}
      className={cn(
        'hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2',
        hasMoreRight && 'scroll-fade-right',
        className,
      )}
      aria-label={onSelect ? 'Filter by category' : 'Browse categories'}
    >
      {items.map((category) => {
        const isActive = activeId === category.id
        const count = getNavigationCount(category.id)

        const content = (
          <>
            <span>{category.shortLabel}</span>
            {showCounts && (
              <span
                className={cn(
                  'inline-flex min-w-[23px] items-center justify-center rounded-md px-1.5 py-1 text-[10px] font-bold leading-none tabular-nums transition-colors',
                  isActive
                    ? 'bg-white text-[#171918]'
                    : 'bg-[#EAE8E2] text-[#44413B]',
                )}
              >
                {count}
              </span>
            )}
          </>
        )

        const classes = cn(
          'inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-[12px] font-semibold transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2',
          isActive
            ? 'border-[#171918] bg-[#171918] text-white shadow-sm'
            : 'border-[#DEDAD1] bg-white text-[#48453F] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-[#AAA59A] hover:bg-[#F4F2ED] hover:text-[#171918]',
        )

        if (onSelect && !category.linkOnly) {
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => onSelect(category.id)}
              className={classes}
              aria-pressed={isActive}
            >
              {content}
            </button>
          )
        }

        return (
          <Link
            key={category.id}
            to={category.path}
            className={classes}
            aria-current={isActive ? 'page' : undefined}
          >
            {content}
          </Link>
        )
      })}
    </div>

  )
}
