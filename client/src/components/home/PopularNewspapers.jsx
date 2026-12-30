import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import {
  TOP_NEWSPAPERS_PATH,
  topNewspapers,
} from '../../data/topNewspapers'
import NewspaperCard from '../newspaper/NewspaperCard'

// First eight titles from the verified Top 10 guide so the grid stays balanced
// (2 columns on mobile, 4 on larger screens); "View all" leads to all ten.
const popularPublications = topNewspapers
  .slice(0, 8)
  .map((entry) => entry.publication)
  .filter(Boolean)

export default function PopularNewspapers() {
  return (
    <section
      id="popular"
      className="scroll-mt-20 border-b border-line bg-surface md:py-5 py-4"
      aria-labelledby="popular-heading"
    >
      <div className="shell">
        <div className="flex items-end justify-between gap-3 border-b border-line pb-4 sm:pb-5">
          <div className="min-w-0">
            <h2
              id="popular-heading"
              className="text-[18px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink min-[480px]:text-[25px] sm:text-[30px]"
            >
              Popular in Bangladesh
            </h2>
          </div>

          <Link
            to={TOP_NEWSPAPERS_PATH}
            className="group inline-flex w-fit shrink-0 items-center gap-1.5 rounded-sm py-1 text-[11.5px] font-medium text-ink-soft transition-colors hover:text-accent sm:text-[12.5px]"
          >
            View all
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </div>

        <ul
          className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 md:mt-5 md:grid-cols-4"
          aria-label="Popular newspapers in Bangladesh"
        >
          {popularPublications.map((publication) => (
            <li key={publication.id} className="min-w-0">
              <NewspaperCard publication={publication} featured />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
