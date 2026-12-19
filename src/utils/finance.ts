export const CONTACT_EMAIL = 'xdcapital.in@gmail.com';

export function buildContactMailto(subject = 'General Enquiry'): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`XD CAPITAL — ${subject}`)}`;
}

export const BRAND_PRINCIPLES = [
  {
    id: 'vision',
    label: 'Vision',
    statement:
      'Building a sophisticated financial organisation through research, discipline and technology.',
  },
  {
    id: 'philosophy',
    label: 'Philosophy',
    statement: 'Independent thinking. Informed decisions. Risk awareness.',
  },
  {
    id: 'mission',
    label: 'Mission',
    statement:
      'Developing structured approaches to proprietary trading and investment management.',
  },
] as const;

export const BUSINESS_DIVISIONS = [
  {
    id: 'proprietary',
    number: '01',
    title: 'Proprietary Trading',
    shortDesc: 'Deploying the firm’s own capital through structured strategies.',
    pillars: ['Market Research', 'Risk Control', 'Capital Allocation', 'Disciplined Execution'],
  },
  {
    id: 'investment',
    number: '02',
    title: 'Investment Management',
    shortDesc: 'Planned capability focused on structure, transparency and discipline.',
    pillars: ['Portfolio Strategy', 'Downside Awareness', 'Asset Allocation', 'Long-Term Focus'],
  },
] as const;

export const CORE_PILL_LABELS = [
  'Proprietary Trading',
  'Investment Management',
  'Independent Research',
  'Risk Awareness',
  'Capital Discipline',
  'Long-Term Vision',
] as const;

export const FAQ_ITEMS = [
  {
    id: 'stage',
    question: 'What is XD Capital’s current stage?',
    answer:
      'XD Capital is an emerging financial venture currently planning to launch. It does not claim active regulatory registrations, existing investment products, or assets under management.',
  },
  {
    id: 'rate',
    question: 'Is the 10% annual return guaranteed?',
    answer:
      'No. The 10% figure shown on this website and calculator is strictly an illustrative assumption for planning and demonstration purposes. Actual outcomes may vary, including loss of capital.',
  },
  {
    id: 'divisions',
    question: 'What are XD Capital’s planned business divisions?',
    answer:
      'XD Capital focuses on two core divisions: Proprietary Trading (the firm’s own capital) and planned Investment Management, subject to applicable legal frameworks and authorisations.',
  },
  {
    id: 'contact',
    question: 'How can I reach XD Capital?',
    answer:
      'Direct informational enquiries can be sent to xdcapital.in@gmail.com. No funds are solicited or accepted through this website.',
  },
] as const;
