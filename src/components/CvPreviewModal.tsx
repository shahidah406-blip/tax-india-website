import {useEffect} from 'react';
import {Download, ExternalLink, X} from 'lucide-react';
import {CV_DOWNLOAD_FILENAME, CV_PDF_PATH, PROFILE} from '../data/profile';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({open, onClose}: CvPreviewModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-hairline bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-6">
          <div>
            <h3
              id="cv-modal-title"
              className="font-serif text-lg font-semibold text-navy"
            >
              {PROFILE.name} — Curriculum Vitae
            </h3>
            <p className="text-xs text-ink-muted">December 2026 Edition · PDF</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CV_PDF_PATH}
              download={CV_DOWNLOAD_FILENAME}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-navy px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-navy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>
            <a
              href={CV_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-hairline-strong bg-surface px-3.5 py-2 text-xs font-medium text-navy whitespace-nowrap shrink-0 transition-colors hover:bg-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Open Tab
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink-secondary transition-colors hover:bg-canvas hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-canvas">
          <object
            data={CV_PDF_PATH}
            type="application/pdf"
            className="h-full w-full"
            aria-label="Shahid Ahmed CV PDF preview"
          >
            <div className="flex h-full flex-col items-center justify-center p-8 text-center">
              <p className="text-sm text-ink-secondary">
                Your browser cannot display the PDF inline.
              </p>
              <a
                href={CV_PDF_PATH}
                download={CV_DOWNLOAD_FILENAME}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-navy-hover"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV PDF
              </a>
            </div>
          </object>
        </div>
      </div>
    </div>
  );
}
