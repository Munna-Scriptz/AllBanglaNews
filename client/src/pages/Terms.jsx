import { Link } from 'react-router'
import ContentPage from '../components/layout/ContentPage'

export default function Terms() {
  return (
    <ContentPage
      eyebrow="Terms & disclaimer"
      title="Terms and Disclaimer"
      intro="These terms explain how to use the All Bangla Newspapers directory and what its listings do and do not mean."
    >
      <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-ink">
        Use of this directory
      </h2>
      <p>
        All Bangla Newspapers is a finding aid that helps readers reach the
        official websites of newspapers and other media sources. It does not
        publish news, host articles or act as a publisher. Information here is
        for general reference and is not legal, medical, financial or other
        professional advice.
      </p>

      <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-ink">
        Listings and accuracy
      </h2>
      <p>
        Links and e-paper addresses are checked against publisher-owned pages
        where possible, but websites change. A listing is not a guarantee that
        a page will remain available or that its content is current. Please
        confirm time-sensitive details on the publisher&apos;s own website.
      </p>
      <p>
        Ordering in the directory and in curated guides is editorial. It is not
        a circulation figure, audience measurement, endorsement or ranking of
        editorial quality.
      </p>

      <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-ink">
        External websites and trademarks
      </h2>
      <p>
        Every publication card opens an external website in a new tab. All
        Bangla Newspapers is independent and is not affiliated with the
        publications listed. A link does not mean sponsorship or endorsement.
        External sites have their own terms and privacy practices, and this
        page does not govern them.
      </p>
      <p>
        Newspaper names, wordmarks and logos belong to their respective
        publishers. Reuse of that branding must follow the owner&apos;s rules.
        Please link to directory pages rather than republishing the full
        directory as your own.
      </p>

      <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-ink">
        Advertising
      </h2>
      <p>
        This site may display advertising served by Google AdSense and other
        third-party vendors. Those providers may use cookies and similar
        technologies as described in the{' '}
        <Link
          to="/privacy"
          className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
        >
          privacy policy
        </Link>
        .
      </p>

      <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-ink">
        Corrections
      </h2>
      <p>
        If a link is broken, a publication is missing or an e-paper address has
        changed, use the{' '}
        <Link
          to="/contact"
          className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
        >
          contact page
        </Link>
        . Include the publication name and the official URL you are reporting.
      </p>
    </ContentPage>
  )
}
