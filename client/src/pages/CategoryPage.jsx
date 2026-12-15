import { useDeferredValue, useMemo } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import {
  getCategory,
  getCategoryCount,
  searchPublications,
} from '../data/publications'
import { topEnglishNewspaperEntries } from '../data/topNewspapers'
import CategoryNavigation from '../components/ui/CategoryNavigation'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import SearchBar from '../components/ui/SearchBar'
import PublicationLogo from '../components/newspaper/PublicationLogo'
import NewspaperGrid from '../components/newspaper/NewspaperGrid'
import CategoryGuide from '../components/seo/CategoryGuide'
import TvChannelsOnAir from '../components/tv/TvChannelsOnAir'
import { getCategorySeo } from '../seo/routes'
import { cn } from '../utils/helpers'

export default function CategoryPage({ categoryId }) {
  const category = getCategory(categoryId)
  const seo = getCategorySeo(categoryId)
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const deferredQuery = useDeferredValue(query)

  const total = getCategoryCount(categoryId)
  const results = useMemo(
    () => searchPublications(deferredQuery, categoryId),
    [deferredQuery, categoryId],
  )

  const isSearching = query.trim().length > 0
  const pageTitle =
    seo.heading ?? (categoryId === 'epaper' ? 'E-Papers' : category.label)

  const updateQuery = (value) => {
    const nextParams = new URLSearchParams(searchParams)
    if (value.trim()) {
      nextParams.set('q', value)
    } else {
      nextParams.delete('q')
    }
    setSearchParams(nextParams, { replace: true })
  }

  return (
    <>
      <PageHeader
        title={pageTitle}
        description={seo.intro ?? category.description}
        category={category}
        count={total}
        countLabel={category.countLabel}
      />

      <section className="py-4" aria-label={`${pageTitle} directory`}>
        <div className="shell">
          <h2 className="sr-only">{pageTitle} list</h2>
          <div className="flex flex-col gap-3 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar
              id={`${categoryId}-search`}
              value={query}
              onChange={updateQuery}
              placeholder={`Search ${category.countLabel}...`}
              className="w-full max-w-md"
              label={`Search ${category.countLabel}`}
            />
          </div>

          <CategoryNavigation variant="tabs" activeId={categoryId} />
          <p
            aria-live="polite"
            className="text-[11.5px] font-medium text-muted"
          >
            {isSearching
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'
              } for “${query.trim()}”`
              : `${total} ${category.countLabel} in the directory`}
          </p>

          {categoryId === 'tv' && <TvChannelsOnAir />}

          <div className="mt-4">
            {results.length > 0 ? (
              <NewspaperGrid
                items={results}
                metaLabel={categoryId === 'epaper' ? 'E-Paper' : undefined}
                ariaLabel={`${pageTitle} publications`}
                eagerCount={4}
              />
            ) : (
              <EmptyState
                title="No publications found"
                description={`Nothing matches “${query.trim()}” in ${pageTitle.toLowerCase()}. Try a different spelling or clear the search.`}
                actionLabel="Clear search"
                onAction={() => updateQuery('')}
              />
            )}
          </div>

          {!isSearching && categoryId === 'english' && (
            <section className="mt-10 border-t border-line pt-8" aria-labelledby="top-english-picks-heading">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />Quick guide</p>
                  <h2 id="top-english-picks-heading" className="mt-3 text-[22px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[26px]">
                    Top 10 English newspapers in Bangladesh
                  </h2>
                  <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
                    A short list of major English daily newspaper names with official links. For full details, open the complete top 10 page.
                  </p>
                </div>
                <Link to="/top-english-newspapers-in-bangladesh" className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-accent">
                  View full guide
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
                {topEnglishNewspaperEntries.map((entry, index) => {
                  const { publication } = entry
                  return (
                    <article key={entry.id} className="group relative flex h-full min-h-[210px] flex-col overflow-hidden rounded-[10px] border border-line bg-[linear-gradient(135deg,#fbfaf7_0%,#ffffff_48%,#f1efe9_100%)] p-2.5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift sm:p-3">
                      <a href={publication.website} target="_blank" rel="noopener noreferrer" aria-label={`${publication.name} official website (opens in a new tab)`} className="absolute inset-0 z-0 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink" />
                      <PublicationLogo publication={publication} className="pointer-events-none relative z-[1] h-[56px] w-full rounded-[7px] sm:h-[68px]" imageClassName="p-2" />
                      <div className="relative z-[1] pointer-events-none mt-2.5 min-w-0">
                        <h3 className="min-w-0 text-[12px] font-semibold leading-[1.3] tracking-[-0.015em] text-ink sm:text-[13px]">
                          <span className="mr-1 text-muted">#{index + 1}</span>{publication.name}
                        </h3>
                      </div>
                      <p className="pointer-events-none relative z-[1] mt-2 line-clamp-2 text-[11px] leading-[1.6] text-ink-soft">{entry.note}</p>
                      <div className="relative z-[1] mt-auto pt-3 pointer-events-none">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line/80 pt-2.5 text-[9px] font-medium text-muted">
                          <span>{publication.language}</span>
                          {entry.founded && <><span aria-hidden="true">·</span><span>Founded {entry.founded}</span></>}
                          <span aria-hidden="true">·</span>
                          <span>{entry.epaperUrl ? 'E-paper available' : 'Official site'}</span>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2 border-t border-line/80 pt-2">
                          <span className={cn('inline-flex items-center gap-1 text-[10px] font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors group-hover:text-accent', 'sm:text-[11px]')}>
                            Official website
                            <ArrowUpRight className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                          </span>
                          {entry.epaperUrl && <a href={entry.epaperUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="pointer-events-auto relative z-[2] text-[10px] font-medium text-muted underline decoration-line underline-offset-4 hover:text-accent">E-paper</a>}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </section>
          )}

          {!isSearching && (
            <div className="mt-10 flex flex-col gap-3 rounded-[10px] border border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[12.5px] text-ink-soft">
                Looking for something else? The full index covers every
                category in one searchable grid.
              </p>
              <Link
                to="/#directory"
                className="shrink-0 text-[12px] font-medium text-ink transition-colors hover:text-accent"
              >
                Browse the complete directory →
              </Link>
            </div>
          )}
        </div>
      </section>

      {!isSearching && <CategoryGuide categoryId={categoryId} />}

    </>
  )
}
