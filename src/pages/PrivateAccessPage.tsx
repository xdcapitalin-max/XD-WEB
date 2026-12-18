import { useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import {
  generateWaitlistReference,
  validateWaitlistForm,
  type WaitlistFormValues,
} from '../utils/finance';
import { Scroll3DSlide } from '../components/Scroll3DSlide';
import {
  ArchitecturalGridOverlay,
  FloatingCrystalStar,
  FloatingGlassCoin,
} from '../components/Atmospheric3DAccents';

export interface SubmittedPrivateAccessEntry extends WaitlistFormValues {
  referenceId: string;
  submittedAt: string;
}

const APPLICANT_CATEGORIES = [
  'Individual Investor',
  'Institution / Family Office',
  'Founder / Enterprise',
  'Strategic Partner',
];

const INTEREST_AREAS = [
  'General Institutional Relationship',
  'Asset Management',
  'Fund Management',
  'Investment Banking',
  'Strategic / Proprietary Dialogue',
];

const STORAGE_KEY = 'xd_capital_private_access_v1';

export function PrivateAccessPage() {
  const [form, setForm] = useState<WaitlistFormValues>({
    fullName: '',
    email: '',
    applicantCategory: APPLICANT_CATEGORIES[0],
    organization: '',
    jurisdiction: 'India',
    interestArea: INTEREST_AREAS[0],
    message: '',
    acknowledgedNotice: false,
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof WaitlistFormValues, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] =
    useState<SubmittedPrivateAccessEntry | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(value);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      setCopiedKey(key);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateWaitlistForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const entry: SubmittedPrivateAccessEntry = {
      ...form,
      referenceId: generateWaitlistReference(Date.now()),
      submittedAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setSubmittedRecord(entry);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const prev = raw ? (JSON.parse(raw) as SubmittedPrivateAccessEntry[]) : [];
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([entry, ...prev].slice(0, 5))
      );
    } catch {
      // Ignore storage quota issues
    }
  };

  return (
    <div>
      {/* Section 1: Hero */}
      <section className="relative overflow-hidden ambrose-hero-backdrop py-16 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingCrystalStar
          variant="gold"
          size={112}
          className="hidden md:block absolute top-10 right-14 opacity-75"
        />
        <img
          src="/assets/aistudio/Gemini_Generated_Image_c2288d3c.png"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[75%_35%] opacity-[0.14] mix-blend-screen [mask-image:radial-gradient(ellipse_75%_65%_at_76%_42%,black_12%,transparent_82%)]"
        />
        <div className="relative mx-auto max-w-[980px] px-6 md:px-10 text-center space-y-4">
          <Scroll3DSlide>
            <div className="xd-stagger-3d">
              <div className="text-xs font-medium tracking-wide text-[#E8C27A]">
                Private Access · Waiting List
              </div>
              <h1
                className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                The next chapter begins with a conversation.
              </h1>
              <div className="mx-auto mt-4 max-w-2xl space-y-2.5 text-sm sm:text-base leading-relaxed text-emerald-50/90">
                <p>
                  We are building relationships with individuals, investors,
                  founders, and institutions who share our perspective on capital,
                  discipline, and long-term value creation.
                </p>
                <p>
                  Register your interest in XD CAPITAL and express your intention
                  to connect with us.
                </p>
              </div>
            </div>
          </Scroll3DSlide>
        </div>
      </section>

      {/* Section 2 & 3: Waiting List Introduction + Application Form */}
      <section className="relative overflow-hidden border-t border-[#E8C27A]/15 xd-waitlist-gradient py-14 md:py-22 text-white">
        <ArchitecturalGridOverlay />
        <FloatingGlassCoin
          size={86}
          className="hidden lg:block absolute bottom-16 left-12 opacity-65"
        />
        <div className="relative mx-auto max-w-[960px] px-6 md:px-10 space-y-10">
          <Scroll3DSlide>
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Apply for Private Access.
              </h2>
              <p className="text-sm leading-relaxed text-emerald-50/85">
                XD CAPITAL welcomes expressions of interest from individuals and
                organizations interested in learning more about our vision,
                business activities, and future developments. Applications will be
                reviewed as part of our selective relationship-building process.
              </p>
              <p className="text-xs text-emerald-200/70">
                Submission or acceptance onto the waiting list records an
                expression of interest only and does not guarantee access to
                investment products, financial services, or investment
                opportunities.
              </p>
            </div>
          </Scroll3DSlide>

          <Scroll3DSlide>
            <div className="xd-card-3d rounded-3xl border border-[#E8C27A]/25 bg-gradient-to-br from-[#172C1E]/80 via-[#0E1E14]/85 to-[#07110B]/95 p-6 sm:p-10 backdrop-blur-xl shadow-[0_30px_85px_-24px_rgba(0,0,0,0.68)]">
              {submittedRecord ? (
                <div
                  data-testid="waitlist-confirmation"
                  className="py-6 text-center space-y-5"
                >
                  <div className="font-mono-data text-xs font-semibold text-[#E8C27A]">
                    Expression of Interest Recorded · Reference{' '}
                    {submittedRecord.referenceId}
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Thank you, {submittedRecord.fullName}.
                  </h3>
                  <p className="mx-auto max-w-lg text-sm leading-relaxed text-emerald-50/85">
                    Your Private Access waiting-list inquiry regarding{' '}
                    <span className="font-medium text-white">
                      {submittedRecord.interestArea}
                    </span>{' '}
                    has been noted for{' '}
                    <span className="font-medium text-white">
                      {submittedRecord.email}
                    </span>
                    .
                  </p>
                  <p className="mx-auto max-w-md text-xs text-emerald-200/70">
                    As XD CAPITAL develops, expressions of interest are reviewed
                    sequentially. This confirmation does not constitute an
                    offer or guarantee of financial services.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRecord(null);
                        setForm((p) => ({
                          ...p,
                          message: '',
                          acknowledgedNotice: false,
                        }));
                      }}
                      className="rounded-full bg-[#F3D38C] px-6 py-2.5 text-xs font-semibold text-[#08150D] hover:bg-[#FAF0D2] cursor-pointer"
                    >
                      Submit Another Expression of Interest
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Applicant Category */}
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-emerald-100">
                      Profile Category
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {APPLICANT_CATEGORIES.map((category) => {
                        const active = form.applicantCategory === category;
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() =>
                              setForm((p) => ({
                                ...p,
                                applicantCategory: category,
                              }))
                            }
                            aria-pressed={active}
                            className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'border-[#E8C27A] bg-[#203D27]/85 text-[#F3D38C]'
                                : 'border-white/15 bg-white/[0.04] text-emerald-100/80 hover:border-[#E8C27A]/40 hover:text-white'
                            }`}
                          >
                            {category}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Full Name & Email (Email-only — no phone field) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="waitlist-full-name"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Full Name *
                      </label>
                      <input
                        id="waitlist-full-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, fullName: e.target.value }))
                        }
                        placeholder="Aarav Mehta"
                        className="mt-1.5 w-full rounded-xl border border-[#E8C27A]/20 bg-[#07130C]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-emerald-200/45 focus:border-[#E8C27A] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-rose-300" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-email"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Email Address *
                      </label>
                      <input
                        id="waitlist-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        placeholder="aarav@institution.in"
                        className="mt-1.5 w-full rounded-xl border border-[#E8C27A]/20 bg-[#07130C]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-emerald-200/45 focus:border-[#E8C27A] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-300" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Organization, Jurisdiction, Area of Interest */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="waitlist-org"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Organization (Optional)
                      </label>
                      <input
                        id="waitlist-org"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            organization: e.target.value,
                          }))
                        }
                        placeholder="Entity or Office"
                        className="mt-1.5 w-full rounded-xl border border-[#E8C27A]/20 bg-[#07130C]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-emerald-200/45 focus:border-[#E8C27A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-jurisdiction"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Country / Jurisdiction *
                      </label>
                      <input
                        id="waitlist-jurisdiction"
                        type="text"
                        value={form.jurisdiction}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            jurisdiction: e.target.value,
                          }))
                        }
                        placeholder="India"
                        className="mt-1.5 w-full rounded-xl border border-[#E8C27A]/20 bg-[#07130C]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-emerald-200/45 focus:border-[#E8C27A] focus:outline-none"
                      />
                      {errors.jurisdiction && (
                        <p className="mt-1 text-xs text-rose-300" role="alert">
                          {errors.jurisdiction}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="waitlist-interest"
                        className="block text-xs font-semibold text-slate-200"
                      >
                        Primary Interest
                      </label>
                      <select
                        id="waitlist-interest"
                        value={form.interestArea}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            interestArea: e.target.value,
                          }))
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#E8C27A]/20 bg-[#07130C]/90 px-3 py-2.5 text-sm text-white focus:border-[#E8C27A] focus:outline-none"
                      >
                        {INTEREST_AREAS.map((area) => (
                          <option
                            key={area}
                            value={area}
                            className="bg-[#0B1B11] text-white"
                          >
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Statement of Interest */}
                  <div>
                    <label
                      htmlFor="waitlist-message"
                      className="block text-xs font-semibold text-slate-200"
                    >
                      Expression of Interest *
                    </label>
                    <textarea
                      id="waitlist-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      placeholder="Briefly describe your perspective, background, or reason for connecting with XD CAPITAL..."
                      className="mt-1.5 w-full rounded-xl border border-[#E8C27A]/20 bg-[#07130C]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-emerald-200/45 focus:border-[#E8C27A] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-300" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Discreet Regulatory & Non-Guarantee Confirmation */}
                  <div>
                    <label className="flex items-start gap-3 cursor-pointer text-xs text-slate-300 leading-relaxed">
                      <input
                        id="waitlist-acknowledge"
                        type="checkbox"
                        checked={form.acknowledgedNotice}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            acknowledgedNotice: e.target.checked,
                          }))
                        }
                        className="mt-0.5 h-4 w-4 rounded border-[#E8C27A]/35 bg-[#07130C] accent-[#E8C27A] cursor-pointer"
                      />
                      <span>
                        I understand that this waiting-list submission records a
                        confidential expression of interest only and does not
                        constitute an investment offer, solicitation, advisory
                        service, or guarantee of access.
                      </span>
                    </label>
                    {errors.acknowledgedNotice && (
                      <p className="mt-1 text-xs text-rose-300" role="alert">
                        {errors.acknowledgedNotice}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
                      <a
                        href="mailto:access@xdcapital.com"
                        className="inline-flex items-center gap-1.5 hover:text-[#E8C27A]"
                      >
                        <Mail className="h-3.5 w-3.5 text-emerald-200/70" />
                        <span>access@xdcapital.com</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy('access-email', 'access@xdcapital.com')
                        }
                        aria-label="Copy private access email"
                        className="inline-flex items-center gap-1 text-emerald-200/70 hover:text-white cursor-pointer"
                      >
                        {copiedKey === 'access-email' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#E8C27A]" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#F3D38C] px-6 py-3 text-sm font-semibold text-[#08150D] transition-all duration-150 hover:bg-[#FAF0D2] active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Submit Waiting-List Application</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Scroll3DSlide>
        </div>
      </section>
    </div>
  );
}
