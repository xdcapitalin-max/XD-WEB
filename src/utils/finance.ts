export type CapabilityId =
  | 'Proprietary Trading'
  | 'Investment Management'
  | 'Research and Strategy';

export type BusinessCategory =
  | 'All'
  | 'Proprietary Trading'
  | 'Investment Management'
  | 'Research and Strategy';

export interface CorePrinciple {
  num: string;
  shortLabel: string;
  title: string;
  description: string;
  detail: string;
}

export interface CapabilityItem {
  id: CapabilityId;
  code: string;
  title: string;
  subheading: string;
  shortDescription: string;
  focusAreas: string[];
  tag: string;
}

export interface ApproachStage {
  num: string;
  label: string;
  title: string;
  description: string;
  checkpoint: string;
}

export interface ContactDialogueTopic {
  id: string;
  num: string;
  title: string;
  description: string;
  subject: string;
}

export const CONTACT_EMAIL = 'xdcapital.in@gmail.com';

export const BRAND_IDENTITY = {
  company: 'XD CAPITAL',
  heroHeadline: 'Independent Thinking. Disciplined Capital.',
  heroSupporting: 'Navigating Markets. Building Conviction.',
  heroDescription:
    'XD Capital is an emerging financial venture focused on proprietary trading and investment management, built around independent research, strategic thinking, disciplined execution and a structured approach to risk.',
  tagline: 'Independent Thinking. Disciplined Capital.',
  status: 'Planning to Launch',
  targetAudience: ['Individual investors', 'Institutional investors'],
  brandPhilosophy: [
    'Independent Thinking',
    'Disciplined Capital',
    'Research-led Decisions',
    'Risk Awareness',
  ],
  divisions: [
    'Proprietary Trading',
    'Investment Management',
    'Financial Research and Strategy',
  ],
};

export const PHILOSOPHY_FUNDAMENTALS: CorePrinciple[] = [
  {
    num: '01',
    shortLabel: 'Research',
    title: 'Research-led thinking',
    description:
      'Every market hypothesis begins with structured analysis, macroeconomic context, and independent verification before capital is considered.',
    detail:
      'Examining financial conditions, structural developments, and counter-arguments prior to forming a view.',
  },
  {
    num: '02',
    shortLabel: 'Execution',
    title: 'Disciplined execution',
    description:
      'Structured processes, predefined rules, and calm consistency matter more than reacting impulsively to short-term noise.',
    detail:
      'Translating research into action through deliberate preparation, measured sizing, and repeatable workflow controls.',
  },
  {
    num: '03',
    shortLabel: 'Risk',
    title: 'Risk awareness',
    description:
      'Understanding uncertainty and downside exposure is central to responsible capital stewardship across changing market regimes.',
    detail:
      'Evaluating potential adverse scenarios, liquidity conditions, and structural limits alongside any thesis.',
  },
];

export const CAPABILITIES_DATA: CapabilityItem[] = [
  {
    id: 'Proprietary Trading',
    code: 'A',
    title: 'Proprietary Trading',
    subheading: "Deploying the firm's own capital with structure and control.",
    shortDescription:
      "Managing and deploying the firm's own capital through structured trading strategies, market research and disciplined execution.",
    focusAreas: [
      'Financial market analysis',
      'Strategy development',
      'Trading execution',
      'Capital allocation',
      'Risk management',
      'Performance evaluation',
    ],
    tag: 'Proprietary',
  },
  {
    id: 'Investment Management',
    code: 'B',
    title: 'Investment Management',
    subheading: 'Planned capabilities for individual and institutional audiences.',
    shortDescription:
      'Developing investment management capabilities with a focus on research, portfolio strategy, capital allocation and investment discipline.',
    focusAreas: [
      'Investment research',
      'Portfolio strategy',
      'Asset allocation',
      'Risk assessment',
      'Investment monitoring',
      'Portfolio evaluation',
    ],
    tag: 'Management',
  },
  {
    id: 'Research and Strategy',
    code: 'C',
    title: 'Research and Strategy',
    subheading: 'The analytical foundation beneath every decision.',
    shortDescription:
      'Independent research and structured analysis form the foundation of our approach to identifying, evaluating and understanding financial opportunities.',
    focusAreas: [
      'Market structure analysis',
      'Macroeconomic research',
      'Thesis validation',
      'Scenario evaluation',
      'Risk & assumption review',
      'Strategic intelligence',
    ],
    tag: 'Research',
  },
];

export const INVESTMENT_APPROACH_STAGES: ApproachStage[] = [
  {
    num: '01',
    label: 'RESEARCH',
    title: 'Research',
    description:
      'Understand market conditions, financial information, trends and relevant economic developments.',
    checkpoint: 'Market context & primary data synthesis',
  },
  {
    num: '02',
    label: 'EVALUATION',
    title: 'Evaluation',
    description:
      'Evaluate opportunities, challenge assumptions and examine potential downside risks.',
    checkpoint: 'Thesis stress-testing & downside mapping',
  },
  {
    num: '03',
    label: 'EXECUTION',
    title: 'Execution',
    description:
      'Implement strategies through defined processes, appropriate controls and disciplined decision-making.',
    checkpoint: 'Structured deployment & control checks',
  },
  {
    num: '04',
    label: 'REVIEW',
    title: 'Review',
    description:
      'Evaluate decisions, monitor outcomes and continuously improve the investment process.',
    checkpoint: 'Outcome audit & process refinement',
  },
];

export const RISK_PILLARS: Array<{
  num: string;
  label: string;
  title: string;
  description: string;
  heightPct: number;
}> = [
  {
    num: '01',
    label: 'Research',
    title: 'Independent Research',
    description:
      'Objective evaluation of market drivers, structural forces, and primary financial data before action.',
    heightPct: 56,
  },
  {
    num: '02',
    label: 'Controls',
    title: 'Exposure Limits',
    description:
      'Structured position boundaries and predefined thresholds intended to contain concentration risk.',
    heightPct: 44,
  },
  {
    num: '03',
    label: 'Scenario',
    title: 'Downside Assessment',
    description:
      'Examining adverse market conditions, liquidity shifts, and correlation breaks prior to execution.',
    heightPct: 72,
  },
  {
    num: '04',
    label: 'Monitor',
    title: 'Continuous Monitoring',
    description:
      'Ongoing visibility into active exposures, changing conditions, and key thesis assumptions.',
    heightPct: 52,
  },
  {
    num: '05',
    label: 'Review',
    title: 'Process Governance',
    description:
      'Post-decision review focused on accountability, calibration, and disciplined long-term improvement.',
    heightPct: 88,
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'XD Capital is an emerging financial venture being developed with the ambition of bringing proprietary trading and investment management together under one disciplined financial platform.',
  'Our business vision is built around independent research, strategic market understanding, structured capital allocation and a strong awareness of risk.',
  "Through its planned proprietary trading activities, XD Capital aims to develop and implement trading strategies using the firm's own capital.",
  'Alongside this, the company intends to develop investment management capabilities designed to serve both individual and institutional audiences, subject to the appropriate regulatory framework, authorisations and business structure.',
  'Our long-term ambition is to build a sophisticated financial organisation supported by research, technology, governance and a consistent investment philosophy.',
  'XD Capital represents a commitment to independent thinking, disciplined capital and the pursuit of informed financial decisions.',
];

export const CONTACT_DIALOGUE_TOPICS: ContactDialogueTopic[] = [
  {
    id: 'general',
    num: '01',
    title: 'General & Venture Enquiries',
    description:
      'Direct correspondence regarding XD Capital, its vision, and upcoming launch plans.',
    subject: 'XD CAPITAL — General Enquiry',
  },
  {
    id: 'institutional',
    num: '02',
    title: 'Institutional Perspectives',
    description:
      'Early institutional introductions, governance dialogue, and long-term alignment.',
    subject: 'XD CAPITAL — Institutional Dialogue',
  },
  {
    id: 'research',
    num: '03',
    title: 'Research & Strategy Exchange',
    description:
      'Conversations on financial markets, analytical frameworks, and research collaboration.',
    subject: 'XD CAPITAL — Research & Strategy',
  },
  {
    id: 'partnerships',
    num: '04',
    title: 'Strategic & Technology Partnerships',
    description:
      'Exploring analytical infrastructure, systems, and long-horizon partnerships.',
    subject: 'XD CAPITAL — Strategic Partnership',
  },
];

export function filterCapabilities(
  capabilities: CapabilityItem[],
  category: BusinessCategory
): CapabilityItem[] {
  if (category === 'All') {
    return capabilities;
  }
  return capabilities.filter((item) => item.id === category);
}

export function buildContactMailto(subject?: string): string {
  if (!subject || !subject.trim()) {
    return `mailto:${CONTACT_EMAIL}`;
  }
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject.trim())}`;
}
