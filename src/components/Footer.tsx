import {
  CV_DOWNLOAD_FILENAME,
  CV_PDF_PATH,
  PROFILE,
} from '../data/profile';

interface FooterProps {
  onOpenCvPreview: () => void;
}

export function Footer({onOpenCvPreview}: FooterProps) {
  return (
    <footer className="border-t border-hairline bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between md:px-10">
        <p>
          <span className="font-medium text-navy">{PROFILE.name}</span>
          <span className="mx-2 text-hairline-strong" aria-hidden="true">
            ·
          </span>
          <span>{PROFILE.location}</span>
          <span className="mx-2 text-hairline-strong" aria-hidden="true">
            ·
          </span>
          <span>© 2026</span>
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={onOpenCvPreview}
            className="hover:text-navy hover:underline underline-offset-4 transition-colors"
          >
            Preview CV
          </button>
          <a
            href={CV_PDF_PATH}
            download={CV_DOWNLOAD_FILENAME}
            className="hover:text-navy hover:underline underline-offset-4 transition-colors"
          >
            Download CV
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-navy hover:underline underline-offset-4 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-navy hover:underline underline-offset-4 transition-colors"
          >
            Email
          </a>
          <a
            href="#top"
            className="hover:text-navy hover:underline underline-offset-4 transition-colors"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
