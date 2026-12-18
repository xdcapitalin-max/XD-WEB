export type BusinessCategory =
  | 'All'
  | 'Asset Management'
  | 'Fund Management'
  | 'Investment Banking'
  | 'Proprietary Investments';

export type HorizonKey = 'YTD' | '1Y' | '3Y' | '5Y';
export type MandateCategory = BusinessCategory;

export interface CorePrinciple {
  num: string;
  title: string;
  description: string;
}

export interface BusinessDiscipline {
  id: Exclude<BusinessCategory, 'All'>;
  title: string;
  subheading: string;
  shortDescription: string;
  bodyParagraphs: string[];
  areasOfFocus: string[];
}

export interface InstitutionalValue {
  title: string;
  description: string;
}

export interface WaitlistFormValues {
  fullName: string;
  email: string;
  applicantCategory: string;
  organization: string;
  jurisdiction: string;
  interestArea: string;
  message: string;
  acknowledgedNotice: boolean;
}

export interface WaitlistValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof WaitlistFormValues, string>>;
}

export const BRAND_STATEMENTS = {
  coreMessage: 'Capital deserves a higher standard.',
  supportingStatement:
    'Independent Thinking. Disciplined Capital. Enduring Value.',
  positioningStatement:
    'XD CAPITAL is built around a disciplined approach to capital, independent investment thinking, strategic financial perspectives, and long-term value creation.',
};

export const HOME_CORE_PRINCIPLES: CorePrinciple[] = [
  {
    num: '01',
    title: 'Conviction',
    description:
      'Meaningful investment decisions begin with independent thinking, rigorous research, and the confidence to act on well-founded perspectives.',
  },
  {
    num: '02',
    title: 'Discipline',
    description:
      'Capital allocation requires patience, structure, and a consistent approach to risk. We value a disciplined process over short-term speculation.',
  },
  {
    num: '03',
    title: 'Perspective',
    description:
      "We look beyond immediate market movements, focusing on opportunities, fundamental developments, and the forces shaping tomorrow's economy.",
  },
];

export const TRUST_PRINCIPLES: string[] = [
  'Transparency',
  'Accountability',
  'Integrity',
  'Confidentiality',
];

export const PHILOSOPHY_PRINCIPLES: CorePrinciple[] = [
  {
    num: '01',
    title: 'Research Before Decisions',
    description:
      'Every investment begins with understanding. We emphasize fundamental research, market intelligence, financial analysis, and independent evaluation.',
  },
  {
    num: '02',
    title: 'Risk Before Returns',
    description:
      'Preserving capital is central to responsible investment management. Every opportunity must be considered in the context of its associated risks, uncertainties, and potential outcomes.',
  },
  {
    num: '03',
    title: 'Long-Term Thinking',
    description:
      'Meaningful value creation requires patience, consistency, and the ability to look beyond short-term market movements.',
  },
  {
    num: '04',
    title: 'Independent Conviction',
    description:
      'We value objective thinking, evidence-based decisions, and the willingness to challenge conventional assumptions.',
  },
];

export const BUSINESS_DISCIPLINES: BusinessDiscipline[] = [
  {
    id: 'Asset Management',
    title: 'Asset Management',
    subheading: 'Disciplined management. Informed allocation.',
    shortDescription:
      'Research-driven portfolio management, disciplined capital allocation, and structured investment approaches.',
    bodyParagraphs: [
      'Asset management involves the structured management of investment portfolios in accordance with defined objectives, investment mandates, and risk considerations.',
      'Our intended approach emphasizes independent research, disciplined capital allocation, portfolio evaluation, and responsible investment decisions.',
    ],
    areasOfFocus: [
      'Portfolio strategy',
      'Investment research',
      'Asset allocation',
      'Portfolio risk assessment',
      'Performance evaluation',
    ],
  },
  {
    id: 'Fund Management',
    title: 'Fund Management',
    subheading: 'Structured strategies. Defined objectives.',
    shortDescription:
      'Developing and managing investment strategies around defined mandates, investment objectives, and risk frameworks.',
    bodyParagraphs: [
      'Fund management involves developing and overseeing investment strategies designed around specific objectives, mandates, and risk frameworks.',
      'Our vision is to develop structured investment capabilities supported by research, governance, and disciplined capital allocation.',
    ],
    areasOfFocus: [
      'Investment strategy development',
      'Fund structuring',
      'Capital allocation',
      'Risk management',
      'Portfolio oversight',
    ],
  },
  {
    id: 'Investment Banking',
    title: 'Investment Banking',
    subheading: 'Strategic perspectives. Financial solutions.',
    shortDescription:
      'Strategic financial advisory, corporate finance, capital structuring, and transaction-related advisory.',
    bodyParagraphs: [
      'Investment banking supports businesses and institutions through strategic financial advisory and capital-related services.',
      'Our intended areas of focus include corporate finance, capital structuring, strategic transactions, and financial advisory.',
    ],
    areasOfFocus: [
      'Corporate finance',
      'Capital structuring',
      'Strategic financial advisory',
      'Mergers and acquisitions advisory',
      'Transaction-related advisory',
    ],
  },
  {
    id: 'Proprietary Investments',
    title: 'Proprietary Investments',
    subheading: 'Independent capital. Independent conviction.',
    shortDescription:
      "Independent investment research and the deployment of the company's own capital across selected opportunities.",
    bodyParagraphs: [
      "Proprietary investing involves deploying the company's own capital across selected financial opportunities.",
      'Our approach emphasizes independent research, disciplined decision-making, capital preservation considerations, and a structured evaluation of risk and opportunity.',
    ],
    areasOfFocus: [
      'Independent investment research',
      'Market analysis',
      'Capital deployment',
      'Strategic opportunities',
      'Portfolio monitoring',
    ],
  },
];

export const INSTITUTIONAL_VALUES: InstitutionalValue[] = [
  {
    title: 'Integrity',
    description: 'Acting honestly, responsibly, and consistently.',
  },
  {
    title: 'Transparency',
    description:
      'Communicating clearly about objectives, processes, risks, and responsibilities.',
  },
  {
    title: 'Accountability',
    description:
      'Establishing clear responsibilities and structured decision-making.',
  },
  {
    title: 'Confidentiality',
    description:
      'Respecting the privacy and security of financial and personal information.',
  },
  {
    title: 'Discipline',
    description:
      'Maintaining a structured approach to capital allocation and risk.',
  },
];

export const WHY_XD_FRAMEWORK: string[] = [
  'Clearly defined investment objectives and mandates.',
  'Research-led decision-making.',
  'Responsible risk assessment.',
  'Transparent communication.',
  'Appropriate governance and oversight.',
  'Professional conduct and confidentiality.',
];

export function filterDisciplines(
  disciplines: BusinessDiscipline[],
  category: BusinessCategory
): BusinessDiscipline[] {
  if (category === 'All') {
    return disciplines;
  }
  return disciplines.filter((item) => item.id === category);
}

export function validateWaitlistForm(
  values: WaitlistFormValues
): WaitlistValidationResult {
  const errors: Partial<Record<keyof WaitlistFormValues, string>> = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!values.email || !emailRegex.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  if (!values.jurisdiction || values.jurisdiction.trim().length < 2) {
    errors.jurisdiction = 'Please indicate your country or jurisdiction.';
  }

  if (!values.message || values.message.trim().length < 12) {
    errors.message =
      'Please share a brief statement of your interest (at least 12 characters).';
  }

  if (!values.acknowledgedNotice) {
    errors.acknowledgedNotice =
      'Please confirm that you understand this application is an expression of interest only.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateWaitlistReference(
  timestampMs: number = Date.now()
): string {
  const suffix = String(timestampMs).slice(-5);
  return `XDC-PA-${suffix}`;
}
