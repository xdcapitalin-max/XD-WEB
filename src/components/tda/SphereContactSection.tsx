import { Check, Copy, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { buildContactMailto, CONTACT_EMAIL } from '../../utils/finance';
import { ParticleSphereCanvas } from './ParticleSphereCanvas';

export function SphereContactSection() {
  const [formOpen, setFormOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    const subject = `XD CAPITAL Enquiry — ${name.trim()}`;
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}${
      phone.trim() ? `\nPhone: ${phone.trim()}` : ''
    }\n\n${message.trim()}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[96svh] w-full scroll-mt-20 items-center justify-center overflow-hidden bg-black px-4 py-20 sm:px-6"
    >
      {/* Glowing orbital particle sphere canvas (video 00:37–00:41) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[540px] w-[540px] max-w-[96vw] sm:h-[680px] sm:w-[680px]">
          <ParticleSphereCanvas />
        </div>
      </div>

      {/* Centered content resting cleanly inside the sphere */}
      <div className="relative z-10 mx-auto flex w-full max-w-[440px] flex-col items-center text-center">
        <span className="inline-flex items-center rounded-full border border-[#72B6FF]/30 bg-[#071238]/75 px-3.5 py-1 text-[11px] font-medium text-[#B8E5FF]">
          Contact Us
        </span>

        <h2 className="xd-headline-glow mt-4 text-4xl font-semibold tracking-[-0.025em] text-white sm:text-5xl">
          How can <span className="text-[#8CD8FF]">we help?</span>
        </h2>

        {!formOpen ? (
          <div className="mt-7 flex flex-col items-center gap-4">
            <button
              type="button"
              data-robo-perch="contact-cta"
              onClick={() => setFormOpen(true)}
              className="xd-pill-white inline-flex min-w-[210px] items-center justify-center rounded-full px-8 py-3 text-sm font-semibold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5CCBFF]"
            >
              Contact us
            </button>

            <div className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-[#9BB4DD]">
              <a
                href={buildContactMailto('General Enquiry')}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#5CCBFF]" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#071238]/80 px-2 py-0.5 text-[10px] text-[#B8D2F8] transition-colors hover:border-[#5CCBFF]/50 hover:text-white cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3 text-[#75DAFF]" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            data-robo-perch="contact-cta"
            onSubmit={handleSubmit}
            className="mt-6 w-full rounded-2xl border border-[#72B6FF]/26 bg-[#040A22]/88 p-5 text-left shadow-2xl sm:p-6"
            noValidate
          >
            {submitted ? (
              <div className="py-4 text-center">
                <p className="text-sm font-medium text-white">Your email client is opening.</p>
                <p className="mt-1.5 text-xs text-[#9BB4DD]">
                  You can also write directly to{' '}
                  <a href={buildContactMailto('General Enquiry')} className="text-[#7AD6FF] underline">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-4 rounded-full border border-white/20 px-4 py-1.5 text-xs text-white hover:border-[#5CCBFF] cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border-b border-white/18 bg-transparent py-2 text-xs text-white placeholder-[#7B92BA] outline-none transition-colors focus:border-[#5CCBFF]"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border-b border-white/18 bg-transparent py-2 text-xs text-white placeholder-[#7B92BA] outline-none transition-colors focus:border-[#5CCBFF]"
                    required
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Phone number (optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border-b border-white/18 bg-transparent py-2 text-xs text-white placeholder-[#7B92BA] outline-none transition-colors focus:border-[#5CCBFF]"
                />
                <textarea
                  rows={3}
                  placeholder="Message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-none border-b border-white/18 bg-transparent py-2 text-xs text-white placeholder-[#7B92BA] outline-none transition-colors focus:border-[#5CCBFF]"
                  required
                />
                {error && <p className="text-[11px] text-[#FF9CB8]">{error}</p>}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="submit"
                    className="xd-pill-white inline-flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold cursor-pointer"
                  >
                    <span>Send Enquiry</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="rounded-full border border-white/18 px-4 py-2.5 text-xs text-[#A5BBE0] hover:text-white cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
