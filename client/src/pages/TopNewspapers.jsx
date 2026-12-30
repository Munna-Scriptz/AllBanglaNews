
import { ArrowRight, ArrowUpRight, ChevronDown, Info } from 'lucide-react'
import { Link } from 'react-router'
import PublicationLogo from '../components/newspaper/PublicationLogo'
import PageHeader from '../components/ui/PageHeader'
import {
  TOP_ENGLISH_NEWSPAPERS_LAST_VERIFIED,
  TOP_NEWSPAPERS_LAST_VERIFIED,
  formatVerifiedDate,
} from '../data/siteInfo'
import {
  choosingFactors,
  comparisonFactors,
  rankingFactors,
  topEnglishNewspaperEntries,
  topEnglishNewspaperFaqs,
  topNewspaperFaqs,
  topNewspapers,
} from '../data/topNewspapers'
import { cn } from '../utils/helpers'

const externalLinkClass =
  'inline-flex items-center gap-1 font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent'

const internalLinkClass =
  'font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent'

const sectionClass = 'border-b border-line py-7 sm:py-9'
const headingClass =
  'text-xl font-semibold leading-tight tracking-[-0.035em] text-ink sm:text-2xl'
const bodyClass = 'text-xs leading-[1.7] text-ink-soft/90 sm:text-[12.5px]'
const labelClass =
  'text-[9px] font-semibold uppercase tracking-[0.12em] text-muted'

const exploreLinks = [
  {
    to: '/daily-newspapers',
    label: 'Bangladesh daily newspaper list',
    description: 'Daily-published Bangla and English titles.',
  },
  {
    to: '/',
    label: 'Complete newspaper directory',
    description: 'Search the complete publication index.',
  },
  {
    to: '/bangla-newspapers',
    label: 'All Bangla newspapers',
    description: 'The complete Bengali-language list.',
  },
  {
    to: '/english-newspapers',
    label: 'English newspapers in Bangladesh',
    description: 'English-language dailies and other publications.',
  },
  {
    to: '/top-english-newspapers-in-bangladesh',
    label: 'Top 10 English newspapers',
    description: 'A curated list of major English publications.',
  },
  {
    to: '/e-paper',
    label: 'Bangladeshi e-papers',
    description: 'Digital newspaper editions and official links.',
  },
]

function SectionHeading({ id, title, description, action }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div className="min-w-0">
        <h2 id={id} className={headingClass}>
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 max-w-2xl text-xs leading-5 text-muted">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}

function ExternalLink({ href, children, className }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(externalLinkClass, className)}
    >
      {children}
      <ArrowUpRight
        className="h-3 w-3 shrink-0"
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </a>
  )
}

function DataNote() {
  return (
    <details className="group mt-3 w-fit max-w-full">
      <summary className="flex cursor-pointer list-none items-center gap-1.5 text-[10.5px] font-medium text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
        <Info className="h-3.5 w-3.5" strokeWidth={1.8} />
        About this data
        <span className="text-[11px] transition-transform group-open:rotate-180">
          ↓
        </span>
      </summary>
      <div className="mt-2 max-w-xl rounded-lg border border-line bg-surface p-3 text-[11px] leading-5 text-muted">
        Founding dates, publishers, organisations and headquarters are based on
        available publisher information and public reference sources. E-paper
        availability is checked separately. Information may change, so use the
        linked official sources for the latest details.
      </div>
    </details>
  )
}

function NewspaperEntry({ entry }) {
  const { publication } = entry
  const headingId = `newspaper-${entry.publicationId}`

  return (
    <article className="py-4 sm:py-5" aria-labelledby={headingId}>
      <div className="flex items-start gap-2.5 sm:gap-3">
        <span
          className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold tabular-nums text-white sm:h-8 sm:w-8 sm:text-[13px]"
          aria-label={`Rank ${entry.rank}`}
        >
          {entry.rank}
        </span>

        <PublicationLogo
          publication={publication}
          className="h-14 w-20 shrink-0 sm:h-16 sm:w-24"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <h3
              id={headingId}
              className="text-[18px] font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-[20px]"
            >
              {entry.displayName}
            </h3>
            <span className="rounded-full border border-line bg-surface px-2 py-0.5 text-[10px] font-medium text-ink-soft">
              {publication.language}
            </span>
          </div>

          {publication.banglaName && (
            <p lang="bn" className="mt-0.5 text-xs leading-5 text-muted">
              {publication.banglaName}
            </p>
          )}

          <p className="mt-2 line-clamp-2 max-w-3xl text-xs leading-[1.65] text-ink-soft/90">
            {entry.summary}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <ExternalLink href={publication.website}>
              Official website
            </ExternalLink>

            {entry.epaper.url && (
              <ExternalLink href={entry.epaper.url}>
                {entry.epaper.label || 'E-paper'}
              </ExternalLink>
            )}
          </div>
        </div>
      </div>

      <details className="group mt-3">
        <summary className="inline-flex w-fit cursor-pointer list-none items-center gap-1 rounded-sm text-xs font-medium text-ink-soft transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">View details</span>
          <span className="hidden group-open:inline">Hide details</span>
          <ChevronDown
            className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </summary>

        <div className="mt-3 rounded-[8px] border border-line bg-surface p-3.5 sm:p-4">
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
            <div className="min-w-0">
              <dt className={labelClass}>Established</dt>
              <dd className="mt-1 text-xs leading-4 text-ink-soft">
                <span className="font-medium text-ink tabular-nums">
                  {entry.established}
                </span>
                <span className="mt-1 block text-[11px] leading-4 text-muted">
                  {entry.establishedDetail}
                </span>
              </dd>
            </div>

            <div className="min-w-0">
              <dt className={labelClass}>Publisher</dt>
              <dd className="mt-1 text-xs leading-5 text-ink-soft">
                {entry.publisher}
              </dd>
            </div>

            <div className="min-w-0">
              <dt className={labelClass}>Organisation</dt>
              <dd className="mt-1 text-xs leading-5 text-ink-soft">
                {entry.organisation}
              </dd>
            </div>

            <div className="min-w-0">
              <dt className={labelClass}>Headquarters</dt>
              <dd className="mt-1 text-xs leading-5 text-ink-soft">
                {entry.headquarters}
              </dd>
            </div>
          </dl>

          <div className="mt-4 border-t border-line pt-3">
            <h4 className={labelClass}>Description</h4>
            <p className="mt-1.5 text-xs leading-[1.7] text-ink-soft/90">
              {entry.summary}
            </p>
          </div>

          <div className="mt-4">
            <h4 className={labelClass}>Coverage areas</h4>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {entry.coverage.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-line bg-paper px-2 py-0.5 text-[10.5px] leading-4 text-ink-soft"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] leading-5 text-muted">
              <span className="font-medium text-ink-soft">
                E-paper availability:
              </span>{' '}
              {entry.epaper.note}
            </p>
            <ExternalLink href={entry.wikipedia} className="shrink-0 text-xs">
              Reference entry
            </ExternalLink>
          </div>
        </div>
      </details>
    </article>
  )
}

export default function TopNewspapers() {
  return (
    <>
      <PageHeader
        title="Top 10 Newspapers in Bangladesh"
        description="Explore ten notable national newspapers in Bangladesh, covering Bangla and English publications. Compare their founding dates, publishers, coverage areas and official websites. This is an editorially curated selection, not an official ranking."
        breadcrumbLabel="Top 10 newspapers"
        count={topNewspapers.length}
        countLabel="newspapers"
        meta={`Last verified: ${formatVerifiedDate(TOP_NEWSPAPERS_LAST_VERIFIED)} · Editorially curated selection, not an official ranking`}
      />

      {/* Quick comparison */}
      <section
        className={cn(sectionClass, 'bg-surface')}
        aria-labelledby="comparison-heading"
      >
        <div className="shell">
          <SectionHeading
            id="comparison-heading"
            title="Quick comparison"
            description="Compare the language, founding year and official websites at a glance."
          />

          <div className="mt-4 -mx-1 overflow-x-auto px-1">
            <table className="w-full min-w-[580px] border-collapse text-left">
              <caption className="sr-only">
                Ten selected newspapers, their rank, language, establishment
                year and official websites.
              </caption>
              <thead>
                <tr className="border-y border-line bg-paper">
                  {['Rank', 'Newspaper', 'Language', 'Established', 'Website'].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-2.5 py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-muted"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {topNewspapers.map((entry) => (
                  <tr
                    key={entry.publicationId}
                    className="border-b border-line last:border-0"
                  >
                    <td className="px-2.5 py-2 text-[11px] tabular-nums text-muted">
                      {String(entry.rank).padStart(2, '0')}
                    </td>
                    <th
                      scope="row"
                      className="px-2.5 py-2 text-[11.5px] font-medium text-ink"
                    >
                      {entry.displayName}
                    </th>
                    <td className="px-2.5 py-2 text-[11px] text-ink-soft">
                      {entry.publication.language}
                    </td>
                    <td className="px-2.5 py-2 text-[11px] tabular-nums text-ink-soft">
                      {entry.established}
                    </td>
                    <td className="px-2.5 py-2">
                      <a
                        href={entry.publication.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-ink underline underline-offset-4 hover:text-accent"
                      >
                        Visit
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        <span className="sr-only">
                          {entry.displayName} official website
                        </span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-1.5 text-[10px] text-muted sm:hidden">
            Swipe horizontally to see all columns.
          </p>
        </div>
      </section>

      {/* Individual newspaper details */}
      <section
        className={cn(sectionClass, 'bg-paper')}
        aria-labelledby="newspapers-heading"
      >
        <div className="shell">
          <SectionHeading
            id="newspapers-heading"
            title="The ten newspapers, one by one"
            description="Publication details, coverage areas and direct links to official sources."
          />

          <DataNote />

          <div className="mt-4 divide-y divide-line border-y border-line">
            {topNewspapers.map((entry) => (
              <NewspaperEntry
                key={entry.publicationId}
                entry={entry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Language comparison */}
      <section
        className={cn(sectionClass, 'bg-surface')}
        aria-labelledby="language-heading"
      >
        <div className="shell">
          <SectionHeading
            id="language-heading"
            title="Bangla and English newspapers compared"
            description="A brief look at the two main publication languages represented in this selection."
          />

          <p className={cn(bodyClass, 'mt-3 max-w-3xl')}>
            Nine of the ten papers here publish in Bangla and one publishes in
            English. Bengali titles make up a larger share of the national
            newspaper market, while English publications serve a smaller but
            influential readership. Both groups contribute to Bangladesh's
            press industry.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-paper p-3.5">
              <h3 className="text-[13px] font-semibold text-ink">
                Bangla newspapers
              </h3>
              <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
                Published in Bengali for readers across Bangladesh, with
                national and regional reporting.
              </p>
              <Link
                to="/bangla-newspapers"
                className="group mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-ink hover:text-accent"
              >
                Browse Bangla newspapers
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="rounded-lg border border-line bg-paper p-3.5">
              <h3 className="text-[13px] font-semibold text-ink">
                English newspapers
              </h3>
              <p className="mt-1.5 text-[11.5px] leading-5 text-muted">
                English-language publications covering national affairs,
                business, research, opinion and international topics.
              </p>
              <Link
                to="/english-newspapers"
                className="group mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-ink hover:text-accent"
              >
                Browse English newspapers
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <h3 className={labelClass}>What changes between the two</h3>
            <ul className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {comparisonFactors.map((factor) => (
                <li key={factor.title}>
                  <p className="text-[11.5px] font-medium text-ink">
                    {factor.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-5 text-muted">
                    {factor.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section
        className={cn(sectionClass, 'bg-paper')}
        aria-labelledby="methodology-heading"
      >
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div>
              <h2 id="methodology-heading" className={headingClass}>
                How this list was compiled
              </h2>

              <div className={cn(bodyClass, 'mt-3 space-y-2.5')}>
                <p>
                  We started with national dailies listed in the{' '}
                  <Link to="/bangla-newspapers" className={internalLinkClass}>
                    Bangla newspaper directory
                  </Link>{' '}
                  and the{' '}
                  <Link to="/english-newspapers" className={internalLinkClass}>
                    English newspaper directory
                  </Link>
                  , then selected titles whose founding date, publisher or
                  owning group and official website could be confirmed.
                </p>

                <p>
                  The selection considers publication history, national
                  reporting, available sections, digital accessibility and
                  public discussion of the Bangladeshi press. No single factor
                  determines a position.
                </p>

                <p>
                  Circulation and readership figures are excluded because
                  available figures are publisher-declared or collected at
                  different times. This list is a starting point for choosing
                  a newspaper, not a definitive league table.
                </p>
              </div>
            </div>

            <div>
              <h3 className={labelClass}>What the selection considers</h3>
              <ul className="mt-2 divide-y divide-line border-y border-line">
                {rankingFactors.map((factor) => (
                  <li key={factor.title} className="py-2">
                    <p className="text-[11.5px] font-medium text-ink">
                      {factor.title}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-5 text-muted">
                      {factor.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-5 rounded-md border-l-2 border-accent/50 bg-surface px-3 py-2.5 text-[11px] leading-5 text-ink-soft">
            <strong className="text-ink">
              This is not an official ranking.
            </strong>{' '}
            No government body or independent auditor publishes a complete,
            current readership table for Bangladeshi newspapers. Positions
            reflect documented facts and editorial judgement, not verified
            circulation, advertising rates or editorial quality.
          </p>
        </div>
      </section>

      {/* Choosing a newspaper */}
      <section
        className={cn(sectionClass, 'bg-paper')}
        aria-labelledby="choosing-heading"
      >
        <div className="shell grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <div>
            <h2 id="choosing-heading" className={headingClass}>
              How to choose a newspaper in Bangladesh
            </h2>
            <p className="mt-2 max-w-md text-xs leading-5 text-muted">
              Five practical checks to help find a newspaper that matches
              the news you read.
            </p>
          </div>

          <ol className="grid gap-3 sm:grid-cols-2">
            {choosingFactors.map((factor, index) => (
              <li key={factor.title} className="flex gap-2.5">
                <span
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-surface text-[9px] font-semibold tabular-nums text-ink-soft"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[11.5px] font-medium text-ink">
                    {factor.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-5 text-muted">
                    {factor.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section
        className={cn(sectionClass, 'bg-surface')}
        aria-labelledby="top-newspapers-faq-heading"
      >
        <div className="shell grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:gap-10">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Common questions
            </p>
            <h2
              id="top-newspapers-faq-heading"
              className={cn(headingClass, 'mt-2')}
            >
              Questions about the top 10 list
            </h2>
            <p className="mt-2 max-w-md text-xs leading-5 text-muted">
              Answers about the selection and its limitations. Have a
              correction? Visit our{' '}
              <Link to="/contact" className={internalLinkClass}>
                contact page
              </Link>
              .
            </p>
          </div>

          <div className="border-t border-line">
            {topNewspaperFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-line"
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3 text-xs font-medium leading-5 text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span
                    className="shrink-0 text-base leading-5 text-muted transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-3 pr-6 text-[11.5px] leading-5 text-ink-soft/90">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related directory links */}
      <section className="bg-paper py-7 sm:py-9" aria-labelledby="explore-heading">
        <div className="shell">
          <h2 id="explore-heading" className={labelClass}>
            Keep exploring the directory
          </h2>

          <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
            {exploreLinks.map((link) => (
              <li key={link.to} className="border-b border-line">
                <Link
                  to={link.to}
                  className="group flex items-center justify-between gap-3 py-2.5"
                >
                  <span className="min-w-0">
                    <span className="block text-[11.5px] font-medium text-ink transition-colors group-hover:text-accent">
                      {link.label}
                    </span>
                    <span className="mt-0.5 block text-[10.5px] leading-4 text-muted">
                      {link.description}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-4 max-w-3xl text-[10.5px] leading-5 text-muted">
            Facts on this page were checked on{' '}
            {formatVerifiedDate(TOP_NEWSPAPERS_LAST_VERIFIED)} against
            publisher websites and public reference entries. Newspaper names,
            logos and trademarks belong to their respective publishers. This
            independent guide is not affiliated with any newspaper. Report
            outdated information through the contact page.
          </p>
        </div>
      </section>
    </>
  )
}

export function TopEnglishNewspapers() {
  return (
    <>
      <PageHeader
        title="Top 10 English Newspapers in Bangladesh (2026)"
        description="Explore ten notable English newspapers in Bangladesh, with official websites, founding years and e-paper availability where verified."
        breadcrumbLabel="Top 10 English newspapers"
        count={topEnglishNewspaperEntries.length}
        countLabel="English newspapers"
        meta={`Last verified: ${formatVerifiedDate(TOP_ENGLISH_NEWSPAPERS_LAST_VERIFIED)} · Curated list, not a ranking`}
      />

      <section
        className="border-b border-line bg-surface py-5 sm:py-7"
        aria-labelledby="top-english-list-heading"
      >
        <div className="shell">
          <SectionHeading
            id="top-english-list-heading"
            title="Top 10 English newspaper names in Bangladesh"
            description="A quick directory of English-language newspapers and their official links."
            action={
              <span className="shrink-0 rounded-full border border-line bg-paper px-2.5 py-1 text-[10px] font-medium text-ink-soft">
                {topEnglishNewspaperEntries.length} titles
              </span>
            }
          />

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
            {topEnglishNewspaperEntries.map((entry, index) => {
              const { publication } = entry

              return (
                <article
                  key={entry.id}
                  className="group relative flex min-h-[190px] flex-col overflow-hidden rounded-lg border border-line bg-paper p-3 transition-colors hover:border-line-strong"
                  aria-labelledby={`top-english-${entry.id}`}
                >
                  <a
                    href={publication.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${publication.name} — Official website`}
                    aria-label={`${publication.name} official website (opens in a new tab)`}
                    className="absolute inset-0 z-0 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                  />

                  <PublicationLogo
                    publication={publication}
                    className="pointer-events-none relative z-[1] h-[54px] w-full rounded-md"
                    imageClassName="p-2"
                  />

                  <div className="pointer-events-none relative z-[1] mt-2.5 flex items-start justify-between gap-2">
                    <h3
                      id={`top-english-${entry.id}`}
                      className="min-w-0 text-xs font-semibold leading-5 text-ink"
                    >
                      <span className="mr-1 text-muted">
                        #{index + 1}
                      </span>
                      {publication.name}
                    </h3>
                    <span className="shrink-0 rounded border border-line bg-surface px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.08em] text-muted">
                      English
                    </span>
                  </div>

                  <p className="pointer-events-none relative z-[1] mt-1.5 line-clamp-2 text-[10.5px] leading-[1.6] text-ink-soft">
                    {entry.note}
                  </p>

                  <div className="pointer-events-none relative z-[1] mt-auto pt-2.5">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line pt-2">
                      <span className="text-[9.5px] text-muted">
                        Founded:{' '}
                        <strong className="font-medium text-ink-soft">
                          {entry.founded || 'Not listed'}
                        </strong>
                      </span>
                      <span className="text-[9.5px] text-muted">
                        E-paper:{' '}
                        <strong className="font-medium text-ink-soft">
                          {entry.epaperUrl ? 'Available' : 'Check site'}
                        </strong>
                      </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          externalLinkClass,
                          'text-[10px] font-semibold',
                        )}
                      >
                        Official website
                        <ArrowUpRight
                          className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>

                      {entry.epaperUrl && (
                        <a
                          href={entry.epaperUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) => event.stopPropagation()}
                          className="pointer-events-auto relative z-[2] text-[10px] font-medium text-muted underline underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                        >
                          E-paper
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* English newspaper FAQ */}
      <section
        className={cn(sectionClass, 'bg-paper')}
        aria-labelledby="top-english-faq-heading"
      >
        <div className="shell grid gap-5 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10">
          <div>
            <h2 id="top-english-faq-heading" className={headingClass}>
              English newspaper questions
            </h2>
            <p className="mt-2 text-xs leading-5 text-muted">
              Answers for readers looking for English newspaper names,
              daily publications and newspaper lists in Bangladesh.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {topEnglishNewspaperFaqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3 text-xs font-medium leading-5 text-ink hover:text-accent [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-base leading-5 text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-3 pr-6 text-[11.5px] leading-5 text-ink-soft/90">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related English newspaper pages */}
      <section className="bg-surface py-7 sm:py-9" aria-labelledby="top-english-explore-heading">
        <div className="shell">
          <h2 id="top-english-explore-heading" className={headingClass}>
            More English newspaper lists
          </h2>

          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                to: '/english-newspapers',
                label: 'All English newspapers in Bangladesh',
                description: 'The complete English-language directory.',
              },
              {
                to: '/daily-newspapers',
                label: 'Bangladesh daily newspaper list',
                description: 'Daily Bangla and English publications.',
              },
              {
                to: '/top-newspapers-in-bangladesh',
                label: 'Top 10 newspapers in Bangladesh',
                description: 'The broader newspaper selection.',
              },
              {
                to: '/e-paper',
                label: 'Bangladeshi e-papers',
                description: 'Digital editions and official links.',
              },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group rounded-lg border border-line bg-paper p-3 transition-colors hover:border-line-strong"
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold leading-5 text-ink transition-colors group-hover:text-accent">
                    {link.label}
                  </span>
                  <ArrowRight
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-1 block text-[10.5px] leading-4 text-muted">
                  {link.description}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
