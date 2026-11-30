import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Globe,
  Loader2,
  Mail,
  Network,
} from 'lucide-react';

interface FormValues {
  name: string;
  company: string;
  email: string;
  country: string;
  message: string;
  website: string; // honeypot
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  company: '',
  email: '',
  country: '',
  message: '',
  website: '',
};

interface DiscoveryLeadPageProps {
  onNavigateHome?: () => void;
}

export const DiscoveryLeadPage: React.FC<DiscoveryLeadPageProps> = ({
  onNavigateHome,
}) => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const trimmedEmail = values.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 2) {
      nextErrors.message = 'Please share a brief note about what you are exploring.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/discovery-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          country: values.country.trim(),
          message: values.message.trim(),
          source: 'dicovery',
          website: values.website,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setSubmitError(
          typeof data.error === 'string' && data.error.length > 0
            ? data.error
            : 'We could not send that just now. Please try once more.'
        );
        return;
      }

      setSubmittedName(values.name.trim());
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setSubmitError('We could not send that just now. Please try once more.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const firstName = submittedName ? submittedName.split(/\s+/)[0] : '';

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-white text-[#10172d] overflow-x-hidden">
      {/* Minimal Header Matching Reference */}
      <header className="relative z-20 border-b border-[#edf1f6] bg-white/95 backdrop-blur-xs px-5 py-5 sm:px-8 lg:px-12">
        <nav className="mx-auto flex max-w-[1160px] items-center justify-between gap-8">
          <a
            href="/"
            onClick={handleHomeClick}
            data-testid="link-logo"
            className="flex items-center shrink-0"
          >
            <img
              src="/Logo.png"
              alt="Data Bench"
              referrerPolicy="no-referrer"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>
          <span className="hidden text-sm font-medium text-[#214c72] sm:inline whitespace-nowrap shrink-0">
            AI-ready data, with context.
          </span>
        </nav>
      </header>

      {/* Main Split Hero & Lead Capture Form */}
      <section
        id="contact"
        className="relative isolate flex-1 overflow-hidden bg-white px-5 pb-20 pt-8 sm:px-8 lg:px-12 lg:pb-24 lg:pt-12"
      >
        {/* Subtle Ambient Glows & Dot Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-[8%] -z-10 h-[34rem] w-[34rem] rounded-full blur-xs"
          style={{
            background:
              'radial-gradient(circle, rgba(140, 232, 93, 0.22), rgba(140, 232, 93, 0) 68%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -bottom-28 -z-10 h-[30rem] w-[30rem] rounded-full blur-xs"
          style={{
            background:
              'radial-gradient(circle, rgba(33, 152, 201, 0.12), rgba(33, 152, 201, 0) 68%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[3%] top-[5%] -z-10 h-[280px] w-[280px] opacity-60"
          style={{
            backgroundImage: 'radial-gradient(#9eb3cb 1px, transparent 1px)',
            backgroundSize: '18px 18px',
            WebkitMaskImage:
              'radial-gradient(circle, #000 0%, transparent 72%)',
            maskImage: 'radial-gradient(circle, #000 0%, transparent 72%)',
          }}
        />

        <div className="relative mx-auto max-w-[1160px]">
          <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-16">
            {/* Left Value Proposition Column */}
            <div className="pt-2">
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#1f9e83]">
                Context. Clarity. AI Readiness.
              </p>

              <h1 className="mt-6 max-w-[640px] font-display text-[clamp(2.85rem,6vw,5.25rem)] font-bold leading-[0.94] tracking-[-0.045em] text-[#10172d] [text-wrap:balance]">
                Turn fragmented data into{' '}
                <span className="bg-gradient-to-r from-[#1169ed] via-[#008db1] to-[#00a979] bg-clip-text text-transparent">
                  business clarity.
                </span>
              </h1>

              <p className="mt-7 max-w-[560px] text-lg leading-8 text-[#55718f]">
                We help organizations move from complexity to clarity by
                connecting fragmented information, creating context, and
                building a strong foundation for AI readiness and smarter
                decisions.
              </p>

              <div className="mt-7 max-w-[540px] border-t border-b border-[#dce6f1] py-4">
                <p className="font-semibold text-[#10172d]">
                  Better AI starts with data you can trust and understand.
                </p>
                <p className="mt-1.5 text-sm text-[#7085a1]">
                  Data Modernization. Semantic Intelligence. Built for what&apos;s
                  next.
                </p>
              </div>

              <a
                href="https://www.databench.co"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#214c72] underline decoration-[#8ce85d] decoration-2 underline-offset-4 hover:text-[#10172d] transition-colors"
              >
                Learn more: Data Bench
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Right Form Card Column */}
            <div className="relative lg:pt-8">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-[1.75rem]"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(140, 232, 93, 0.28), rgba(211, 237, 232, 0.7))',
                }}
              />

              <div className="relative rounded-[1.35rem] border border-[#dce6f1] bg-white p-6 shadow-[0_24px_70px_rgba(18,44,90,0.12)] sm:p-9">
                {submittedName ? (
                  <div className="flex min-h-[480px] flex-col justify-between">
                    <div>
                      <div className="grid size-12 place-items-center rounded-full bg-[#e5f7d9] text-[#1b496e]">
                        <Check className="w-5 h-5 stroke-[2.5]" />
                      </div>
                      <p className="mt-8 text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#1f9e83]">
                        REQUEST RECEIVED
                      </p>
                      <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold leading-tight text-[#10172d]">
                        Good. We have somewhere to start.
                      </h2>
                      <p className="mt-5 max-w-sm leading-7 text-[#5d7596]">
                        Thanks, {firstName}. We will be in touch with a focused
                        response shortly.
                      </p>
                    </div>

                    <div className="border-t border-[#dce6f1] pt-5 text-sm text-[#5d7596]">
                      <p className="font-semibold text-[#10172d]">
                        While you wait
                      </p>
                      <p className="mt-1">
                        Notice where your teams still reconcile the same numbers
                        twice. That is usually the best place to begin.
                      </p>
                      <button
                        type="button"
                        data-testid="button-new-request"
                        onClick={() => setSubmittedName(null)}
                        className="mt-5 inline-flex items-center gap-2 font-semibold text-[#10172d] underline decoration-[#8ce85d] decoration-2 underline-offset-4 hover:text-[#1f9e83] transition-colors cursor-pointer"
                      >
                        Send another request
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.16em] text-[#1f9e83]">
                          Discover What&apos;s Possible
                        </p>
                        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold leading-tight text-[#10172d]">
                          Book a fast discovery call
                        </h2>
                      </div>
                      <div className="hidden size-10 place-items-center rounded-full bg-[#e5f7d9] text-[#1b496e] sm:grid shrink-0">
                        <Calendar className="w-[18px] h-[18px]" />
                      </div>
                    </div>

                    {/* Hidden Honeypot */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="lead-website">Website</label>
                      <input
                        id="lead-website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={(e) => handleChange('website', e.target.value)}
                      />
                    </div>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="lead-name"
                          className="block text-xs font-semibold text-[#315a79]"
                        >
                          Name <span className="text-[#1f9e83]">*</span>
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          data-testid="input-name"
                          placeholder="Your name"
                          autoComplete="name"
                          value={values.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          className={`mt-1.5 w-full rounded-[0.7rem] border bg-white px-3.5 py-3 text-sm text-[#10172d] placeholder-[#8a9bb3] outline-none transition-all duration-150 ${
                            errors.name
                              ? 'border-[#c65c50] ring-3 ring-[#c65c50]/10'
                              : 'border-[#cfdbea] hover:border-[#8da8c2] focus:border-[#54b995] focus:ring-3 focus:ring-[#8ce85d]/20'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-[#c65c50]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="lead-company"
                          className="block text-xs font-semibold text-[#315a79]"
                        >
                          Company
                        </label>
                        <input
                          id="lead-company"
                          type="text"
                          data-testid="input-company"
                          placeholder="Your company"
                          autoComplete="organization"
                          value={values.company}
                          onChange={(e) =>
                            handleChange('company', e.target.value)
                          }
                          className="mt-1.5 w-full rounded-[0.7rem] border border-[#cfdbea] bg-white px-3.5 py-3 text-sm text-[#10172d] placeholder-[#8a9bb3] outline-none transition-all duration-150 hover:border-[#8da8c2] focus:border-[#54b995] focus:ring-3 focus:ring-[#8ce85d]/20"
                        />
                      </div>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="lead-email"
                          className="block text-xs font-semibold text-[#315a79]"
                        >
                          Work email <span className="text-[#1f9e83]">*</span>
                        </label>
                        <input
                          id="lead-email"
                          type="email"
                          data-testid="input-email"
                          placeholder="you@company.com"
                          autoComplete="email"
                          value={values.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={`mt-1.5 w-full rounded-[0.7rem] border bg-white px-3.5 py-3 text-sm text-[#10172d] placeholder-[#8a9bb3] outline-none transition-all duration-150 ${
                            errors.email
                              ? 'border-[#c65c50] ring-3 ring-[#c65c50]/10'
                              : 'border-[#cfdbea] hover:border-[#8da8c2] focus:border-[#54b995] focus:ring-3 focus:ring-[#8ce85d]/20'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-[#c65c50]">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="lead-country"
                          className="block text-xs font-semibold text-[#315a79]"
                        >
                          Country{' '}
                          <span className="font-normal text-[#8a9bb3]">
                            (optional)
                          </span>
                        </label>
                        <input
                          id="lead-country"
                          type="text"
                          data-testid="input-country"
                          placeholder="Where are you based?"
                          autoComplete="country-name"
                          value={values.country}
                          onChange={(e) =>
                            handleChange('country', e.target.value)
                          }
                          className="mt-1.5 w-full rounded-[0.7rem] border border-[#cfdbea] bg-white px-3.5 py-3 text-sm text-[#10172d] placeholder-[#8a9bb3] outline-none transition-all duration-150 hover:border-[#8da8c2] focus:border-[#54b995] focus:ring-3 focus:ring-[#8ce85d]/20"
                        />
                      </div>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="lead-message"
                        className="block text-xs font-semibold text-[#315a79]"
                      >
                        Tell us where your data hurts.{' '}
                        <span className="text-[#1f9e83]">*</span>
                      </label>
                      <textarea
                        id="lead-message"
                        data-testid="input-message"
                        placeholder="What are you trying to bring into focus?"
                        value={values.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        className={`mt-1.5 min-h-[118px] w-full resize-y rounded-[0.7rem] border bg-white px-3.5 py-3 text-sm text-[#10172d] placeholder-[#8a9bb3] outline-none transition-all duration-150 ${
                          errors.message
                            ? 'border-[#c65c50] ring-3 ring-[#c65c50]/10'
                            : 'border-[#cfdbea] hover:border-[#8da8c2] focus:border-[#54b995] focus:ring-3 focus:ring-[#8ce85d]/20'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-[#c65c50]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        data-testid="status-submit-error"
                        className="mt-4 rounded-lg border border-[#d87467]/30 bg-[#fff2f0] px-3.5 py-2.5 text-sm text-[#a84d43]"
                      >
                        {submitError}
                      </div>
                    )}

                    <button
                      type="submit"
                      data-testid="button-submit-lead"
                      disabled={isSubmitting}
                      className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#8ce85d] hover:bg-[#7ee04c] px-5 font-semibold text-[#10172d] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-wait disabled:opacity-70 cursor-pointer whitespace-nowrap"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-[17px] h-[17px] animate-spin" />
                          <span>Sending request</span>
                        </>
                      ) : (
                        <>
                          <span>Send the note</span>
                          <ArrowRight className="w-[17px] h-[17px]" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="relative mt-16 border-t border-[#dce6f1] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-4 text-[#6d85a1]">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em]">
                #DATABENCH · #DATAMODERNIZATION · #DATAINTELLIGENCE
              </p>
              <div className="flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.12em]">
                <span className="flex items-center gap-2">
                  <Network className="w-3.5 h-3.5 text-[#1f9e83]" />
                  connected
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1f9e83]" />
                  decision-ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="border-t border-[#dce6f1] bg-white px-5 py-9 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" onClick={handleHomeClick} className="flex items-center shrink-0">
            <img
              src="/Logo.png"
              alt="Data Bench"
              referrerPolicy="no-referrer"
              className="h-8 w-auto object-contain"
            />
          </a>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#7085a1]">
            <a
              href="mailto:partner@databench.co"
              data-testid="link-email"
              className="inline-flex items-center gap-2 hover:text-[#10172d] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              partner@databench.co
            </a>
            <a
              href="https://www.databench.co"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-website"
              className="inline-flex items-center gap-2 hover:text-[#10172d] transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              www.databench.co
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
};
