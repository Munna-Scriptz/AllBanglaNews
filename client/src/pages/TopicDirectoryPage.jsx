import { ArrowRight, ArrowUpRight, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import PublicationLogo from '../components/newspaper/PublicationLogo'
import TopicNavigation from '../components/ui/TopicNavigation'
import { formatVerifiedDate } from '../data/siteInfo'
import { getTopicDirectory } from '../data/topicDirectories'

const internalLinkClass =
  'font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent'

function SourceCard({ entry }) {
  const { publication } = entry
  const isSection = entry.group === 'section'
  const linkLabel = isSection
    ? `Open ${entry.sectionLabel ?? entry.type.toLowerCase()}`
    : 'Official website'

  return (
    <article className="h-full">

      <a
        href={entry.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-labelledby={`source-${entry.id}`}
        className="group flex h-full flex-col rounded-xl border border-line bg-surface p-4 transition-all duration-200 hover:border-line-strong hover:bg-paper/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:p-5"
      >
        {/* Large centered logo */}
        <div className="flex h-[100px] w-full items-center justify-center rounded-lg border border-line bg-paper p-4">
          <PublicationLogo
            publication={publication}
            className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.04]"
          />
        </div>

        {/* Publication information */}
        <div className="mt-4">
          <h3
            id={`source-${entry.id}`}
            className="text-[15px] font-semibold leading-snug tracking-[-0.025em] text-ink transition-colors group-hover:text-accent"
          >
            {publication.name}
          </h3>

          {publication.banglaName && (
            <p lang="bn" className="mt-1 text-[12px] leading-5 text-muted">
              {publication.banglaName}
            </p>
          )}

          <span className="mt-2.5 inline-flex rounded-md border border-line bg-paper px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.09em] text-ink-soft">
            {entry.type}
          </span>
        </div>

        {/* Description */}
        {entry.note && (
          <p className="mt-3 line-clamp-2 text-[12.5px] leading-[1.75] text-ink-soft">
            {entry.note}
          </p>
        )}

        {/* Metadata */}
        <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-3">
          <div className="flex items-center gap-1.5">
            <dt className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
              Language
            </dt>
            <dd className="text-[11px] font-medium text-ink-soft">
              {entry.language}
            </dd>
          </div>

          {entry.sectionLabel && (
            <div className="flex items-center gap-1.5">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.1em] text-muted">
                Section
              </dt>
              <dd className="text-[11px] font-medium text-ink-soft">
                {entry.sectionLabel}
              </dd>
            </div>
          )}
        </dl>

        {/* Topics */}
        {entry.topics.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {entry.topics.slice(0, 4).map((topic) => (
              <li
                key={topic}
                className="rounded-md bg-paper px-2 py-1 text-[10px] font-medium text-muted"
              >
                {topic}
              </li>
            ))}
            {entry.topics.length > 4 && (
              <li className="px-1 py-1 text-[10px] font-medium text-muted">
                +{entry.topics.length - 4}
              </li>
            )}
          </ul>
        )}

        {/* Footer */}
        <div className="mt-auto mt-4 flex items-center justify-between gap-3 border-t border-line pt-3.5">
          <span className="text-[11px] font-semibold text-ink-soft transition-colors group-hover:text-accent">
            {linkLabel}
          </span>

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-all duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </span>

          <span className="sr-only">
            for {publication.name} (opens in a new tab)
          </span>
        </div>
      </a>

    </article>
  )
}

export default function TopicDirectoryPage({ directoryId }) {
  const directory = getTopicDirectory(directoryId)

  if (!directory) return null

  const { specialists, sections, entries } = directory
  const publisherCount = entries.length
  const reviewedLabel = formatVerifiedDate(directory.lastReviewed)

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
                {directory.label}
              </li>
            </ol>
          </nav>

          <p className="eyebrow mt-6">
            <span className="eyebrow-dot" aria-hidden="true" />
            {directory.eyebrow}
          </p>

          <h1 className="mt-3 max-w-3xl text-[34px] font-semibold leading-[1.06] tracking-[-0.05em] text-ink sm:text-[42px] md:text-[48px]">
            {directory.heading}
          </h1>

          <p className="mt-4 max-w-3xl text-[13.5px] leading-[1.8] text-ink-soft/90 md:text-[14.5px] md:leading-7">
            {directory.intro}
          </p>

          {directory.notice && (
            <p className="mt-4 max-w-3xl rounded-[10px] border border-line bg-paper px-4 py-3 text-[12px] leading-6 text-ink-soft">
              {directory.notice}
            </p>
          )}

          <TopicNavigation activeId={directory.id} className="mt-6" />

          <p className="mt-4 text-[11px] font-medium text-muted">
            Reviewed {reviewedLabel} · {publisherCount} source links ·
            Publisher-owned pages, listed without ranking
          </p>
        </div>
      </header>

      <section
        className="border-b border-line bg-surface py-10 md:py-14"
        aria-labelledby="specialist-sources-heading"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="specialist-sources-heading"
                className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
              >
                {directory.specialistHeading}
              </h2>
              {specialists.length > 0 && (
                <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
                  {directory.specialistIntro}
                </p>
              )}
            </div>
            {specialists.length > 0 && (
              <span className="rounded-full border border-line-strong bg-paper px-3 py-1 text-[11px] font-medium text-ink-soft">
                {specialists.length} specialist{' '}
                {specialists.length === 1 ? 'source' : 'sources'}
              </span>
            )}
          </div>

          {specialists.length > 0 ? (
            <div className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {specialists.map((entry) => (
                <SourceCard key={entry.id} entry={entry} />
              ))}
            </div>
          ) : (
            <p className="mt-6 max-w-2xl rounded-[10px] border border-dashed border-line-strong bg-paper px-4 py-3 text-[12.5px] leading-6 text-ink-soft/90">
              {directory.specialistEmpty ?? directory.specialistIntro}
            </p>
          )}
        </div>
      </section>

      <section
        className="border-b border-line bg-paper py-10 md:py-14"
        aria-labelledby="section-sources-heading"
      >
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="section-sources-heading"
                className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
              >
                {directory.sectionHeading}
              </h2>
              <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
                {directory.sectionIntro}
              </p>
            </div>
            <span className="rounded-full border border-line-strong bg-surface px-3 py-1 text-[11px] font-medium text-ink-soft">
              {sections.length} {sections.length === 1 ? 'section' : 'sections'}
            </span>
          </div>

          <div className="mt-7 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {sections.map((entry) => (
              <SourceCard key={entry.id} entry={entry} />
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-b border-line bg-surface py-10 md:py-14"
        aria-labelledby="coverage-heading"
      >
        <div className="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <h2
              id="coverage-heading"
              className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
            >
              What this list covers
            </h2>
            <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
              Coverage notes describe the subjects the listed publishers present.
              They are a guide to the sections you will find, not a claim about
              article volume.
            </p>

            <dl className="mt-6 space-y-4">
              {directory.coverageNotes.map((note) => (
                <div key={note.title} className="border-t border-line pt-4">
                  <dt className="text-[13px] font-semibold text-ink">
                    {note.title}
                  </dt>
                  <dd className="mt-1 text-[12.5px] leading-6 text-ink-soft/90">
                    {note.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="rounded-[10px] border border-line bg-paper p-5">
            <h3 className="text-[13px] font-semibold text-ink">
              How to use this directory
            </h3>
            <ul className="mt-3 space-y-3 text-[12.5px] leading-6 text-ink-soft/90">
              <li>
                Start with a specialist source when you want focused coverage,
                then compare it with a publisher section for wider daily
                coverage.
              </li>
              <li>
                Choose the language you read most. Bangla and English entries are
                labelled on every card.
              </li>
              <li>
                Follow the publisher’s own link for the story itself. This site
                does not host or republish articles.
              </li>
              <li>
                Section addresses change. If a link no longer opens the expected
                page, report it through the{' '}
                <Link to="/contact" className={internalLinkClass}>
                  contact page
                </Link>
                .
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section
        className="border-b border-line bg-paper py-9 md:py-12"
        aria-labelledby="topic-criteria-heading"
      >
        <div className="shell">
          <h2
            id="topic-criteria-heading"
            className="text-[22px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[26px]"
          >
            How this list is curated
          </h2>
          <p className="mt-2 max-w-2xl text-[12.5px] leading-6 text-muted">
            Inclusion is based on a publisher-owned page that could be reviewed.
            Search demand shaped the wording of this page, not the selection or
            the order.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {directory.criteria.map((criterion) => (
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
        aria-labelledby="topic-faq-heading"
      >
        <div className="shell grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
          <div>
            <h2
              id="topic-faq-heading"
              className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
            >
              {directory.label} questions
            </h2>
            <p className="mt-2 text-[12.5px] leading-6 text-muted">
              Short answers about the publishers listed on this page.
            </p>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {directory.faqs.map((faq) => (
              <details key={faq.question} className="group py-3.5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[13px] font-medium text-ink transition-colors group-hover:text-accent">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="mt-0.5 text-[16px] leading-none text-muted transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-2xl pr-6 text-[12.5px] leading-6 text-ink-soft/90">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14" aria-labelledby="topic-explore-heading">
        <div className="shell">
          <h2
            id="topic-explore-heading"
            className="text-[22px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[26px]"
          >
            Explore more directories
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {directory.exploreLinks.map((link) => (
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
            . Publisher names and logos belong to their respective owners; a
            fallback tile is shown when no logo is available.
          </p>
        </div>
      </section>
    </>
  )
}
