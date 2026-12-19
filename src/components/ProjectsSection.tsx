import {useState} from 'react';
import {ArrowUpRight, Download, FileSpreadsheet} from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/profile';
import {downloadSampleCsv} from '../utils/downloadCsv';

const PROJECT_FILTERS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Projects'},
  {id: 'accounting', label: 'Accounting & Audit'},
  {id: 'compliance', label: 'Tax & Compliance'},
  {id: 'payroll', label: 'Payroll & Inventory'},
  {id: 'ai', label: 'AI & Automation'},
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({onSelectProject}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const handleDownload = (project: ProjectItem) => {
    if (!project.csvKey) return;
    downloadSampleCsv(project.csvKey);
    setDownloadedId(project.id);
    window.setTimeout(() => {
      setDownloadedId((current) => (current === project.id ? null : current));
    }, 2400);
  };

  return (
    <section
      id="projects"
      className="border-y border-hairline bg-surface/60 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-ink-muted">
              Selected Work &amp; Templates
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Projects Portfolio
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Representative accounting frameworks, reconciliation workbooks, and
              compliance trackers developed across healthcare, hospitality, and
              continuous AI study. Sample downloads contain anonymised structure
              only.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter portfolio projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-md border border-hairline bg-surface p-1 self-start lg:self-auto"
          >
            {PROJECT_FILTERS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFilter(option.id)}
                  className={`min-h-[36px] rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    active
                      ? 'bg-navy text-white'
                      : 'text-ink-secondary hover:bg-canvas hover:text-navy'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-lg border border-hairline bg-surface p-6 transition-colors duration-150 hover:border-hairline-strong"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 text-xs text-ink-muted">
                  <span className="font-mono font-medium tabular-nums">
                    {project.index}
                  </span>
                  <span>{project.categoryLabel}</span>
                </div>

                <h3 className="mt-4 text-lg font-semibold leading-snug text-navy">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-1.5 text-xs text-ink-muted">{project.context}</p>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {project.description}
                </p>

                {/* Unboxed technology/tool metadata tags */}
                <p className="mt-5 text-xs font-medium text-ink-muted leading-relaxed">
                  {project.tags.map((tag, idx) => (
                    <span key={tag}>
                      {idx > 0 && (
                        <span
                          className="mx-1.5 text-hairline-strong"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                      )}
                      <span>{tag}</span>
                    </span>
                  ))}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-navy whitespace-nowrap shrink-0 transition-colors hover:text-accent hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  Case Study
                </button>

                {project.csvKey ? (
                  <button
                    type="button"
                    onClick={() => handleDownload(project)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-accent whitespace-nowrap shrink-0 transition-colors hover:text-navy hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {downloadedId === project.id ? 'Downloaded' : 'Sample CSV'}
                  </button>
                ) : project.externalLink ? (
                  <a
                    href={project.externalLink.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-accent whitespace-nowrap shrink-0 transition-colors hover:text-navy hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                  >
                    {project.externalLink.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
