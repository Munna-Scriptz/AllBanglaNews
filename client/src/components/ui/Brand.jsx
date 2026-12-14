import { Link } from 'react-router'
import { cn } from '../../utils/helpers'

/**
 * The All Bangla Newspapers wordmark. `tone="dark"` is for charcoal surfaces.
 */
export default function Brand({
  tone = 'light',
  className,
  showTagline = true,
  onClick,
}) {
  const isDark = tone === 'dark'

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="All Bangla Newspapers — Bangladesh News Directory, home"
      className={cn(
        'group inline-flex shrink-0 items-center sm:gap-2.5 gap-1.5',
        className,
      )}
    >
      <img
        src="/logo-512.png"
        alt="All Bangla Newspapers - Bangladesh Newspaper Directory"
        width={36}
        height={36}
        className="h-7.5 w-7.5 shrink-0 object-contain sm:h-9 sm:w-9"
      />

      <span className="flex min-w-0 flex-col justify-center">
        <span
          className={cn(
            'text-[15px] font-semibold leading-none tracking-[-0.045em] min-[370px]:text-[17px] sm:text-[18px] xl:text-[20px]',
            isDark ? 'text-white' : 'text-ink',
          )}
        >
          <span className="whitespace-nowrap">
            All Bangla Newspapers<span className="text-accent">.</span>
          </span>
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1 hidden text-[8px] font-medium uppercase leading-none tracking-[0.16em] sm:block',
              isDark ? 'text-white/55' : 'text-muted',
            )}
          >
            Bangladesh News Directory
          </span>
        )}
      </span>
    </Link>
  )
}
