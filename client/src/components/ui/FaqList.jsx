import { Link } from 'react-router'

/**
 * Shared FAQ block for directory and editorial pages. Each item can include a
 * `lang` value for Bangla questions and an optional internal `link`.
 */
export default function FaqList({ id, title, description, faqs }) {
  if (!faqs?.length) return null

  return (

    <section
      className="border-b border-line bg-surface py-6"
      aria-labelledby={id}
    >
      <div className="shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

        {/* Section heading */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2
            id={id}
            className=" text-[22px] font-semibold leading-[1.12] tracking-[-0.045em] text-ink sm:text-[26px]"
          >
            {title}
          </h2>

          {description && (
            <p className="mt-2 text-[12.5px] leading-[1.85] text-muted">
              {description}
            </p>
          )}
        </div>

        {/* FAQ items */}
        <div className="space-y-2">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group overflow-hidden rounded-xl border border-line bg-paper transition-colors duration-200 open:border-accent/30 open:bg-accent/[0.025] hover:border-accent/30"
            >
              <summary
                className="flex cursor-pointer list-none items-center gap-4 px-4 py-[14px] outline-none [&::-webkit-details-marker]:hidden"
              >
                <span
                  lang={faq.lang}
                  className="flex-1 text-[12.5px] font-semibold leading-[1.6] text-ink transition-colors group-hover:text-accent group-open:text-accent sm:text-[13.5px]"
                >
                  {faq.question}
                </span>

                <span
                  aria-hidden="true"
                  className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-all duration-200 group-hover:border-accent/40 group-open:border-accent/30 group-open:bg-accent group-open:text-white"
                >
                  <span className="relative block size-3">
                    <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-current" />
                    <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-current transition-transform duration-200 group-open:scale-y-0" />
                  </span>
                </span>
              </summary>

              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-200 group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <div className="border-l-2 border-accent/75 pb-5 pl-4 pr-4 ">
                    <p
                      lang={faq.lang}
                      className="max-w-2xl text-[12px] leading-[1.9] text-ink-soft/90 sm:text-[13px]"
                    >
                      {faq.answer}{' '}
                      {faq.link && (
                        <Link
                          to={faq.link.to}
                          className="font-semibold text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                        >
                          {faq.link.label}
                        </Link>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>

  )
}
