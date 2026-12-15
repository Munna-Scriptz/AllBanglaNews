import { ArrowUp, ArrowUpRight, CodeXml } from 'lucide-react'
import { Link } from 'react-router'
import { categories } from '../../data/publications'
import {
  browseCategories,
  getNavigationCount,
} from '../../data/navigation'
import { totalOutletCount } from '../../data/directoryStats'
import {
  SITE_GITHUB_URL,
  SITE_REPO_URL,
} from '../../seo/site'
import { topicDirectoryList } from '../../data/topicDirectories'
import Brand from '../ui/Brand'

const exploreLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Privacy', to: '/privacy' },
]

const topicLinks = topicDirectoryList.map((directory) => ({
  label: directory.label,
  to: directory.path,
}))

const topNewspaperLinks = [
  { label: 'Top 10 newspapers in Bangladesh', to: '/top-newspapers-in-bangladesh' },
  { label: 'Top 10 English newspapers in Bangladesh', to: '/top-english-newspapers-in-bangladesh' },
]

const categoryLinks = browseCategories
  .filter((category) => category.id !== 'all')
  .map((category) => ({
    label: category.label,
    to: category.path,
    count: getNavigationCount(category.id),
  }))

{/* ════════════════════ Footer Heading ════════════════════ */ }
const FooterHeading = ({ name, index }) => (
  <>
    <div className="flex items-center gap-2.5">
      <span className="h-4 w-[3px] rounded-full bg-accent" />

      <h2 className="text-[10px] font-bold uppercase tracking-[0.17em] text-white/80">
        {name}
      </h2>

      {index && (
        <span className="ml-auto font-mono text-[9px] tracking-wider text-white/30">
          {index}
        </span>
      )}
    </div>

    <div className="mt-3 h-px w-full bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
  </>
);


export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-ink text-white/65 mt-10">
      <div className="shell py-6 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_1fr_1.35fr] lg:gap-12">
          <div>
            <Brand tone="dark" />
            <p className="mt-5 max-w-xs text-[12.5px] leading-6 text-white/55">
              A calm, organised way to find Bangladesh&apos;s newspapers, local
              titles, radio stations, news portals, e-papers and broadcasters.
              No accounts, no noise — just the outlets.
            </p>
            <div className="mt-5 flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.13em] text-white/55">
              <span>{totalOutletCount} outlets</span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <span>{categories.length - 1} categories</span>
            </div>
          </div>

          <div>
            <FooterHeading name={"Explore"} index={"01"} />

            <ul className="mt-4 space-y-1">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="group flex items-center gap-1.5 text-[12.5px] text-white/60 transition-colors hover:text-white"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading name={"Directories"} index={"02"} />

            <ul className="mt-4 space-y-2.5">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="group flex items-center justify-between gap-4 text-[12.5px] text-white/60 transition-colors hover:text-white"
                  >
                    <span className="flex items-center gap-1.5">
                      <ArrowUpRight
                        size={13}
                        className="text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                      />
                      {link.label}
                    </span>
                    <span className="text-[10px] tabular-nums text-white/55">
                      {link.count}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading name={"About the directory"} index={"03"} />

            <p className="mt-4 text-[12.5px] leading-6 text-white/55">
              All Bangla Newspapers is an independent, reader-first directory
              of Bangladeshi media. It does not publish news and is not
              affiliated with the publications listed here.
            </p>
            <p className="mt-3 text-[11.5px] leading-5 text-white/55">
              All trademarks, names and logos belong to their respective
              publishers. Every card opens an external website in a new tab.
            </p>
          </div>
        </div>

        <div className="sm:mt-8 grid gap-8 sm:border-t border-white/10 pt-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1.5fr_1fr_1.35fr]">
          <div className="min-w-0">
            <FooterHeading name={"Topic directories"} index={"04"} />

            <ul className="mt-4 space-y-2">
              {topicLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group flex items-center gap-1.5 text-[12.5px] text-white/60 transition-colors hover:text-white"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <FooterHeading name={"Top newspapers"} index={"05"} />

            <ul className="mt-4 space-y-2">
              {topNewspaperLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group flex items-center gap-1.5 text-[12.5px] text-white/60 transition-colors hover:text-white"
                  >
                    <ArrowUpRight
                      size={13}
                      className="text-white/35 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <p className="text-[11px] leading-5 text-white/55">
              © {year} All Bangla Newspapers. Built for readers in Bangladesh.
            </p>

            <div
              {...{ "google-favorites-btn": "" }}
              data-theme="dark"
              data-label="source"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:justify-end">
            <a
              href={SITE_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View the All Bangla Newspapers source code on GitHub"
              className="flex items-center gap-1 text-[11px] text-white/60 transition-colors duration-300 hover:text-white"
            >
              <CodeXml size={14} className="opacity-70" />
              <span>Source code</span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>
            <a
              href={SITE_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Munna-Scriptz on GitHub"
              className="flex items-center gap-1 text-[11px] text-white/60 transition-colors duration-300 hover:text-white"
            >
              <CodeXml size={14} className="opacity-70" />
              <span>
                Developed by{' '}
                <span className="underline decoration-neutral-800 underline-offset-4 transition-colors hover:decoration-neutral-500">
                  Munna-Scriptz
                </span>
              </span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2 text-[11px] font-medium text-white/55 transition-colors duration-200 hover:text-white"
            >
              Back to top

              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-accent-dark/50 bg-accent-dark/40 text-white/60 transition-all duration-200 group-hover:-translate-y-1 group-hover:border-accent-dark/60 group-hover:bg-accent group-hover:text-white">
                <ArrowUp
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
