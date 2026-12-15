import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  Search,
  X,
} from 'lucide-react'
import {
  featuredPublications,
  getLocalPublicationsByDivision,
  searchPublications,
} from '../../data/publications'
import {
  getDivisionBackgroundStyle,
  getDivisionImageCredit,
} from '../../data/divisionImages'
import { cn } from '../../utils/helpers'
import PublicationLogo from '../newspaper/PublicationLogo'
import Brand from '../ui/Brand'
import EmptyState from '../ui/EmptyState'
import DesktopMenu from './DesktopMenu'
import MobileMenu from './MobileMenu'

const divisionLinks = getLocalPublicationsByDivision()

// Hand-ordered primary navigation. Edit this list directly to change the
// desktop nav order; it intentionally does not follow the category data.
const navItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'Bangla', title: 'All Bangla Newspapers', to: '/bangla-newspapers' },
  { label: 'English', title: 'All English Newspapers', to: '/english-newspapers' },
  { label: 'Daily', title: 'Daily Newspapers', to: '/daily-newspapers' },
  { label: 'E-Paper', to: '/e-paper' },
  { label: 'TV', title: 'TV Channels', to: '/tv-channels' },
  { label: 'Online', title: 'Online News', to: '/online-news' },
  { label: 'International', to: '/international' },
  { label: 'Radio', title: 'Radio Stations', to: '/radio' },
  { label: 'Magazines', to: '/magazines' },
  { label: 'Agencies', title: 'News Agencies', to: '/news-agencies' },
  { label: 'Divisions', dropdown: true },
]

function SearchPopover({ onClose }) {
  const [term, setTerm] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const results = useMemo(() => {
    if (!term.trim()) return featuredPublications.slice(0, 4)
    return searchPublications(term).slice(0, 5)
  }, [term])

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = term.trim()
    if (!value) return
    navigate('/#directory')
    onClose()
  }

  const isSearching = term.trim().length > 0

  return (
    <div
      id="nav-search-panel"
      className="z-50 overflow-hidden rounded-[10px] border border-line bg-surface shadow-[0_24px_60px_-25px_rgba(24,25,22,0.35)] max-xl:fixed max-xl:inset-x-3 max-xl:top-[70px] xl:absolute xl:right-0 xl:top-full xl:mt-2 xl:w-[390px]"
    >
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex items-center gap-2 border-b border-line px-4"
      >
        <Search
          className="h-4 w-4 shrink-0 text-muted"
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <label htmlFor="navbar-search" className="sr-only">
          Search newspapers, publications
        </label>
        <input
          ref={inputRef}
          id="navbar-search"
          type="search"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Search newspapers, publications..."
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-3.5 text-[13.5px] text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-tint hover:text-ink"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </button>
      </form>

      <div className="max-h-[340px] overflow-y-auto p-2">
        <p className="px-2 pb-1.5 pt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
          {isSearching ? 'Matches' : 'Quick picks'}
        </p>

        {results.length > 0 ? (
          <ul>
            {results.map((publication) => (
              <li key={publication.id}>
                <a
                  href={publication.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-md px-2 py-2 transition-colors hover:bg-paper"
                >
                  <PublicationLogo
                    publication={publication}
                    className="h-8 w-8"
                    imageClassName="p-1"
                    eager
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12.5px] font-medium text-ink">
                      {publication.name}
                    </span>
                    {publication.banglaName && (
                      <span
                        lang="bn"
                        className="block truncate text-[10.5px] text-muted"
                      >
                        {publication.banglaName}
                      </span>
                    )}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            size="compact"
            className="mx-1 my-2 border-0 bg-transparent px-2 py-5"
            title="No results found"
            description={`Nothing matches “${term.trim()}”. Try a different name or spelling.`}
          />
        )}
      </div>

      {isSearching && results.length > 0 && (
        <div className="border-t border-line p-2">
          <button
            type="button"
            onClick={handleSubmit}
            className="flex w-full items-center justify-between rounded-md bg-paper px-3 py-2.5 text-[11.5px] font-medium text-ink transition-colors hover:bg-tint"
          >
            <span>Browse the full directory</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktopOpen, setDesktopOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [divisionsOpen, setDivisionsOpen] = useState(false)
  const searchRef = useRef(null)
  const divisionsRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setMobileOpen(false)
    setDesktopOpen(false)
    setSearchOpen(false)
    setDivisionsOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!divisionsOpen) return

    const handlePointerDown = (event) => {
      if (
        divisionsRef.current &&
        !divisionsRef.current.contains(event.target)
      ) {
        setDivisionsOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setDivisionsOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [divisionsOpen])

  useEffect(() => {
    if (!searchOpen) return

    const handlePointerDown = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSearchOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [searchOpen])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper">
        <div className="shell flex h-[55px] sm:h-[70px] items-center justify-between gap-4">
          <Brand />

          <nav
            className="hidden items-center gap-0.5 xl:flex"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              if (item.dropdown) {
                const divisionActive =
                  location.pathname === '/local-newspapers' ||
                  location.pathname.startsWith('/local-newspapers/')

                return (
                  <div
                    key="divisions"
                    ref={divisionsRef}
                    className="relative"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setDivisionsOpen((open) => !open)
                        setSearchOpen(false)
                      }}
                      aria-expanded={divisionsOpen}
                      className={cn(
                        'relative flex items-center gap-1 rounded-md px-2.5 py-2 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 xl:px-2 xl:text-[12px]',
                        divisionActive
                          ? 'text-ink'
                          : 'text-ink-soft/85 hover:text-ink',
                      )}
                    >
                      Divisions
                      <ChevronDown
                        className={cn(
                          'h-3 w-3 transition-transform duration-150',
                          divisionsOpen && 'rotate-180',
                        )}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      {divisionActive && (
                        <span
                          className="absolute inset-x-2.5 -bottom-[3px] h-[2px] rounded-full bg-accent xl:inset-x-2"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {divisionsOpen && (
                      <div className="absolute -left-50 top-full z-50 mt-2 w-[330px] rounded-[10px] border border-line bg-surface p-2.5 shadow-[0_24px_60px_-25px_rgba(24,25,22,0.35)]">
                        <div className="flex items-center justify-between gap-2 px-2 pb-2">
                          <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted">
                            Local newspapers by division
                          </p>
                          <span className="text-[9px] font-medium text-muted">
                            {divisionLinks.reduce(
                              (total, division) => total + division.items.length,
                              0,
                            )}{' '}
                            titles
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-1 rounded-[8px] border border-line/70 bg-paper/70 p-1">
                          {divisionLinks.map((division) => {
                            const imageStyle = getDivisionBackgroundStyle(
                              division.id,
                            )

                            return (
                              <Link
                                key={division.id}
                                to={`/local-newspapers/${division.id}`}
                                onClick={() => setDivisionsOpen(false)}
                                title={getDivisionImageCredit(division.id)}
                                style={imageStyle}
                                className={cn(
                                  'group relative min-h-[66px] overflow-hidden rounded-md px-2.5 py-2 transition-all duration-200 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1',
                                  imageStyle
                                    ? 'border-white/10 text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.45)]'
                                    : 'border-line bg-surface text-ink',
                                )}
                              >
                                <span className="relative z-[1] flex items-center justify-between gap-2">
                                  <span className="text-[12px] font-semibold">
                                    {division.label}
                                  </span>
                                  <span className="text-[9.5px] font-medium text-white/75">
                                    {division.items.length}
                                  </span>
                                </span>
                                <span
                                  lang="bn"
                                  className="relative z-[1] mt-0.5 block text-[9.5px] text-white/70"
                                >
                                  {division.banglaLabel}
                                </span>
                              </Link>
                            )
                          })}
                        </div>

                        <Link
                          to="/local-newspapers"
                          onClick={() => setDivisionsOpen(false)}
                          className="mt-1 flex items-center justify-between rounded-md bg-paper px-2.5 py-2 text-[11px] font-medium text-ink transition-colors hover:bg-tint"
                        >
                          All local newspapers
                          <ArrowRight
                            className="h-3.5 w-3.5"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    )}
                  </div>
                )
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  title={item.title ?? item.label}
                  aria-label={item.title ?? item.label}
                  className={({ isActive }) =>
                    cn(
                      'relative rounded-md px-2.5 py-2 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 xl:px-2 xl:text-[12px]',
                      isActive
                        ? 'text-ink'
                        : 'text-ink-soft/85 hover:text-ink',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <span
                          className="absolute inset-x-2.5 -bottom-[3px] h-[2px] rounded-full bg-accent xl:inset-x-2"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              )
            })}
          </nav>

          <div className="flex items-center gap-1">
            <div ref={searchRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((open) => !open)
                  setDivisionsOpen(false)
                  setMobileOpen(false)
                  setDesktopOpen(false)
                }}
                aria-label={
                  searchOpen ? 'Close search' : 'Search publications'
                }
                aria-expanded={searchOpen}
                aria-controls="nav-search-panel"
                className={cn(
                  'grid h-9 w-9 place-items-center rounded-md border transition-colors duration-150',
                  searchOpen
                    ? 'border-ink bg-ink text-white'
                    : 'border-transparent text-ink-soft hover:border-line hover:bg-surface hover:text-ink',
                )}
              >
                {searchOpen ? (
                  <X className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <Search
                    className="h-[18px] w-[18px]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                )}
              </button>

              {searchOpen && <SearchPopover onClose={() => setSearchOpen(false)} />}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(true)
                setSearchOpen(false)
                setDivisionsOpen(false)
                setDesktopOpen(false)
              }}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="grid h-9 w-9 place-items-center rounded-md border border-transparent text-ink-soft transition-colors hover:border-line hover:bg-surface hover:text-ink xl:hidden"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setDesktopOpen(true)
                setSearchOpen(false)
                setDivisionsOpen(false)
                setMobileOpen(false)
              }}
              aria-label="Open more navigation"
              aria-expanded={desktopOpen}
              className="hidden h-9 w-9 place-items-center rounded-md border border-transparent text-ink-soft transition-colors hover:border-line hover:bg-surface hover:text-ink xl:grid"
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <DesktopMenu
        open={desktopOpen}
        onClose={() => setDesktopOpen(false)}
      />
    </>
  )
}
