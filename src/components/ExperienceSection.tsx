import {useState} from 'react';
import {EXPERIENCE, type ExperienceCategory} from '../data/profile';

const FILTER_OPTIONS: {id: ExperienceCategory; label: string}[] = [
  {id: 'all', label: 'All Roles'},
  {id: 'accounting', label: 'Accounting & Finance'},
  {id: 'teaching', label: 'Teaching'},
  {id: 'retail', label: 'Retail Operations'},
];

export function ExperienceSection() {
  const [filter, setFilter] = useState<ExperienceCategory>('all');

  const filteredRoles =
    filter === 'all'
      ? EXPERIENCE
      : EXPERIENCE.filter((item) => item.category === filter);

  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:px-10 md:py-20"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-ink-muted">
            Career History
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Professional Experience
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter experience by field"
          className="inline-flex flex-wrap items-center gap-1 rounded-md border border-hairline bg-surface p-1"
        >
          {FILTER_OPTIONS.map((option) => {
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

      <div className="mt-12 divide-y divide-hairline border-t border-b border-hairline">
        {filteredRoles.map((item) => (
          <article
            key={item.id}
            className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
                {item.period}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-navy">
                {item.role}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                <span>{item.organization}</span>
                <span className="mx-1.5 text-hairline-strong" aria-hidden="true">
                  ·
                </span>
                <span>{item.location}</span>
                {item.employmentNote ? (
                  <>
                    <span
                      className="mx-1.5 text-hairline-strong"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span>{item.employmentNote}</span>
                  </>
                ) : null}
              </p>
            </div>

            <div className="lg:col-span-8">
              <ul className="space-y-4">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight.area}
                    className="text-sm leading-relaxed text-ink-secondary"
                  >
                    <span className="font-semibold text-ink">
                      {highlight.area}:{' '}
                    </span>
                    {highlight.detail}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
