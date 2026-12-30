import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'
import { featuredPublications, searchPublications } from '../../data/publications'
import PublicationLogo from '../newspaper/PublicationLogo'
import EmptyState from '../ui/EmptyState'

const quickSearches = ['Prothom Alo', 'The Daily Star', 'Bangla Tribune']

export default function HeroSearch() {
  const [term, setTerm] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const searchRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        inputRef.current?.blur()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const results = useMemo(() => {
    if (!term.trim()) return featuredPublications.slice(0, 4)
    return searchPublications(term).slice(0, 6)
  }, [term])

  const isSearching = term.trim().length > 0

  const handleSubmit = (event) => {
    event.preventDefault()
    const value = term.trim()
    if (!value) return
    setOpen(false)
    navigate('/#directory')
  }

  const handleQuickSearch = (name) => {
    setTerm(name)
    setOpen(true)
    inputRef.current?.focus()
  }

  return (
    <div ref={searchRef} className="relative z-30 mt-3.5 w-full max-w-xl">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex w-full min-w-0 items-center gap-1 rounded-[9px] border border-line bg-surface p-1.5 pl-3 shadow-card transition-all duration-200 focus-within:border-line-strong focus-within:ring-4 focus-within:ring-accent/5 sm:gap-1.5 sm:rounded-[10px] sm:p-1.5 sm:pl-4"
      >
        <Search
          className="h-4 w-4 shrink-0 text-muted sm:h-[18px] sm:w-[18px]"
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <label htmlFor="hero-search" className="sr-only">
          Search newspapers and publications
        </label>
        <input
          ref={inputRef}
          id="hero-search"
          type="search"
          value={term}
          onChange={(event) => {
            setTerm(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search newspapers, publications..."
          autoComplete="off"
          spellCheck="false"
          className="h-9 min-w-0 flex-1 appearance-none bg-transparent px-1 text-[12px] leading-5 text-ink outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden sm:h-10 sm:text-[14px]"
        />
        {term && (
          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setTerm('')
              setOpen(true)
              inputRef.current?.focus()
            }}
            aria-label="Clear search"
            className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-tint hover:text-ink"
          >
            <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>
        )}
        <button
          type="submit"
          className="shrink-0 rounded-[6px] bg-ink px-3 py-1.5 text-[11px] font-medium text-white transition-colors duration-200 hover:bg-accent sm:rounded-[7px] sm:px-4 sm:py-2 sm:text-[12.5px]"
        >
          Search
        </button>
      </form>

      {open && (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-[10px] border border-line bg-surface shadow-[0_24px_60px_-25px_rgba(24,25,22,0.35)]">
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
                      onClick={() => setOpen(false)}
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
                onMouseDown={(event) => event.preventDefault()}
                onClick={handleSubmit}
                className="flex w-full items-center justify-between rounded-md bg-paper px-3 py-2.5 text-[11.5px] font-medium text-ink transition-colors hover:bg-tint"
              >
                <span>Browse the full directory</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1.5 text-[9.5px] text-muted sm:text-[10px]">
        <span className="font-medium">Try</span>
        {quickSearches.map((name) => (
          <button
            key={name}
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => handleQuickSearch(name)}
            className="rounded-full border border-line bg-paper/80 px-2 py-0.5 text-[9.5px] font-medium text-ink-soft transition-all hover:border-accent/50 hover:bg-accent/5 hover:text-accent sm:text-[10px]"
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
