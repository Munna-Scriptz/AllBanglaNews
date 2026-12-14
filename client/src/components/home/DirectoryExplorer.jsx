import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { getCategory, getPublicationsByCategory } from '../../data/publications'
import CategoryNavigation from '../ui/CategoryNavigation'
import EmptyState from '../ui/EmptyState'
import NewspaperGrid from '../newspaper/NewspaperGrid'

const PAGE_SIZE = 12

export default function DirectoryExplorer() {
  const [categoryId, setCategoryId] = useState('all')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  const results = useMemo(
    () => getPublicationsByCategory(categoryId),
    [categoryId],
  )

  useEffect(() => {
    setVisibleCount(PAGE_SIZE)
  }, [categoryId])

  const activeCategory = getCategory(categoryId)
  const visibleItems = results.slice(0, visibleCount)
  const hasMore = visibleCount < results.length

  return (
    <section
      id="directory"
      className="scroll-mt-20 py-2"
      aria-labelledby="directory-heading"
    >
      <div className="shell">
        <div className="mt-2 md:mt-4 space-y-3">
          <CategoryNavigation
            variant="tabs"
            activeId={categoryId}
            onSelect={setCategoryId}
          />
        </div>

        <div className="mt-2 md:mt-4 flex flex-col gap-1.5 border-b border-line pb-4 text-[11.5px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="font-medium text-ink-soft">
            {results.length === 0
              ? 'No publications found'
              : `Showing ${visibleItems.length} of ${results.length} publications${categoryId !== 'all' ? ` in ${activeCategory.label}` : ''}`}
          </p>
          <p className="hidden sm:block">
            Every card opens the publisher&apos;s official website
          </p>
        </div>

        {results.length > 0 ? (
          <>
            <div className="mt-5">
              <NewspaperGrid
                items={results}
                visibleCount={visibleCount}
                ariaLabel="Complete publication directory"
              />
            </div>

            {hasMore && (
              <div className="mt-7 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 rounded-[8px] border border-line-strong bg-surface px-4 py-2.5 text-[12.5px] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-white"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  Show more publications
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="mt-5">
            <EmptyState
              title="No publications found"
              description="There are no publications in this category yet."
            />
          </div>
        )}
      </div>
    </section>
  )
}
