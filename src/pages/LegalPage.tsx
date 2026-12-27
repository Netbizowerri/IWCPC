import { Link } from 'react-router-dom';
import { INSTITUTE } from '../data/instituteData';

interface LegalPageProps {
  variant: 'privacy' | 'terms';
}

export function LegalPage({ variant }: LegalPageProps) {
  const isPrivacy = variant === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <main className="animate-page-enter">
      <section className="bg-gradient-to-br from-[#005591] via-[#0065A8] to-[#0E7AC4] py-14 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-[#E3F0FF]">
            {INSTITUTE.fullName}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
        <div className="glass-panel space-y-6 rounded-3xl p-7 text-[15px] leading-relaxed text-[#253A52] sm:p-10">
          {isPrivacy ? (
            <>
              <p>
                The Independent World Council of Pentecostal Communion (IWCPC)
                International Peace &amp; Development Research Institute respects
                your privacy. Information you voluntarily provide via email, phone,
                or inquiry forms is used strictly to respond to academic,
                membership, or partnership requests.
              </p>
              <p>
                Saved department bookmarks on this web application are stored
                locally inside your browser storage and are not transmitted to
                third-party advertising services.
              </p>
              <p>
                For privacy inquiries, contact our Lagos office directly at{' '}
                <a
                  href={`mailto:${INSTITUTE.contact.email}`}
                  className="font-semibold text-[#0065A8] underline"
                >
                  {INSTITUTE.contact.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to the digital portal of the Independent World Council of
                Pentecostal Communion (IWCPC) International Peace &amp; Development
                Research Institute. Content on this platform is provided for
                educational, informational, and institutional inquiry purposes.
              </p>
              <p>
                Official program admission, certification, and membership
                registration are subject to verification by the Office of the
                International General Secretary and relevant department directors.
              </p>
              <p>
                Questions regarding these terms may be sent to{' '}
                <a
                  href={`mailto:${INSTITUTE.contact.email}`}
                  className="font-semibold text-[#0065A8] underline"
                >
                  {INSTITUTE.contact.email}
                </a>{' '}
                or via telephone at{' '}
                <a
                  href={INSTITUTE.contact.phoneHref}
                  className="font-semibold tabular-nums text-[#0065A8] underline"
                >
                  {INSTITUTE.contact.phoneDisplay}
                </a>
                .
              </p>
            </>
          )}

          <div className="pt-4">
            <Link
              to="/"
              className="tactile inline-flex rounded-lg bg-[#0065A8] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#004E85]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
