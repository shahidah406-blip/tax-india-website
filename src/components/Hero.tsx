import {useState} from 'react';
import {ArrowUpRight, Download, FileText} from 'lucide-react';
import portraitSrc from '../assets/images/shahid_portrait.jpg';
import {
  CV_DOWNLOAD_FILENAME,
  CV_PDF_PATH,
  KEY_METRICS,
  PROFILE,
} from '../data/profile';

interface HeroProps {
  onOpenCvPreview: () => void;
}

export function Hero({onOpenCvPreview}: HeroProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:px-10 md:pt-16 md:pb-20">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left typographic column */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-wide text-ink-muted">
              <span>{PROFILE.title}</span>
              <span className="mx-2 text-hairline-strong" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.location}</span>
              <span className="mx-2 text-hairline-strong" aria-hidden="true">
                ·
              </span>
              <span className="text-navy">{PROFILE.availability}</span>
            </p>

            <h1
              className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-navy sm:text-5xl lg:text-[3.35rem]"
              style={{textWrap: 'balance'}}
            >
              Accurate financial reporting, audit-ready ledgers, and reliable payroll.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary">
              {PROFILE.summary}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
            <a
              href={CV_PDF_PATH}
              download={CV_DOWNLOAD_FILENAME}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-navy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>

            <button
              type="button"
              onClick={onOpenCvPreview}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-hairline-strong bg-surface px-5 py-2.5 text-sm font-medium text-navy whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-navy hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Preview CV
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-accent whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-navy hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              LinkedIn
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right framed portrait dossier */}
        <div className="flex lg:col-span-5 lg:justify-end">
          <aside className="flex w-full max-w-sm flex-col justify-between rounded-lg border border-hairline bg-surface p-6">
            <div className="flex justify-center">
              <div className="aspect-[3/4] w-full max-w-[240px] overflow-hidden rounded-md bg-canvas">
                {!imageError ? (
                  <img
                    src={portraitSrc}
                    alt="Portrait of Shahid Ahmed, Accountant and Accounts Executive"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-navy px-4 text-center text-white">
                    <span className="font-serif text-4xl font-semibold">SA</span>
                    <span className="mt-2 text-xs text-slate-300">{PROFILE.name}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 border-t border-hairline pt-4">
              <div className="flex items-baseline justify-between gap-4 text-xs">
                <span className="text-ink-muted">Location</span>
                <span className="font-medium text-ink">{PROFILE.location}</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-4 text-xs">
                <span className="text-ink-muted">Focus</span>
                <span className="font-medium text-ink">India &amp; Gulf Roles</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between gap-4 text-xs">
                <span className="text-ink-muted">Email</span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="truncate font-medium text-accent hover:underline"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Full-width proof metrics strip */}
      <div className="mt-14 border-y border-hairline py-8">
        <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {KEY_METRICS.map((metric) => (
            <div key={metric.value}>
              <dt className="font-serif text-2xl font-semibold tracking-tight text-navy tabular-nums sm:text-[1.75rem]">
                {metric.value}
              </dt>
              <dd className="mt-1.5 text-sm leading-snug text-ink-secondary">
                {metric.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
