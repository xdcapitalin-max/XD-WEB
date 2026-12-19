import { ArrowRight, Check, Copy, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { FaqToggleAccordion } from '../components/FaqToggleAccordion';
import { buildContactMailto, CONTACT_EMAIL } from '../utils/finance';
import type { PageId } from '../utils/navigation';

const CONVERSATION_TOPICS = [
  'General Introduction',
  'Research Dialogue',
  'Institutional Enquiry',
  'Future Launch Updates',
] as const;

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(CONVERSATION_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please share your name so we know who we are speaking with.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so we can reply.');
      return;
    }
    if (trimmedMessage.length < 8) {
      setError('A brief note helps us give your message proper attention.');
      return;
    }

    setError('');
    setSubmitted(true);

    const body = `Name: ${trimmedName}\nReply Email: ${trimmedEmail}\nTopic: ${topic}\n\n${trimmedMessage}`;
    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `XD CAPITAL — ${topic}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoHref;
  };

  return (
    <div className="xd-page-enter min-h-screen bg-[#050406] pt-20">
      {/* Emotional, Quiet-Luxury Atmospheric Hero */}
      <section className="relative px-5 pb-14 pt-12 sm:px-8 sm:pt-20">
        <div className="xd-aura-closing mx-auto flex min-h-[380px] max-w-6xl flex-col items-center justify-center rounded-[32px] px-6 py-16 text-center sm:min-h-[430px] sm:rounded-[40px] sm:px-14">
          <p className="text-xs font-medium uppercase tracking-[0.26em] text-[#C88A7E]">
            Contact XD Capital
          </p>
          <h1
            className="xd-display-sheen mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.03em] leading-[1.08] sm:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Good capital starts with a real conversation.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#DDD6DF] sm:text-base">
            No forms lost in queues. No loud promises. Write to us thoughtfully — every note is
            read with intention.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildContactMailto('A Quiet Conversation')}
              className="xd-pill-cta inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
            >
              <span>{CONTACT_EMAIL}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#161318] text-[#F7F4F6]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#120D14]/60 px-5 py-3 text-sm font-medium text-[#F7F4F6] backdrop-blur-md transition-colors hover:border-[#C88A7E]/65 hover:bg-[#1B141E]/75 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#C88A7E]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Split Editorial Note & Tactile Message Composer */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Quiet Human Sentiment */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pr-6">
            <div>
              <h2
                className="text-3xl font-semibold tracking-[-0.025em] text-[#F7F4F6] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Some partnerships are built slowly, with patience and trust.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#A69EAB] sm:text-base">
                We are shaping XD Capital carefully — before launch, before noise. If our way of
                thinking resonates with you, we would genuinely love to hear from you.
              </p>
            </div>

            <div className="space-y-5 border-t border-white/[0.08] pt-7 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#7B7382]">
                  Direct Correspondence
                </p>
                <a
                  href={buildContactMailto('General Dialogue')}
                  className="mt-1.5 inline-block text-base font-medium text-[#C88A7E] transition-colors hover:text-[#F7F4F6]"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#7B7382]">
                  Current Chapter
                </p>
                <p className="mt-1.5 text-[#E8E2EB]">
                  Planning to Launch · Informational dialogue only
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('calculator')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#F7F4F6] transition-colors hover:text-[#E2AEA1] cursor-pointer"
                >
                  <span>Return to the Growth Calculator</span>
                  <ArrowRight className="h-4 w-4 text-[#C88A7E]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Serene Minimalist Message Card */}
          <div className="xd-bento-card rounded-[32px] p-7 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C88A7E]/50 bg-[#C88A7E]/15 text-[#C88A7E]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-[#F7F4F6]">
                  Thank you, {name.trim()}.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A69EAB]">
                  Your email client has been prepared to send your note directly to{' '}
                  <span className="text-[#C88A7E]">{CONTACT_EMAIL}</span>. We appreciate you taking
                  a moment to reach out.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-8 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F7F4F6] transition-colors hover:border-white/30 cursor-pointer"
                >
                  Write another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-[#F7F4F6]">Send a note</h3>
                  <p className="mt-1 text-xs text-[#7B7382]">
                    Opens your email app pre-addressed to {CONTACT_EMAIL}.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#DDD6DF]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B080D] px-4 py-3 text-sm text-[#F7F4F6] placeholder:text-[#5B5362] focus:border-[#C88A7E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#DDD6DF]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B080D] px-4 py-3 text-sm text-[#F7F4F6] placeholder:text-[#5B5362] focus:border-[#C88A7E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#DDD6DF]">
                    What would you like to talk about?
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CONVERSATION_TOPICS.map((item) => {
                      const active = topic === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTopic(item)}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'border-[#C88A7E] bg-[#C88A7E]/16 text-[#F7F4F6]'
                              : 'border-white/[0.1] bg-white/[0.02] text-[#A69EAB] hover:border-white/25 hover:text-[#F7F4F6]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#DDD6DF]"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a thought, question, or introduction..."
                    className="mt-2 w-full resize-none rounded-xl border border-white/[0.12] bg-[#0B080D] px-4 py-3 text-sm leading-relaxed text-[#F7F4F6] placeholder:text-[#5B5362] focus:border-[#C88A7E] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#E2AEA1]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                  <p className="text-[11px] leading-relaxed text-[#7B7382]">
                    Informational correspondence only. No funds are solicited here.
                  </p>
                  <button
                    type="submit"
                    className="xd-amber-cta inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C88A7E]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <FaqToggleAccordion title="Before You Write" />
    </div>
  );
}
