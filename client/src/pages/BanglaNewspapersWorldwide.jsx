import { useDeferredValue, useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, ChevronRight, Search, X } from 'lucide-react'
import {
  getWorldwidePublicationsByCountry,
  internationalBengaliMedia,
  worldwideCountries,
  worldwidePublications,
} from '../data/banglaNewspapersWorldwide'
import {
  WORLDWIDE_LAST_VERIFIED,
  formatVerifiedDate,
} from '../data/siteInfo'

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

const matchPublication = (publication, query, country) => {
  if (country !== 'All countries' && publication.country !== country) {
    return false
  }

  const q = normalize(query)
  if (!q) return true

  const haystack = [
    publication.name,
    publication.nativeName,
    publication.country,
    publication.city,
    publication.language,
    publication.type,
  ]
    .map(normalize)
    .join(' ')

  return haystack.includes(q)
}

const matchMediaService = (service, query) => {
  const q = normalize(query)
  if (!q) return true

  const haystack = [
    service.name,
    service.nativeName,
    service.country,
    service.city,
    service.language,
    service.type,
  ]
    .map(normalize)
    .join(' ')

  return haystack.includes(q)
}

function PublicationCard({ publication }) {
  return (
    <li className="min-w-0">
      <a
        href={publication.website}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col rounded-[10px] border border-line bg-[linear-gradient(135deg,#fbfaf7_0%,#ffffff_48%,#f1efe9_100%)] p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-line bg-white px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
            {publication.type}
          </span>
          <ArrowUpRight
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-colors group-hover:text-accent"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </div>

        <span className="mt-3 flex h-[64px] w-full items-center justify-center overflow-hidden rounded-[7px] border border-line bg-white p-2">
          <img
            src={publication.logo}
            alt={`${publication.name} logo`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain"
            width="240"
            height="90"
          />
        </span>

        <div className="mt-2.5 min-w-0">
          <p className="text-[15px] font-semibold leading-5 tracking-[-0.02em] text-ink">
            {publication.name}
          </p>
          {publication.nativeName && (
            <p lang="bn" className="mt-0.5 text-[11px] leading-4 text-muted">
              {publication.nativeName}
            </p>
          )}
        </div>

        <p className="mt-2.5 text-[12.5px] leading-6 text-ink-soft/90">
          {publication.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-line pt-3 text-[10.5px] text-muted">
          <span>
            {publication.city}, {publication.country}
          </span>
          <span aria-hidden="true">·</span>
          <span>{publication.language}</span>
          <span className="ml-auto inline-flex items-center gap-1 font-medium text-ink-soft transition-colors group-hover:text-accent">
            Visit site
            <ArrowUpRight
              className="h-3 w-3"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
        </div>
      </a>
    </li>
  )
}

export default function BanglaNewspapersWorldwide() {
  const [query, setQuery] = useState('')
  const [country, setCountry] = useState('All countries')
  const deferredQuery = useDeferredValue(query)
  const groups = getWorldwidePublicationsByCountry()

  const filtered = useMemo(
    () =>
      worldwidePublications.filter((item) =>
        matchPublication(item, deferredQuery, country),
      ),
    [deferredQuery, country],
  )

  const filteredGroups = useMemo(() => {
    if (country !== 'All countries') {
      return [
        {
          country,
          items: filtered.filter((item) => item.country === country),
        },
      ].filter((group) => group.items.length > 0)
    }

    return groups
      .map((group) => ({
        ...group,
        items: group.items.filter((item) => filtered.includes(item)),
      }))
      .filter((group) => group.items.length > 0)
  }, [country, filtered, groups])

  const filteredMedia = useMemo(
    () =>
      internationalBengaliMedia.filter((service) =>
        matchMediaService(service, deferredQuery),
      ),
    [deferredQuery],
  )

  const showMedia = country === 'All countries' && filteredMedia.length > 0

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="shell py-6 md:py-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-muted">
              <li>
                <Link to="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3 w-3" strokeWidth={1.8} />
              </li>
              <li aria-current="page" className="text-ink-soft">
                Bangla newspapers around the world
              </li>
            </ol>
          </nav>

          <p className="eyebrow mt-6">
            <span className="eyebrow-dot" aria-hidden="true" />
            Worldwide directory
          </p>

          <h1 className="mt-3 max-w-4xl text-[34px] font-semibold leading-[1.06] tracking-[-0.05em] text-ink sm:text-[42px] md:text-[48px]">
            Bangla Newspapers Around the World
          </h1>

          <p className="mt-4 max-w-3xl text-[13.5px] leading-[1.8] text-ink-soft/90 md:text-[14.5px] md:leading-7">
            This page lists Bangla newspapers outside Bangladesh and other
            Bengali-language publications for readers abroad. It is a starting
            point for finding Bengali newspapers worldwide, including community
            and national titles in India, the UK, the USA, Canada and the UAE.
            For a focused set of titles from India, see{' '}
            <Link
              to="/indian-bangla-newspapers"
              className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
            >
              Indian Bangla newspapers
            </Link>
            . Every listing links to the publisher&apos;s official website.
          </p>

          <p className="mt-4 text-[11px] font-medium text-muted">
            {worldwidePublications.length} verified publications across{' '}
            {worldwideCountries.length} countries ·{' '}
            {internationalBengaliMedia.length} international Bengali media
            services · Last verified:{' '}
            {formatVerifiedDate(WORLDWIDE_LAST_VERIFIED)}
          </p>
        </div>
      </header>

      <section
        className="border-b border-line bg-paper py-8 md:py-10"
        aria-labelledby="browse-worldwide-heading"
      >
        <div className="shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2
                id="browse-worldwide-heading"
                className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
              >
                Browse by country
              </h2>
              <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
                Search by name, city or country. Use the country filter to find
                Bangla newspapers in the USA, UK, Canada, India, the UAE or
                another country in this list.
              </p>
            </div>
            <p
              className="text-[11px] font-medium text-muted"
              aria-live="polite"
            >
              Showing {filtered.length} of {worldwidePublications.length}
            </p>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-[1fr_220px]">
            <label className="block">
              <span className="sr-only">
                Search worldwide Bangla newspapers
              </span>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by name, city or country"
                  className="h-11 w-full rounded-[10px] border border-line-strong bg-surface pl-10 pr-10 text-[13px] text-ink placeholder:text-muted/80 focus:border-ink focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-muted hover:bg-tint hover:text-ink"
                    aria-label="Clear search"
                  >
                    <X
                      className="h-4 w-4"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
            </label>

            <label className="block">
              <span className="sr-only">Filter by country</span>
              <select
                value={country}
                onChange={(event) => setCountry(event.target.value)}
                className="h-11 w-full rounded-[10px] border border-line-strong bg-surface px-3.5 text-[13px] text-ink focus:border-ink focus:outline-none"
              >
                <option>All countries</option>
                {worldwideCountries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div
            className="mt-4 flex flex-wrap gap-2"
            aria-label="Country quick filters"
          >
            {['All countries', ...worldwideCountries].map((item) => {
              const active = country === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCountry(item)}
                  className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors ${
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
        </div>
      </section>

      <section
        className="bg-surface py-8 md:py-12"
        aria-label="Worldwide Bangla newspaper listings"
      >
        <div className="shell space-y-10">
          {filteredGroups.length === 0 && !showMedia ? (
            <div className="rounded-[10px] border border-dashed border-line-strong bg-paper px-6 py-14 text-center">
              <p className="text-[15px] font-semibold text-ink">
                No publications found
              </p>
              <p className="mt-2 text-[13px] leading-6 text-muted">
                Try another name, or clear the country filter to see all Bengali
                newspapers outside Bangladesh in this list.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCountry('All countries')
                }}
                className="mt-4 rounded-[7px] border border-line-strong bg-surface px-4 py-2 text-[12.5px] font-medium text-ink hover:border-ink hover:bg-ink hover:text-white"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredGroups.map((group) => (
              <div key={group.country}>
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                  <div>
                    <p className="eyebrow">
                      <span className="eyebrow-dot" aria-hidden="true" />
                      Country
                    </p>
                    <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
                      {group.country}
                    </h2>
                    <p className="mt-1 text-[12px] leading-5 text-muted">
                      Bengali newspapers and Bangla-language publications based
                      in {group.country}.
                    </p>
                  </div>
                  <p className="text-[11px] font-medium text-muted">
                    {group.items.length}{' '}
                    {group.items.length === 1 ? 'publication' : 'publications'}
                  </p>
                </div>

                <ul
                  className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
                  aria-label={`Bangla newspapers in ${group.country}`}
                >
                  {group.items.map((publication) => (
                    <PublicationCard
                      key={publication.id}
                      publication={publication}
                    />
                  ))}
                </ul>
              </div>
            ))
          )}

          {showMedia && (
            <div id="international-bengali-media">
              <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    News services
                  </p>
                  <h2 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-ink sm:text-[28px]">
                    International Bengali Media
                  </h2>
                  <p className="mt-1 max-w-2xl text-[12px] leading-5 text-muted">
                    Bengali-language news services from international
                    broadcasters, listed separately from local newspapers and
                    community publications.
                  </p>
                </div>
                <p className="text-[11px] font-medium text-muted">
                  {filteredMedia.length}{' '}
                  {filteredMedia.length === 1 ? 'service' : 'services'}
                </p>
              </div>

              <ul
                className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3"
                aria-label="International Bengali media services"
              >
                {filteredMedia.map((service) => (
                  <PublicationCard key={service.id} publication={service} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section
        className="border-t border-line bg-paper py-10 md:py-14"
        aria-labelledby="worldwide-about-heading"
      >
        <div className="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              About this page
            </p>
            <h2
              id="worldwide-about-heading"
              className="mt-3 text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
            >
              Bengali newspapers outside Bangladesh
            </h2>
            <div className="mt-4 space-y-3 text-[13px] leading-[1.8] text-ink-soft/90 sm:text-[13.5px] sm:leading-7">
              <p>
                Bangla newspapers around the world serve readers who want
                Bengali-language reporting beyond Bangladesh. Some are national
                newspapers in India, while others are community publications for
                Bengali readers in the UK, USA, Canada, the UAE and other
                countries.
              </p>
              <p>
                This page is intentionally separate from the main Bangladesh
                directory. It focuses on publications based outside Bangladesh,
                so it does not duplicate the{' '}
                <Link
                  to="/bangla-newspapers"
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  Bangla newspaper list
                </Link>{' '}
                for Bangladesh-based dailies. For global services such as BBC
                Bangla, DW Bangla and VOA Bangla, see the{' '}
                <Link
                  to="/international"
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  international news sources
                </Link>{' '}
                page or the International Bengali Media section above.
              </p>
              <p>
                The list is curated and verified manually. It is not a ranking
                and it does not claim to include every Bengali publication
                abroad. If a publisher link changes or a missing newspaper
                should be reviewed, use the{' '}
                <Link
                  to="/contact"
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                >
                  contact page
                </Link>
                .
              </p>
            </div>
          </div>

          <aside className="rounded-[10px] border border-line bg-surface p-5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
              Related lists
            </h3>
            <ul className="mt-3 space-y-2.5">
              {[
                {
                  to: '/bangla-newspapers',
                  label: 'Bangla newspapers in Bangladesh',
                  description:
                    'Bengali-language dailies published in Bangladesh.',
                },
                {
                  to: '/international',
                  label: 'International news sources',
                  description:
                    'Global outlets and Bangla-language services such as BBC Bangla.',
                },
                {
                  to: '/online-news',
                  label: 'Online Bangla news portals',
                  description: 'Bangladesh-based digital newsrooms.',
                },
                {
                  to: '/news-agencies',
                  label: 'News agencies',
                  description: 'Wire services used by newspapers and broadcasters.',
                },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group block border-b border-line pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="min-w-0">
                        <span className="block text-[12px] font-medium leading-5 text-ink transition-colors group-hover:text-accent">
                          {link.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-4 text-muted">
                          {link.description}
                        </span>
                      </span>
                      <ArrowRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[11px] leading-5 text-muted">
              Last verified: {formatVerifiedDate(WORLDWIDE_LAST_VERIFIED)}.
              Logos and names belong to their respective publishers.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
