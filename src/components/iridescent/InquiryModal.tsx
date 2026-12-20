import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { submitInquiry } from '../../lib/firebase';
import {
  COUNTRY_CODES,
  INTEREST_OPTIONS,
  validateInquiryDraft,
  type InquiryDraft,
  type InquiryErrors,
} from '../../utils/inquiryValidation';

const INITIAL_DRAFT: InquiryDraft = {
  fullName: '',
  email: '',
  countryCode: '+91',
  phoneNumber: '',
  interest: '',
  message: '',
  website: '',
};

interface InquiryModalProps {
  open: boolean;
  initialInterest?: string;
  onClose: () => void;
}

export function InquiryModal({ open, initialInterest = '', onClose }: InquiryModalProps) {
  const [draft, setDraft] = useState<InquiryDraft>(INITIAL_DRAFT);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open && initialInterest) {
      setDraft((prev) => ({ ...prev, interest: initialInterest }));
    }
  }, [open, initialInterest]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const updateField = <K extends keyof InquiryDraft>(field: K, value: InquiryDraft[K]) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        delete next.form;
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const result = validateInquiryDraft(draft);
    if (result.isSpam) {
      setSubmitted(true);
      setDraft(INITIAL_DRAFT);
      return;
    }
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setSubmitting(true);
    setErrors({});

    try {
      await submitInquiry(result.payload);
      setSubmitted(true);
      setDraft(INITIAL_DRAFT);
    } catch {
      setErrors({
        form: 'Unable to submit right now. Please try again shortly or email xdcapital.in@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border border-[#0D0E12]/12 bg-[#F8F9FC] px-4 py-2.5 text-sm text-[#0D0E12] placeholder-[#8B90A0] outline-none transition-colors focus:border-[#503CE0] focus:bg-white';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D0E12]/35 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="xd-inquiry-title"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-white/90 bg-white p-7 text-[#0D0E12] shadow-[0_32px_90px_-20px_rgba(32,26,90,0.28)] md:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inquiry form"
              className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0D0E12]/10 text-[#0D0E12] transition-colors hover:border-[#503CE0] hover:text-[#503CE0]"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div role="status" aria-live="polite" className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEEBFF] text-[#503CE0]">
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.7} />
                </div>
                <h2
                  id="xd-inquiry-title"
                  className="font-editorial mt-5 text-4xl font-normal text-[#0D0E12]"
                >
                  Inquiry <span className="italic text-[#503CE0]">received</span>
                </h2>
                <p className="mx-auto mt-3 max-w-[40ch] text-sm leading-relaxed text-[#5D6272]">
                  Thank you for contacting XD Capital. Your inquiry has been securely saved, and
                  our team will review your message and respond if appropriate.
                </p>
                <div className="mt-7 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="cursor-pointer rounded-xl border border-[#0D0E12]/14 px-5 py-2.5 text-xs font-medium text-[#0D0E12] transition-colors hover:border-[#503CE0] hover:text-[#503CE0]"
                  >
                    Send another
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer rounded-xl bg-[#0D0E12] px-6 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2
                  id="xd-inquiry-title"
                  className="font-editorial pr-12 text-4xl font-normal tracking-[-0.02em] text-[#0D0E12]"
                >
                  Ask us a <span className="italic text-[#503CE0]">question</span>
                </h2>
                <p className="mt-2 text-sm text-[#5D6272]">
                  Reach XD Capital directly or write to{' '}
                  <a
                    href="mailto:xdcapital.in@gmail.com"
                    className="font-medium text-[#503CE0] hover:underline"
                  >
                    xdcapital.in@gmail.com
                  </a>
                  .
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="modal-website">Website</label>
                    <input
                      id="modal-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={draft.website}
                      onChange={(e) => updateField('website', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="modal-full-name" className="text-xs font-medium text-[#0D0E12]">
                        Full Name *
                      </label>
                      <input
                        id="modal-full-name"
                        type="text"
                        placeholder="Your full name"
                        value={draft.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        className={inputClass}
                        aria-invalid={Boolean(errors.fullName)}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="modal-email" className="text-xs font-medium text-[#0D0E12]">
                        Email Address *
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        placeholder="name@organization.com"
                        value={draft.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className={inputClass}
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="modal-phone" className="text-xs font-medium text-[#0D0E12]">
                        Phone Number *
                      </label>
                      <div className="mt-1.5 flex gap-2">
                        <select
                          aria-label="Country code"
                          value={draft.countryCode}
                          onChange={(e) => updateField('countryCode', e.target.value)}
                          className="rounded-xl border border-[#0D0E12]/12 bg-[#F8F9FC] px-2.5 py-2.5 text-xs text-[#0D0E12] outline-none focus:border-[#503CE0]"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <input
                          id="modal-phone"
                          type="tel"
                          placeholder="000 000 0000"
                          value={draft.phoneNumber}
                          onChange={(e) => updateField('phoneNumber', e.target.value)}
                          className="w-full rounded-xl border border-[#0D0E12]/12 bg-[#F8F9FC] px-3.5 py-2.5 text-sm text-[#0D0E12] placeholder-[#8B90A0] outline-none transition-colors focus:border-[#503CE0] focus:bg-white"
                          aria-invalid={Boolean(errors.phoneNumber)}
                        />
                      </div>
                      {errors.phoneNumber && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="modal-interest" className="text-xs font-medium text-[#0D0E12]">
                        Area of Interest *
                      </label>
                      <select
                        id="modal-interest"
                        value={draft.interest}
                        onChange={(e) => updateField('interest', e.target.value)}
                        className={inputClass}
                        aria-invalid={Boolean(errors.interest)}
                      >
                        <option value="">Select an area</option>
                        {INTEREST_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.interest && (
                        <p role="alert" className="mt-1 text-xs text-rose-600">
                          {errors.interest}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="modal-message" className="text-xs font-medium text-[#0D0E12]">
                      Message *
                    </label>
                    <textarea
                      id="modal-message"
                      rows={4}
                      placeholder="How can we assist you?"
                      value={draft.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      className={`${inputClass} resize-none`}
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs text-rose-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {errors.form && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-700"
                    >
                      {errors.form}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer rounded-xl bg-[#0D0E12] py-3.5 text-sm font-medium text-white transition-all hover:bg-[#503CE0] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
