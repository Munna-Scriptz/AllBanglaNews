import { useDeferredValue, useMemo } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'
import {
  getCategory,
  getCategoryCount,
  searchPublications,
} from '../data/publications'
import CategoryNavigation from '../components/ui/CategoryNavigation'
import EmptyState from '../components/ui/EmptyState'
import PageHeader from '../components/ui/PageHeader'
import SearchBar from '../components/ui/SearchBar'
import NewspaperGrid from '../components/newspaper/NewspaperGrid'
import CategoryGuide from '../components/seo/CategoryGuide'
import TvChannelsOnAir from '../components/tv/TvChannelsOnAir'
import { getCategorySeo } from '../seo/routes'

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
            <section
              className="mt-10 border-t border-line pt-8"
              aria-labelledby="english-short-list-heading"
            >
              <div className="flex flex-col gap-4 rounded-[10px] border border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow">
                    <span className="eyebrow-dot" aria-hidden="true" />
                    Quick guide
                  </p>
                  <h2
                    id="english-short-list-heading"
                    className="mt-2 text-[20px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[24px]"
                  >
                    A shorter English newspaper list
                  </h2>
                  <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
                    For a list of daily English newspapers in Bangladesh with
                    founding details and e-paper notes, use the dedicated top 10
                    guide. This directory remains the place to browse every title.
                  </p>
                </div>
                <Link
                  to="/top-english-newspapers-in-bangladesh"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-accent"
                >
                  View top 10 guide
                  <ArrowRight
                    className="h-3.5 w-3.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </Link>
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
