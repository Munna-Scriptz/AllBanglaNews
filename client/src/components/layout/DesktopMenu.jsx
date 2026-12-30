import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router'
import { ArrowUpRight, X } from 'lucide-react'
import { getLocalPublicationsByDivision } from '../../data/publications'
import {
  getDivisionBackgroundStyle,
  getDivisionImageCredit,
} from '../../data/divisionImages'
import {
  browseCategories,
  getNavigationCount,
} from '../../data/navigation'
import { topicDirectoryList } from '../../data/topicDirectories'
import { cn } from '../../utils/helpers'
import CategoryIcon from '../ui/CategoryIcon'

const divisionLinks = getLocalPublicationsByDivision()
const menuCategories = browseCategories.filter(
  (category) => category.id !== 'all',
)

const topNewspaperLinks = [
  {
    label: 'Top 10 newspapers in Bangladesh',
    to: '/top-newspapers-in-bangladesh',
    description: 'The wider Bangla and English editorial guide.',
  },
  {
    label: 'Top 10 English newspapers in Bangladesh',
    to: '/top-english-newspapers-in-bangladesh',
    description: 'Names, official links and verified paper details.',
  },
]

export default function DesktopMenu({ open, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 80)
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(timer)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 hidden xl:block',
        open ? 'pointer-events-auto' : 'pointer-events-none',
      )}
      aria-hidden={!open}
      inert={!open ? true : undefined}
    >
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-black/50 transition-opacity duration-200',
          open ? 'opacity-100' : 'opacity-0',
        )}
        tabIndex={-1}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="More navigation"
        className={cn(
          'absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col border-l border-line bg-paper shadow-2xl transition-transform duration-200 ease-out',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <h2 className="mt-1 text-[18px] font-semibold tracking-[-0.035em] text-ink">
            Browse directories
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition-all duration-200 hover:border-line-strong hover:bg-surface-hover hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-5" aria-label="More primary">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-4 w-[3px] rounded-full bg-accent" />
              <h3 className="text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
                Categories
              </h3>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {menuCategories.map((category) => (
                <li key={category.id} className="min-w-0">
                  <NavLink
                    to={category.path}
                    onClick={onClose}
                    title={category.label}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between gap-2 rounded-[8px] border px-2.5 py-2 text-[12px] font-medium transition-colors',
                        isActive
                          ? 'border-accent/40 bg-tint text-accent'
                          : 'border-line bg-surface text-ink hover:border-line-strong hover:text-accent',
                      )
                    }
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <CategoryIcon
                        name={category.icon}
                        className="h-3.5 w-3.5 shrink-0 text-muted"
                      />
                      <span className="truncate">{category.shortLabel}</span>
                    </span>
                    <span className="shrink-0 text-[10px] tabular-nums text-muted">
                      {getNavigationCount(category.id)}
                    </span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <div className="flex items-center gap-2.5 ">
              <span className="h-4 w-[3px] rounded-full bg-accent" />
              <h3 className="text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
                Top newspapers
              </h3>
            </div>
            <div className="mt-3 space-y-2">
              {topNewspaperLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'group flex items-start justify-between gap-3 rounded-[8px] border p-3 transition-colors',
                      isActive
                        ? 'border-accent/40 bg-tint'
                        : 'border-line bg-surface hover:border-line-strong',
                    )
                  }
                >
                  <span>
                    <span className="block text-[13px] font-medium text-ink transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-[11.5px] leading-5 text-muted">
                      {link.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </NavLink>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <div className="flex items-center gap-2.5 ">
              <span className="h-4 w-[3px] rounded-full bg-accent" />
              <h3 className="text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
                Topic directories
              </h3>
            </div>
            <ul className="mt-3 space-y-1">
              {topicDirectoryList.map((directory) => (
                <li key={directory.path}>
                  <NavLink
                    to={directory.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between gap-3 border-b border-line py-2.5 text-[13px] font-medium transition-colors',
                        isActive
                          ? 'text-accent'
                          : 'text-ink hover:text-accent',
                      )
                    }
                  >
                    {directory.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <div className="flex items-center gap-2.5">
              <span className="h-4 w-[3px] rounded-full bg-accent" />
              <h3 className="text-[10px] font-bold uppercase tracking-[0.17em] text-muted">
                Divisions
              </h3>
              <NavLink
                to="/local-newspapers"
                onClick={onClose}
                className="ml-auto text-[11px] font-medium text-muted transition-colors hover:text-accent"
              >
                All local newspapers
              </NavLink>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-1.5">
              {divisionLinks.map((division) => {
                const imageStyle = getDivisionBackgroundStyle(division.id)

                return (
                  <NavLink
                    key={division.id}
                    to={`/local-newspapers/${division.id}`}
                    onClick={onClose}
                    title={getDivisionImageCredit(division.id)}
                    style={imageStyle}
                    className={({ isActive }) =>
                      cn(
                        'relative min-h-[80px] overflow-hidden rounded-[7px] border px-2.5 py-2.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1',
                        imageStyle
                          ? 'text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]'
                          : 'bg-surface text-ink',
                        isActive
                          ? 'border-accent/60'
                          : imageStyle
                            ? 'border-white/10 hover:border-accent/50'
                            : 'border-line hover:border-line-strong',
                      )
                    }
                  >
                    <span className="relative z-[1] block text-[12px] font-semibold">
                      {division.label}
                    </span>
                    <span
                      lang="bn"
                      className="relative z-[1] mt-0.5 block text-[9.5px] text-white/70"
                    >
                      {division.banglaLabel}
                    </span>
                    <span className="relative z-[1] mt-2 block text-[9.5px] font-medium text-white/75">
                      {division.items.length} titles
                    </span>
                  </NavLink>
                )
              })}
            </div>
          </div>
        </nav>
      </div>
    </div>
  )
}
