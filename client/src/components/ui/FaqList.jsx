import { Link } from 'react-router'

/**
 * Shared FAQ block for directory and editorial pages. Each item can include a
 * `lang` value for Bangla questions and an optional internal `link`.
 */
export default function FaqList({ id, title, description, faqs }) {
  if (!faqs?.length) return null

  return (
    <section className="border-b border-line bg-surface py-10 md:py-14" aria-labelledby={id}>
      <div className="shell grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
        <div>
          <h2
            id={id}
            className="text-[24px] font-semibold leading-[1.15] tracking-[-0.04em] text-ink sm:text-[28px]"
          >
            {title}
          </h2>
          {description && (
            <p className="mt-2 text-[12.5px] leading-6 text-muted">
              {description}
            </p>
          )}
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((faq) => (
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
                {faq.answer}{' '}
                {faq.link && (
                  <Link
                    to={faq.link.to}
                    className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
                  >
                    {faq.link.label}
                  </Link>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
