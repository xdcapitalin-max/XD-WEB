import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';

export type LegalDocType = 'privacy' | 'terms' | 'risk';

const LEGAL_COPY: Record<
  LegalDocType,
  { title: string; subtitle: string; sections: Array<{ heading: string; body: string }> }
> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Data handling and inquiry confidentiality',
    sections: [
      {
        heading: 'Information Collected',
        body: 'When you submit an inquiry through Connect With Us, XD Capital collects your name, email address, phone number, country, area of interest, and message solely to evaluate and respond to your request.',
      },
      {
        heading: 'Storage & Access Control',
        body: 'Submitted inquiries are stored securely in a restricted cloud database accessible only to authorized administrators. XD Capital does not sell, rent, or distribute personal information to third-party marketers.',
      },
      {
        heading: 'Deletion Requests',
        body: 'You may request access to, correction of, or deletion of your submitted inquiry information at any time by writing to xdcapital.in@gmail.com.',
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'Informational scope and website conditions',
    sections: [
      {
        heading: 'No Investment Advice',
        body: 'Materials presented on this website are solely for general informational purposes and do not constitute financial, legal, tax, or investment advice.',
      },
      {
        heading: 'No Offer or Solicitation',
        body: 'Nothing contained on this website constitutes an offer to sell, or a solicitation of an offer to buy, any security, fund, derivative, or investment product in any jurisdiction where such activity would require authorization or registration.',
      },
      {
        heading: 'Intellectual Property',
        body: 'All brand marks, visual compositions, editorial content, and interface elements displayed on this website remain the property of XD Capital.',
      },
    ],
  },
  risk: {
    title: 'Risk Disclosure',
    subtitle: 'Capital preservation and market uncertainty',
    sections: [
      {
        heading: 'Market Risk',
        body: 'Financial markets involve substantial risk, including the possible loss of principal. Market values fluctuate in response to macroeconomic conditions, liquidity, interest rates, currency movements, and geopolitical developments.',
      },
      {
        heading: 'No Guarantee of Outcomes',
        body: 'Disciplined research, structured frameworks, and analytical technology are intended to inform decision-making; they do not eliminate market risk or guarantee positive outcomes.',
      },
      {
        heading: 'Independent Evaluation',
        body: 'Prospective counterparties and institutional contacts should independently evaluate any financial matter with qualified legal, tax, and financial advisors prior to making decisions.',
      },
    ],
  },
};

interface LegalModalProps {
  docType: LegalDocType | null;
  onClose: () => void;
}

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [docType, onClose]);

  const content = docType ? LEGAL_COPY[docType] : null;

  return (
    <AnimatePresence>
      {content && (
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
            aria-labelledby="legal-modal-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/90 bg-white p-7 text-[#0D0E12] shadow-[0_32px_90px_-20px_rgba(32,26,90,0.28)] md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close disclosure"
              className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0D0E12]/12 text-[#0D0E12] transition-colors hover:border-[#503CE0] hover:text-[#503CE0]"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#503CE0]">
              {content.subtitle}
            </p>
            <h2
              id="legal-modal-title"
              className="font-editorial mt-3 pr-10 text-4xl font-normal tracking-[-0.015em] text-[#0D0E12]"
            >
              {content.title}
            </h2>
            <div className="mt-6 h-[1px] w-full bg-[#0D0E12]/10" />

            <div className="mt-7 space-y-7">
              {content.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="text-sm font-semibold tracking-[0.01em] text-[#0D0E12]">
                    {section.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5D6272]">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
