import {COMPETENCIES} from '../data/profile';

export function CompetenciesSection() {
  return (
    <section
      id="competencies"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:px-10 md:py-20"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-wide text-ink-muted">
          Technical Capabilities
        </p>
        <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Core Competencies
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-hairline pt-10 md:grid-cols-2 lg:grid-cols-3">
        {COMPETENCIES.map((group) => (
          <div key={group.index} className="flex flex-col">
            <h3 className="text-base font-semibold text-navy">
              <span className="mr-2 font-mono text-xs font-medium text-ink-muted tabular-nums">
                {group.index}.
              </span>
              {group.title}
            </h3>
            <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-sm text-ink-secondary">
              {group.items.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
