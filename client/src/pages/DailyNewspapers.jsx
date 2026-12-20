import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import PublicationLogo from '../components/newspaper/PublicationLogo'
import PageHeader from '../components/ui/PageHeader'
import {
  DAILY_NEWSPAPERS_LAST_VERIFIED,
  formatVerifiedDate,
} from '../data/siteInfo'
import {
  dailyBanglaNewspapers,
  dailyEnglishNewspapers,
  dailyNewspaperComparison,
  dailyNewspaperCriteria,
  dailyNewspaperFaqs,
  dailyNewspapers,
} from '../data/dailyNewspapers'
import { cn } from '../utils/helpers'

const externalLinkClass =
  'inline-flex items-center gap-1 font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent'

const internalLinkClass =
  'font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent'

const exploreLinks = [
  {
    to: '/top-newspapers-in-bangladesh',
    label: 'Top 10 newspapers in Bangladesh',
    description: 'A deeper editorial guide with founding dates and publishers.',
  },
  {
    to: '/bangla-newspapers',
    label: 'All Bangla newspapers',
    description: 'The full Bengali-language directory behind this selection.',
  },
  {
    to: '/english-newspapers',
    label: 'All English newspapers',
    description: 'The complete English-language list in the directory.',
  },
  {
    to: '/e-paper',
    label: 'Bangladeshi e-papers',
    description: 'Digital editions, including verified Bangla daily papers.',
  },
]

const NewspaperCard = ({ entry, className, eager }) => {
  const { publication } = entry

  return (
    <article
      className={cn(
        'group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-[10px] border border-line bg-[linear-gradient(135deg,#fbfaf7_0%,#ffffff_48%,#f1efe9_100%)] p-2.5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift sm:min-h-[270px] sm:p-3.5',
        className,
      )}
      aria-labelledby={`daily-${entry.id}`}
    >
      {/* Full-card official website link */}
      <a
        href={publication.website}
        target="_blank"
        rel="noopener noreferrer"
        title={`${publication.name} — Official website`}
        aria-label={`${publication.name} official website (opens in a new tab)`}
        className="absolute inset-0 z-0 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
      />

      {/* Publication logo */}
      <PublicationLogo
        publication={publication}
        eager={eager}
        className="pointer-events-none relative z-[1] h-[64px] w-full rounded-[7px] sm:h-[82px]"
        imageClassName="p-2 sm:p-2.5"
      />

      {/* Publication identity */}
      <div className="relative z-[1] pointer-events-none mt-2.5 min-w-0 sm:mt-3">
        <div className="flex items-start justify-between gap-2">
          <h3
            id={`daily-${entry.id}`}
            className="min-w-0 text-[12px] font-semibold leading-[1.3] tracking-[-0.015em] text-ink sm:text-[14px] sm:leading-[1.35]"
          >
            {publication.name}
          </h3>

          <span className="shrink-0 rounded-[4px] border border-line bg-white/70 px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.1em] text-muted sm:text-[9px]">
            Daily
          </span>
        </div>

        {publication.banglaName && (
          <p
            lang="bn"
            className="mt-0.5 truncate text-[10.5px] leading-5 text-muted sm:text-[11.5px]"
          >
            {publication.banglaName}
          </p>
        )}
      </div>

      {/* Description */}
      {entry.note && (
        <p className="pointer-events-none relative z-[1] mt-2 line-clamp-2 text-[11px] leading-[1.65] text-ink-soft sm:text-[12px]">
          {entry.note}
        </p>
      )}

      {/* Metadata and actions */}
      <div className="relative z-[1] mt-auto pt-3 pointer-events-none">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-line/80 pt-2.5">
          <span className="flex items-center gap-1.5 text-[9px] font-medium text-muted sm:text-[10px]">
            <span className="font-semibold uppercase tracking-[0.08em]">
              Language
            </span>
            <span className="text-ink-soft">{publication.language}</span>
          </span>

          {entry.established && (
            <span className="flex items-center gap-1.5 text-[9px] font-medium text-muted sm:text-[10px]">
              <span className="font-semibold uppercase tracking-[0.08em]">
                Est.
              </span>
              <span className="tabular-nums text-ink-soft">
                {entry.established}
              </span>
            </span>
          )}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-line/80 pt-2.5">
          <a
            href={publication.epaperUrl ?? publication.website}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={`${publication.name} — ${
              publication.epaperUrl ? "today's e-paper" : "today's paper"
            } (opens in a new tab)`}
            className={cn(
              externalLinkClass,
              'pointer-events-auto relative z-[2] inline-flex items-center gap-1.5 text-[10px] font-semibold sm:text-[11px]',
            )}
          >
            Read today&apos;s paper
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </a>

          {entry.wikipedia && (
            <a
              href={entry.wikipedia}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="pointer-events-auto relative z-[2] shrink-0 text-[10px] font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:text-[11px]"
            >
              Public record
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function DailyNewspapers() {
  return (
    <>
      <PageHeader
        title="Daily Newspapers in Bangladesh"
        description="This Bangladesh daily newspaper list brings together daily-published titles from the directory, separated into Bangla and English sections. Whether you searched for a daily newspaper of Bangladesh, a daily news paper today or simply dailies, each entry links to the publisher’s official site. The list is for finding sources, not for declaring a most read paper."
        breadcrumbLabel="Daily newspapers"
        count={dailyNewspapers.length}
        countLabel="daily newspapers"
        meta={`Last verified: ${formatVerifiedDate(DAILY_NEWSPAPERS_LAST_VERIFIED)} · Curated list, not a ranking`}
      />

      <section
        className="border-b border-line bg-surface py-4 md:py-6"
        aria-labelledby="bangla-daily-heading"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="bangla-daily-heading"
                className="text-[20px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px] border-l-3 border-accent/60 pl-2 sm:pl-5"
              >
                Bangla daily newspapers
              </h2>
              <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted hidden sm:block">
                A daily bangla newspaper list of national titles with broad
                political, economic, regional and cultural reporting.
              </p>
            </div>
            <span className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[11px] font-medium text-ink-soft">
              {dailyBanglaNewspapers.length} Bangla dailies
            </span>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {dailyBanglaNewspapers.map((entry) => (
              <NewspaperCard key={entry.id} entry={entry} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-b border-line bg-paper py-4 md:py-6"
        aria-labelledby="english-daily-heading"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="english-daily-heading"
                className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px] border-l-3 border-accent/60 pl-2 sm:pl-5"
              >
                English daily newspapers
              </h2>
              <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted hidden sm:block">
                English dailies from Bangladesh covering national affairs,
                business, policy, culture and international news.
              </p>
            </div>
            <span className="rounded-full border border-line-strong bg-surface px-3 py-1 text-[11px] font-medium text-ink-soft">
              {dailyEnglishNewspapers.length} English dailies
            </span>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {dailyEnglishNewspapers.map((entry) => (
              <NewspaperCard key={entry.id} entry={entry} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-b border-line bg-surface py-10 md:py-14"
        aria-labelledby="daily-compare-heading"
      >
        <div className="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <h2
              id="daily-compare-heading"
              className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
            >
              Bangla and English dailies compared
            </h2>
            <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
              Both language groups publish daily newspapers in Bangladesh. The
              useful difference is the depth of local reporting, the section
              mix and how the edition is delivered.
            </p>

            <dl className="mt-6 space-y-4">
              {dailyNewspaperComparison.map((factor) => (
                <div key={factor.title} className="border-t border-line pt-4">
                  <dt className="text-[13px] font-semibold text-ink">
                    {factor.title}
                  </dt>
                  <dd className="mt-1 text-[12.5px] leading-6 text-ink-soft/90">
                    {factor.description}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-4 text-[12px] leading-6 text-muted">
              Readers use different names for the same task: a daily newspaper
              of Bangladesh, a daily news paper today or simply dailies. This
              page helps you find a paper that publishes every day and reach its
              official edition. Use the publisher’s website for faster updates,
              or a verified e-paper when you want the printed page.
            </p>
          </div>

          <aside className="rounded-[10px] border border-line bg-paper p-5">
            <h3 className="text-[13px] font-semibold text-ink">
              Choosing a daily newspaper
            </h3>
            <ul className="mt-3 space-y-3 text-[12.5px] leading-6 text-ink-soft/90">
              <li>
                Read in the language you use most. A Bangla daily usually has
                more district reporting; an English daily is easier to share
                abroad.
              </li>
              <li>
                Compare the sections you actually follow, such as business,
                sport, law, education or opinion, before settling on one title.
              </li>
              <li>
                Use a verified e-paper when you want the printed page. Use the
                website when you want faster updates and searchable stories.
              </li>
              <li>
                Read two papers from different owners so one editorial view does
                not become your only view of the day’s news.
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section
        className="border-b border-line bg-paper py-9 md:py-12"
        aria-labelledby="daily-criteria-heading"
      >
        <div className="shell">
          <h2
            id="daily-criteria-heading"
            className="text-[22px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[26px]"
          >
            How this daily newspaper list is curated
          </h2>
          <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
            Inclusion is based on the directory’s verified publication records.
            Search demand shaped the wording of this page, not the selection or
            the order.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {dailyNewspaperCriteria.map((criterion) => (
              <div
                key={criterion.title}
                className="rounded-[10px] border border-line bg-surface p-4"
              >
                <h3 className="text-[13px] font-semibold text-ink">
                  {criterion.title}
                </h3>
                <p className="mt-2 text-[11.5px] leading-5 text-ink-soft/90">
                  {criterion.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-b border-line bg-surface py-10 md:py-14"
        aria-labelledby="daily-faq-heading"
      >
        <div className="shell grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <div>
            <h2
              id="daily-faq-heading"
              className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
            >
              Daily newspaper questions
            </h2>
            <p className="mt-2 text-[12.5px] leading-6 text-muted">
              Short answers about this curated Bangladesh daily newspaper list.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {dailyNewspaperFaqs.map((faq) => (
              <details key={faq.question} className="group py-3.5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[13px] font-medium text-ink transition-colors group-hover:text-accent">
                  <span lang={faq.lang}>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 text-[16px] leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p
                  lang={faq.lang}
                  className="mt-2 max-w-2xl pr-6 text-[12.5px] leading-6 text-ink-soft/90"
                >
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14" aria-labelledby="daily-explore-heading">
        <div className="shell">
          <h2
            id="daily-explore-heading"
            className="text-[22px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[26px]"
          >
            Explore more newspaper lists
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {exploreLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group rounded-[10px] border border-line bg-surface p-4 transition-colors hover:border-line-strong"
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="text-[13px] font-semibold text-ink transition-colors group-hover:text-accent">
                    {link.label}
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1.5 block text-[11.5px] leading-5 text-muted">
                  {link.description}
                </span>
              </Link>
            ))}
          </div>

          <p className="mt-6 text-[12px] leading-6 text-muted">
            Corrections are welcome through the{' '}
            <Link to="/contact" className={internalLinkClass}>
              contact page
            </Link>
            . Publisher names and logos belong to their respective owners.
          </p>
        </div>
      </section>
    </>
  )
}
