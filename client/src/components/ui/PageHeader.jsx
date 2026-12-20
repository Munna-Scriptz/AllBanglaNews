import { useId, useMemo, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

export default function PageHeader({
  title,
  description,
  category,
  count,
  countLabel,
  parent,
  meta,
  breadcrumbLabel,
  notice,
  children,
  showCountVisual = true,
}) {
  const [descriptionExpanded, setDescriptionExpanded] = useState(false)
  const descriptionId = useId()
  const metaLabel = meta ?? category?.meta

  const truncatedDescription = useMemo(() => {
    if (!description) return '';

    const words = description.trim().split(/\s+/);
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

    const limit = isMobile ? 12 : 25;

    return words.length > limit
      ? `${words.slice(0, limit).join(' ')}...`
      : description;
  }, [description]);

  return (
    <header className="border-b border-line bg-surface">
      <div className="shell py-4">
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
            {parent && (
              <>
                <li>
                  <Link
                    to={parent.to}
                    className="transition-colors hover:text-ink"
                  >
                    {parent.label}
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3 w-3" strokeWidth={1.8} />
                </li>
              </>
            )}
            <li
              aria-current="page"
              className="min-w-0 max-w-[80%] truncate text-ink-soft"
            >
              {breadcrumbLabel ?? title}
            </li>
          </ol>
        </nav>

        <div className="mt-2 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="xl:mt-3 text-[26px] font-semibold leading-[1.06] tracking-[-0.05em] text-ink sm:text-[42px] md:text-[50px]">
              {title}
            </h1>

            {description && (
              <p
                id={descriptionId}
                className="mt-3 max-w-4xl text-[11px] leading-[1.5] text-ink-soft/90 md:mt-4 md:text-[14.5px] md:leading-[1.9]"
              >
                {descriptionExpanded ? (
                  <>
                    {description}{' '}
                    <button
                      type="button"
                      aria-expanded="true"
                      aria-controls={descriptionId}
                      onClick={() => setDescriptionExpanded(false)}
                      className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                    >
                      See less
                    </button>
                  </>
                ) : (
                  <>
                    {truncatedDescription !== description ? (
                      <>
                        {truncatedDescription.replace(/\.\.\.$/, '')}{' '}
                        <button
                          type="button"
                          aria-expanded="false"
                          aria-controls={descriptionId}
                          onClick={() => setDescriptionExpanded(true)}
                          className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent"
                        >
                          ...See more
                        </button>
                      </>
                    ) : description}
                  </>
                )}
              </p>
            )}

            {notice && (
              <p className="mt-4 max-w-3xl rounded-[10px] border border-line bg-paper px-4 py-3 text-[12px] leading-6 text-ink-soft">
                {notice}
              </p>
            )}

            {children}

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[11px] font-medium text-muted md:mt-5 md:gap-x-2.5 md:text-[11.5px]">
              <span className="text-ink-soft">
                {count} {countLabel}
              </span>

              {metaLabel && (
                <>
                  <span aria-hidden="true" className="text-line-strong">/</span>
                  <span>{metaLabel}</span>
                </>
              )}
            </div>
          </div>

          {showCountVisual && count != null && (
            <div
              className="hidden shrink-0 flex-col items-end border-l border-line pl-8 md:flex lg:pl-12"
              aria-hidden="true"
            >
              <span className="text-[68px] font-semibold leading-[0.9] tracking-[-0.075em] text-ink/10 lg:text-[80px]">
                {String(count).padStart(2, '0')}
              </span>
              <span className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                {countLabel}
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
