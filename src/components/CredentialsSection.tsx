import {ArrowUpRight} from 'lucide-react';
import {CERTIFICATIONS} from '../data/profile';

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      className="border-y border-hairline bg-surface/60 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-ink-muted">
            Verified Credentials
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Certifications &amp; Training
          </h2>
        </div>

        <ul className="mt-10 divide-y divide-hairline border-y border-hairline">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.title}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                  {cert.date}
                </p>
                <p className="mt-1 text-xs text-ink-secondary">{cert.issuer}</p>
              </div>

              <div className="md:col-span-6">
                <h3 className="text-base font-semibold text-navy">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">{cert.detail}</p>
              </div>

              <div className="md:col-span-3 md:text-right">
                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-accent whitespace-nowrap shrink-0 transition-colors hover:text-navy hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    {cert.verifyLabel ?? 'Verify Credential'}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-xs text-ink-muted">Completed</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
