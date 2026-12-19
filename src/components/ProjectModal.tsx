import {useEffect, useState} from 'react';
import {ArrowUpRight, Download, X} from 'lucide-react';
import type {ProjectItem} from '../data/profile';
import {downloadSampleCsv} from '../utils/downloadCsv';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({project, onClose}: ProjectModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!project) return;
    setDownloaded(false);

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
  }, [project, onClose]);

  if (!project) return null;

  const handleDownload = () => {
    if (!project.csvKey) return;
    downloadSampleCsv(project.csvKey);
    setDownloaded(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-hairline bg-surface shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-medium text-ink-muted">
              <span className="font-mono tabular-nums">{project.index}</span>
              <span className="mx-1.5 text-hairline-strong" aria-hidden="true">
                ·
              </span>
              <span>{project.categoryLabel}</span>
              <span className="mx-1.5 text-hairline-strong" aria-hidden="true">
                ·
              </span>
              <span>{project.context}</span>
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-serif text-2xl font-semibold tracking-tight text-navy"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-ink-secondary transition-colors hover:bg-canvas hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
              Objective
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {project.caseStudy.objective}
            </p>
          </div>

          <div className="border-t border-hairline pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
              Process &amp; Controls
            </h4>
            <ol className="mt-3 space-y-2.5">
              {project.caseStudy.approach.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-3 text-sm leading-relaxed text-ink-secondary"
                >
                  <span className="font-mono text-xs font-medium text-ink-muted tabular-nums pt-0.5 shrink-0">
                    0{index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-hairline pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
              Deliverables
            </h4>
            <ul className="mt-2.5 space-y-2 text-sm text-ink-secondary">
              {project.caseStudy.deliverables.map((deliverable) => (
                <li key={deliverable} className="leading-relaxed">
                  {deliverable}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-hairline pt-5">
            <h4 className="text-xs font-semibold tracking-wide text-ink-muted">
              Outcome &amp; Tools
            </h4>
            <p className="mt-2 text-sm font-medium text-navy">
              {project.outcome}
            </p>
            <p className="mt-1.5 text-xs text-ink-muted">
              {project.tags.join(' · ')}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-hairline-strong bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Close
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {project.csvKey ? (
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-navy px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-navy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {downloaded ? 'Template Downloaded' : 'Download Sample CSV'}
              </button>
            ) : project.externalLink ? (
              <a
                href={project.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-navy px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-navy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {project.externalLink.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
