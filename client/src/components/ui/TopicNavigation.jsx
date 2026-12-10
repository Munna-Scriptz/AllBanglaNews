import { Link } from 'react-router'
import { topicDirectoryList } from '../../data/topicDirectories'
import { cn } from '../../utils/helpers'

/**
 * Cross-links every topic directory. Mirrors the category tabs so new topics
 * appear here automatically as soon as they are added to the registry.
 */
export default function TopicNavigation({ activeId, className }) {
  return (
    <nav
      className={cn(
        'hide-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2',
        className,
      )}
      aria-label="Browse topic directories"
    >
      {topicDirectoryList.map((directory) => {
        const isActive = activeId === directory.id

        return (
          <Link
            key={directory.id}
            to={directory.path}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'inline-flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-[12px] font-semibold transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2',
              isActive
                ? 'border-[#171918] bg-[#171918] text-white shadow-sm'
                : 'border-[#DEDAD1] bg-white text-[#48453F] shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:border-[#AAA59A] hover:bg-[#F4F2ED] hover:text-[#171918]',
            )}
          >
            <span>{directory.shortLabel}</span>
            <span
              className={cn(
                'inline-flex min-w-[23px] items-center justify-center rounded-md px-1.5 py-1 text-[10px] font-bold leading-none tabular-nums',
                isActive
                  ? 'bg-white text-[#171918]'
                  : 'bg-[#EAE8E2] text-[#44413B]',
              )}
            >
              {directory.entries.length}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
