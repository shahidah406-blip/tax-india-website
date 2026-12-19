import {useState, type FormEvent} from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import {
  CV_DOWNLOAD_FILENAME,
  CV_PDF_PATH,
  EDUCATION,
  LANGUAGES,
  PERSONAL_MILESTONES,
  PROFILE,
} from '../data/profile';

export function EducationContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [draftOpened, setDraftOpened] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setDraftOpened(false);

    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormError('Please enter your name, email address, and message.');
      return;
    }

    const emailSubject = encodeURIComponent(
      subject.trim() || `Inquiry from ${senderName.trim()}`,
    );
    const emailBody = encodeURIComponent(
      `${message.trim()}\n\n—\n${senderName.trim()}\n${senderEmail.trim()}`,
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${emailSubject}&body=${emailBody}`;
    setDraftOpened(true);
  };

  return (
    <section
      id="education"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:px-10 md:py-20"
    >
      {/* Personal Journey & Milestones */}
      <div className="mb-16 border-b border-hairline pb-14">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-ink-muted">
            Personal Story
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Life Milestones
          </h2>
        </div>

        <ol className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {PERSONAL_MILESTONES.map((milestone) => (
            <li key={milestone.year} className="border-t border-hairline-strong pt-4">
              <p className="font-mono text-sm font-medium text-navy tabular-nums">
                {milestone.year}
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">
                {milestone.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {milestone.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Left: Education & Languages */}
        <div className="lg:col-span-5">
          <div>
            <p className="text-xs font-medium tracking-wide text-ink-muted">
              Academic Background
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy">
              Education
            </h2>

            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {EDUCATION.map((item) => (
                <li key={item.degree} className="py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base font-semibold text-navy">
                      {item.degree}
                    </h3>
                    <span className="font-mono text-xs font-medium text-ink-muted tabular-nums shrink-0">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-ink-secondary">
                    <span>{item.institution}</span>
                    <span
                      className="mx-1.5 text-hairline-strong"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span>{item.location}</span>
                    {item.score ? (
                      <>
                        <span
                          className="mx-1.5 text-hairline-strong"
                          aria-hidden="true"
                        >
                          ·
                        </span>
                        <span className="font-mono text-xs text-ink tabular-nums">
                          {item.score}
                        </span>
                      </>
                    ) : null}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-semibold text-navy">Languages</h3>
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-hairline pt-5">
              {LANGUAGES.map((lang) => (
                <div key={lang.name}>
                  <dt className="text-sm font-medium text-ink">{lang.name}</dt>
                  <dd className="text-xs text-ink-muted">{lang.proficiency}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right: Contact & Inquiry */}
        <div id="contact" className="scroll-mt-24 lg:col-span-7">
          <div className="rounded-lg border border-hairline bg-surface p-6 sm:p-8">
            <p className="text-xs font-medium tracking-wide text-ink-muted">
              Available Immediately
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-navy">
              Get in Touch
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Open to full-time Accountant and Accounts Executive roles across
              India and the Gulf. Reach out directly by email, phone, or
              LinkedIn.
            </p>

            {/* Direct contact rows */}
            <div className="mt-6 divide-y divide-hairline border-y border-hairline">
              <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex min-h-[36px] items-center gap-2.5 text-sm font-medium text-navy hover:text-accent hover:underline underline-offset-4"
                >
                  <Mail className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 px-2.5 text-xs font-medium text-ink-secondary hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                <a
                  href={PROFILE.phoneHref}
                  className="inline-flex min-h-[36px] items-center gap-2.5 font-mono text-sm font-medium text-navy tabular-nums hover:text-accent hover:underline underline-offset-4"
                >
                  <Phone className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                  {PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex min-h-[36px] items-center gap-1.5 px-2.5 text-xs font-medium text-ink-secondary hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-accent hover:text-navy hover:underline underline-offset-4"
                >
                  {PROFILE.linkedinLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CV_PDF_PATH}
                  download={CV_DOWNLOAD_FILENAME}
                  className="inline-flex min-h-[36px] items-center gap-1.5 px-2.5 text-xs font-semibold text-navy hover:text-accent hover:underline underline-offset-4"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download CV
                </a>
              </div>
            </div>

            {/* Email draft form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-ink-secondary"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-md border border-hairline-strong bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-navy focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-ink-secondary"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-md border border-hairline-strong bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-navy focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Accountant role inquiry"
                  className="mt-1.5 w-full rounded-md border border-hairline-strong bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-navy focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-ink-secondary"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the opportunity, location, or interview schedule."
                  className="mt-1.5 w-full resize-y rounded-md border border-hairline-strong bg-canvas px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-navy focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/20"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {formError}
                </p>
              )}

              {draftOpened && (
                <p className="text-xs font-medium text-navy">
                  Your default email application has been opened with this draft.
                </p>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-navy-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Compose Email Draft
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
