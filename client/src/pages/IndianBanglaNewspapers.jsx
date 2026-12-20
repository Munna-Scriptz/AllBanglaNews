import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import FaqList from '../components/ui/FaqList'
import PublicationLogo from '../components/newspaper/PublicationLogo'
import PageHeader from '../components/ui/PageHeader'
import {
  indianBanglaNewspaperFaqs,
  indianBanglaPublications,
} from '../data/banglaNewspapersWorldwide'
import {
  WORLDWIDE_LAST_VERIFIED,
  formatVerifiedDate,
} from '../data/siteInfo'

export default function IndianBanglaNewspapers() {
  return (
    <>
      <PageHeader
        title="Indian Bangla Newspapers"
        description="Browse Bengali-language newspapers published in India, with official website links for national dailies and regional titles. This focused list complements the worldwide directory and is checked against publisher websites."
        breadcrumbLabel="Indian Bangla newspapers"
        parent={{
          to: '/bangla-newspapers-worldwide',
          label: 'Worldwide',
        }}
        count={indianBanglaPublications.length}
        countLabel="Indian Bangla newspapers"
        meta={`Last verified: ${formatVerifiedDate(WORLDWIDE_LAST_VERIFIED)} · Official links only`}
      />

      <section
        className="border-b border-line bg-paper py-6 md:py-9"
        aria-labelledby="indian-bangla-list-heading"
      >
        <div className="shell">
          <h2
            id="indian-bangla-list-heading"
            className="text-[22px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[26px]"
          >
            Bengali newspapers in India
          </h2>
          <p className="mt-2 max-w-3xl text-[12.5px] leading-6 text-muted">
            These are Bengali-language papers published in India, not Bangladeshi
            editions. Each card opens the publisher&apos;s own site, where current
            news, archives and e-paper access are described.
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {indianBanglaPublications.map((item) => (
              <article
                key={item.id}
                className="group relative flex h-full min-h-[215px] flex-col overflow-hidden rounded-[10px] border border-line bg-surface p-3 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-lift"
              >
                <a
                  href={item.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} official website (opens in a new tab)`}
                  className="absolute inset-0 z-0 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ink"
                />
                <PublicationLogo
                  publication={item}
                  className="pointer-events-none relative z-[1] h-[62px] w-full rounded-[7px] bg-paper"
                  imageClassName="p-2"
                />
                <div className="pointer-events-none relative z-[1] mt-2.5 min-w-0">
                  <h3 className="text-[13px] font-semibold leading-[1.3] tracking-[-0.015em] text-ink sm:text-[14px]">
                    {item.name}
                  </h3>
                  {item.nativeName && (
                    <p lang="bn" className="mt-0.5 text-[11.5px] text-muted">
                      {item.nativeName}
                    </p>
                  )}
                  <p className="mt-2 line-clamp-2 text-[11.5px] leading-[1.6] text-ink-soft">
                    {item.description}
                  </p>
                </div>
                <div className="pointer-events-none relative z-[1] mt-auto pt-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-line/80 pt-2.5 text-[9px] font-medium text-muted">
                    <span>{item.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.type}</span>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-ink underline decoration-line-strong underline-offset-4 transition-colors group-hover:text-accent sm:text-[11px]">
                    Official website
                    <ArrowUpRight
                      className="h-3 w-3"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-b border-line bg-surface py-8 md:py-11"
        aria-labelledby="indian-bangla-about-heading"
      >
        <div className="shell grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              About this list
            </p>
            <h2
              id="indian-bangla-about-heading"
              className="mt-3 text-[22px] font-semibold leading-[1.18] tracking-[-0.035em] text-ink sm:text-[26px]"
            >
              About Indian Bangla newspapers
            </h2>
            <div className="mt-3 space-y-3 text-[12.5px] leading-6 text-ink-soft/90">
              <p>
                Bengali newspapers in India are published mainly in West Bengal,
                with national, state and regional editions. This list gathers the
                Indian titles already verified in the worldwide directory, from
                Kolkata dailies to a North Bengal regional paper.
              </p>
              <p lang="bn">
                ভারতের বাংলা পত্রিকাগুলোর অফিসিয়াল ওয়েবসাইটের লিংক এখানে একত্র
                করা হয়েছে। কোনো পত্রিকার ই-পেপার বা আর্কাইভের নিয়ম জানতে
                প্রকাশকের নিজস্ব সাইট দেখুন।
              </p>
            </div>
          </div>

          <aside className="rounded-[10px] border border-line bg-paper p-5">
            <h3 className="text-[13px] font-semibold text-ink">
              More Bangla sources
            </h3>
            <p className="mt-2 text-[12.5px] leading-6 text-ink-soft/90">
              For papers in Bangladesh, use the main Bangla newspaper list. For
              Bengali publications in the UK, USA, Canada and the UAE, browse the
              worldwide directory.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                to="/bangla-newspapers"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
              >
                Bangla newspaper list in Bangladesh
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/bangla-newspapers-worldwide"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
              >
                Bangla newspapers around the world
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <FaqList
        id="indian-bangla-faq-heading"
        title="Indian Bangla newspaper questions"
        description="Short answers about these verified Indian publications."
        faqs={indianBanglaNewspaperFaqs}
      />
    </>
  )
}
