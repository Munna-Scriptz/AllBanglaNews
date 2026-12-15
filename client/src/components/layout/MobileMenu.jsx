import { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { ArrowUpRight, House, MapPin, X } from 'lucide-react'
import { getLocalPublicationsByDivision } from '../../data/publications'
import {
  browseCategories,
  getNavigationCount,
} from '../../data/navigation'
import { cn } from '../../utils/helpers'
import CategoryIcon from '../ui/CategoryIcon'
import SearchBar from '../ui/SearchBar'

const navCategories = browseCategories.filter(
  (category) => category.id !== 'all',
)
const divisionLinks = getLocalPublicationsByDivision()

export default function MobileMenu({ open, onClose }) {
  const [term, setTerm] = useState('')
  const closeButtonRef = useRef(null)
  const navigate = useNavigate()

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

  const handleSearch = () => {
    const value = term.trim()
    if (!value) return
    navigate(`/?q=${encodeURIComponent(value)}#directory`)
    setTerm('')
    onClose()
  }

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 xl:hidden',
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
          'absolute inset-0 bg-ink/40 transition-opacity duration-200',
          open ? 'opacity-100' : 'opacity-0',
        )}
        tabIndex={-1}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          'absolute inset-y-0 right-0 flex w-full max-w-[320px] flex-col border-l border-line bg-paper shadow-2xl transition-transform duration-200 ease-out',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex items-center gap-2 border-b border-line p-2">
          <div className="min-w-0 flex-1">
            <SearchBar
              id="mobile-search"
              value={term}
              onChange={setTerm}
              onSubmit={handleSearch}
              placeholder="Search publications..."
              label="Search publications"
              showButton
              buttonLabel="Go"
            />
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-12 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition-all duration-200 hover:border-line-strong hover:bg-surface-hover hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 active:scale-[0.97]"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto px-4 pb-4"
          aria-label="Mobile primary"
        >
          <NavLink
            to="/"
            end
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex items-center justify-between gap-3 border-b border-line py-3.5 text-[14px] font-medium transition-colors',
                isActive ? 'text-accent' : 'text-ink hover:text-accent',
              )
            }
          >
            <span className="flex items-center gap-3">
              <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-tint text-ink-soft">
                <House className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              </span>
              Home
            </span>
          </NavLink>

          {navCategories.map((category) => (
            <NavLink
              key={category.id}
              to={category.path}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'flex items-center justify-between gap-3 border-b border-line py-3.5 text-[14px] font-medium transition-colors',
                  isActive ? 'text-accent' : 'text-ink hover:text-accent',
                )
              }
            >
              <span className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-tint text-ink-soft">
                  <CategoryIcon
                    name={category.icon}
                    className="h-4 w-4"
                  />
                </span>
                {category.label}
              </span>
              <span className="flex items-center gap-2 text-[11px] font-medium text-muted">
                {getNavigationCount(category.id)}
                <ArrowUpRight
                  className="h-3 w-3 text-muted"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </span>
            </NavLink>
          ))}

          <div className="pt-4">
            <p className="eyebrow mb-3">
              <span className="eyebrow-dot" aria-hidden="true" />
              Divisions
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {divisionLinks.map((division) => (
                <NavLink
                  key={division.id}
                  to={`/local-newspapers/${division.id}`}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'rounded-[7px] border px-2.5 py-2 transition-colors',
                      isActive
                        ? 'border-accent/40 bg-tint text-accent'
                        : 'border-line bg-surface text-ink hover:border-line-strong',
                    )
                  }
                >
                  <span className="block text-[12px] font-semibold">
                    {division.label}
                  </span>
                  <span
                    lang="bn"
                    className="mt-0.5 block text-[9.5px] text-muted"
                  >
                    {division.banglaLabel}
                  </span>
                  <span className="mt-1.5 flex items-center justify-between text-[9.5px] font-medium text-muted">
                    {division.items.length} titles
                    <MapPin
                      className="h-3 w-3"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                </NavLink>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              Follow on Google
            </p>
            <div
              {...{ 'google-favorites-btn': '' }}
              data-label="source"
              className="mt-2"
            />
          </div>
        </nav>
      </div>
    </div>
  )
}
