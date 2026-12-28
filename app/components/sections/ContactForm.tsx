'use client';

import { AnimatePresence, m } from 'framer-motion';
import { useEffect, useRef, useState, useSyncExternalStore, type ChangeEvent, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { FiAlertCircle, FiCheckCircle, FiSend } from 'react-icons/fi';
import { trackEvent } from '@/app/lib/analytics';
import { fadeUp, scaleIn } from '@/app/lib/motion';
import { validateContact, type ContactErrors } from '@/app/lib/validation';
import { Magnetic } from '../motion/Magnetic';

type FormData = {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  timeline: string;
  message: string;
};
type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

const INITIAL_FORM: FormData = { name: '', email: '', projectType: '', budget: '', timeline: '', message: '' };

/** Optional qualifiers: they help scope a reply, so none of them is required. */
const PROJECT_TYPES = [
  'New web app / SaaS',
  'Website or landing page',
  'Web3 / smart contracts',
  'Mobile app',
  'Performance or SEO fix',
  'Something else',
] as const;
const BUDGETS = ['Under $2k', '$2k – $5k', '$5k – $15k', '$15k+', 'Not sure yet'] as const;
const TIMELINES = ['As soon as possible', 'Within a month', '1–3 months', 'Flexible'] as const;
const SUCCESS_RESET_MS = 6000;
const NOT_SPECIFIED = 'not_specified';

const FIELD =
  'w-full rounded-lg border border-white/10 bg-white/[0.03] p-3.5 font-sans text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-neon/60 focus:bg-white/[0.05] focus-visible:ring-2 focus-visible:ring-neon/40 aria-invalid:border-red-400/70';
const LABEL = 'mb-2 block font-mono text-xs font-bold uppercase tracking-widest text-white/70';
const SELECT = `${FIELD} appearance-none bg-[length:12px] bg-[right_1rem_center] bg-no-repeat pr-10 [background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23ffffff' stroke-opacity='.6' stroke-width='1.5'/%3E%3C/svg%3E")] [&>option]:bg-night`;

/** Scroll offset that clears the fixed header, plus the distance the message travels while it animates in. */
const MESSAGE = 'scroll-mt-36 outline-none';
const REQUIRED_FIELDS = ['name', 'email', 'message'] as const;

/**
 * Moves focus to an element and brings it into view, so nobody misses the result.
 * The jump is instant because a layout change (messages appearing) can cancel a smooth scroll.
 */
function focusInView(element: HTMLElement, block: ScrollLogicalPosition) {
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block, behavior: 'instant' });
}

function reveal(element: HTMLElement | null) {
  if (element) focusInView(element, 'start');
}

const subscribeToNothing = () => () => {};

/** False in the server HTML and until React has taken over the page. */
function useIsHydrated() {
  return useSyncExternalStore(subscribeToNothing, () => true, () => false);
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 font-sans text-sm text-red-300">
      {message}
    </p>
  );
}

function SelectField({
  id,
  name,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  name: keyof FormData;
  label: string;
  value: string;
  options: readonly string[];
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label} <span className="font-normal normal-case tracking-normal text-white/45">(optional)</span>
      </label>
      <select id={id} name={name} value={value} onChange={onChange} className={SELECT}>
        <option value="">Select…</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * Contact form posting to /api/contact, with animated success and error states.
 * Tag Manager still reads the texts "Message Received" and "Something went wrong" and the field
 * names. Change those there too.
 */
export function ContactForm() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errors, setErrors] = useState<ContactErrors>({});
  const errorRef = useRef<HTMLDivElement>(null);
  const isHydrated = useIsHydrated();

  useEffect(() => {
    if (status === 'error') reveal(errorRef.current);
    if (status !== 'success') return;
    const timer = setTimeout(() => setStatus('idle'), SUCCESS_RESET_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const linkLocation = e.currentTarget.closest('section[id]')?.id ?? 'content';
    const fieldErrors = validateContact(formData);
    const firstInvalid = REQUIRED_FIELDS.find((field) => fieldErrors[field]);
    // Render the messages first, so the focused field is already linked to its error for screen readers.
    flushSync(() => {
      setErrors(fieldErrors);
      if (firstInvalid) setStatus('idle');
    });
    if (firstInvalid) {
      REQUIRED_FIELDS.filter((name) => fieldErrors[name]).forEach((name) =>
        trackEvent({ event: 'contact_form_invalid', form_name: 'contact', field_name: name }),
      );
      const field = e.currentTarget.elements.namedItem(firstInvalid);
      if (field instanceof HTMLElement) focusInView(field, 'center');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result: { success?: boolean } = await res.json();
      if (res.ok && result.success) {
        trackEvent({
          event: 'contact_form_success',
          form_name: 'contact',
          link_location: linkLocation,
          project_type: formData.projectType || NOT_SPECIFIED,
          budget_range: formData.budget || NOT_SPECIFIED,
          project_timeline: formData.timeline || NOT_SPECIFIED,
        });
        setFormData(INITIAL_FORM);
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const isSubmitting = status === 'submitting';

  return (
    <AnimatePresence mode="wait" initial={false}>
      {status === 'success' ? (
        <m.div
          key="success"
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          exit="hidden"
          ref={reveal}
          tabIndex={-1}
          className={`${MESSAGE} flex h-full flex-col items-center justify-center py-16 text-center`}
          role="status"
          aria-live="polite"
        >
          <FiCheckCircle className="mb-5 h-16 w-16 rounded-full text-neon shadow-[0_0_20px_rgba(57,255,20,0.3)]" aria-hidden="true" />
          <h3 className="text-xl font-bold uppercase tracking-tight text-white">Message Received</h3>
          <p className="mt-3 max-w-[300px] font-sans text-sm leading-relaxed text-white/75">
            Thanks for reaching out. I will reply within 24 hours with next steps.
          </p>
        </m.div>
      ) : (
        <m.div key="form" variants={fadeUp} initial="hidden" animate="visible" exit="hidden">
          <AnimatePresence initial={false}>
            {status === 'error' && (
              <m.div
                ref={errorRef}
                tabIndex={-1}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className={`${MESSAGE} mb-6 flex items-center gap-3 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 font-mono text-xs uppercase tracking-wider text-red-300`}
                role="alert"
              >
                <FiAlertCircle aria-hidden="true" />
                <span>Something went wrong — please try again or email me directly.</span>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="ml-auto p-2 text-red-300 transition-colors hover:text-white"
                  aria-label="Dismiss error"
                >
                  ✕
                </button>
              </m.div>
            )}
          </AnimatePresence>

          {/* Until React is ready a submit would be the browser's own, which by default puts the answers in the
              address, where analytics records them. So the button waits, and "post" is the safety net. */}
          <form method="post" onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="contact-name" className={LABEL}>
                Your Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                placeholder="Jane Doe"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className={FIELD}
              />
              <FieldError id="contact-name-error" message={errors.name} />
            </div>

            <div>
              <label htmlFor="contact-email" className={LABEL}>
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className={FIELD}
              />
              <FieldError id="contact-email-error" message={errors.email} />
            </div>

            <SelectField
              id="contact-type"
              name="projectType"
              label="Project type"
              value={formData.projectType}
              options={PROJECT_TYPES}
              onChange={handleChange}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                id="contact-budget"
                name="budget"
                label="Budget"
                value={formData.budget}
                options={BUDGETS}
                onChange={handleChange}
              />
              <SelectField
                id="contact-timeline"
                name="timeline"
                label="Timeline"
                value={formData.timeline}
                options={TIMELINES}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className={LABEL}>
                Project Details
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={4}
                placeholder="What are you building, who is it for, and what does done look like?"
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${FIELD} resize-none`}
              />
              <FieldError id="contact-message-error" message={errors.message} />
            </div>

            <Magnetic className="mt-2 w-full">
              <button
                type="submit"
                disabled={isSubmitting || !isHydrated}
                aria-busy={isSubmitting}
                className="btn-neon w-full py-4 text-xs tracking-[0.25em] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <FiSend aria-hidden="true" />
              </button>
            </Magnetic>
          </form>
        </m.div>
      )}
    </AnimatePresence>
  );
}
