import { CheckCircle2, Mail } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { submitInquiry } from '../../lib/firebase';
import {
  COUNTRY_CODES,
  INTEREST_OPTIONS,
  validateInquiryDraft,
  type InquiryDraft,
  type InquiryErrors,
} from '../../utils/inquiryValidation';
import { Reveal } from './Reveal';

const INITIAL_DRAFT: InquiryDraft = {
  fullName: '',
  email: '',
  countryCode: '+91',
  phoneNumber: '',
  interest: '',
  message: '',
  website: '',
};

export function InquirySection() {
  const [draft, setDraft] = useState<InquiryDraft>(INITIAL_DRAFT);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

    // Silently ignore honeypot spam submissions without touching Firestore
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
        form: 'We could not deliver your inquiry right now. Please try again shortly or email xdcapital.in@gmail.com directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full border-b border-[#E9E6DF]/22 bg-transparent py-3 text-sm text-[#E9E6DF] placeholder-[#747F8C] outline-none transition-colors focus:border-[#C5A879]';

  return (
    <section
      id="contact"
      className="relative w-full border-t border-[#E9E6DF]/8 bg-[#091321] py-28 text-[#E9E6DF] md:py-36"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-12 lg:gap-20">
        {/* Left editorial intro */}
        <Reveal className="lg:col-span-5">
          <p className="font-mono-num text-[11px] uppercase tracking-[0.2em] text-[#C5A879]">
            05 — Begin Your Journey
          </p>
          <h2
            className="font-serif-display mt-5 text-[clamp(2.5rem,4.6vw,4rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#E9E6DF]"
            style={{ textWrap: 'balance' }}
          >
            Every Great Journey Begins With a Decision.
          </h2>
          <p className="mt-6 max-w-[44ch] text-[15px] leading-[1.8] text-[#9BA5B2]">
            Connect with XD Capital to explore our investment philosophy and areas of expertise.
          </p>

          <div className="mt-12 border-t border-[#E9E6DF]/12 pt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A879]">
              Direct Correspondence
            </p>
            <a
              href="mailto:xdcapital.in@gmail.com"
              className="mt-3 inline-flex items-center gap-2.5 text-sm text-[#E9E6DF] transition-colors hover:text-[#C5A879]"
            >
              <Mail className="h-4 w-4 text-[#C5A879]" aria-hidden="true" />
              <span>xdcapital.in@gmail.com</span>
            </a>
          </div>
        </Reveal>

        {/* Right clean 5-field inquiry form backed by Firestore */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="border border-[#E9E6DF]/12 bg-[#0D1A2B]/65 p-7 md:p-11">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col items-start py-10"
              >
                <CheckCircle2
                  className="h-8 w-8 text-[#C5A879]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="font-serif-display mt-5 text-3xl font-normal text-[#E9E6DF]">
                  Inquiry Received
                </h3>
                <p className="mt-4 max-w-[48ch] text-sm leading-[1.8] text-[#B8C0CA]">
                  Thank you for reaching out to XD Capital. Your inquiry has been securely
                  recorded. Our team will review your message and contact you if appropriate.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 cursor-pointer border-b border-[#C5A879] pb-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#C5A879] transition-opacity hover:opacity-80"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Invisible honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="xd-website">Website</label>
                  <input
                    id="xd-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={draft.website}
                    onChange={(e) => updateField('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="xd-full-name"
                      className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8C0CA]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="xd-full-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={draft.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      className={inputBase}
                      aria-invalid={Boolean(errors.fullName)}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-2 text-xs text-[#E39A8B]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="xd-email"
                      className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8C0CA]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="xd-email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@organization.com"
                      value={draft.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      className={inputBase}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-2 text-xs text-[#E39A8B]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="xd-phone"
                      className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8C0CA]"
                    >
                      Phone Number *
                    </label>
                    <div className="flex items-end gap-3">
                      <select
                        aria-label="Country calling code"
                        value={draft.countryCode}
                        onChange={(e) => updateField('countryCode', e.target.value)}
                        className="border-b border-[#E9E6DF]/22 bg-[#0D1A2B] py-3 text-xs text-[#E9E6DF] outline-none transition-colors focus:border-[#C5A879]"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code} className="bg-[#091321] text-[#E9E6DF]">
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="xd-phone"
                        type="tel"
                        autoComplete="tel-national"
                        placeholder="000 000 0000"
                        value={draft.phoneNumber}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        className={inputBase}
                        aria-invalid={Boolean(errors.phoneNumber)}
                      />
                    </div>
                    {errors.phoneNumber && (
                      <p role="alert" className="mt-2 text-xs text-[#E39A8B]">
                        {errors.phoneNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="xd-interest"
                      className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8C0CA]"
                    >
                      Area of Interest *
                    </label>
                    <select
                      id="xd-interest"
                      value={draft.interest}
                      onChange={(e) => updateField('interest', e.target.value)}
                      className="w-full border-b border-[#E9E6DF]/22 bg-[#0D1A2B] py-3 text-sm text-[#E9E6DF] outline-none transition-colors focus:border-[#C5A879]"
                      aria-invalid={Boolean(errors.interest)}
                    >
                      <option value="" className="bg-[#091321] text-[#747F8C]">
                        Select an area of interest
                      </option>
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#091321] text-[#E9E6DF]">
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.interest && (
                      <p role="alert" className="mt-2 text-xs text-[#E39A8B]">
                        {errors.interest}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="xd-message"
                    className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B8C0CA]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="xd-message"
                    rows={4}
                    placeholder="Share your objectives or inquiry details..."
                    value={draft.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    className="mt-2 w-full resize-none border border-[#E9E6DF]/18 bg-transparent p-3.5 text-sm leading-relaxed text-[#E9E6DF] placeholder-[#747F8C] outline-none transition-colors focus:border-[#C5A879]"
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-2 text-xs text-[#E39A8B]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {errors.form && (
                  <p
                    role="alert"
                    className="border border-[#E39A8B]/40 bg-[#E39A8B]/10 px-4 py-3 text-xs leading-relaxed text-[#F1C1B6]"
                  >
                    {errors.form}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer bg-[#C5A879] px-8 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#091321] transition-colors duration-200 hover:bg-[#D5B98C] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
