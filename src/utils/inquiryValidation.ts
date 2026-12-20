export const INTEREST_OPTIONS = [
  'Asset Management',
  'Fund Management',
  'Investment Management',
  'Proprietary Trading',
  'Strategic Capital Allocation',
  'General Inquiries',
  'Other',
] as const;

export type InquiryInterest = (typeof INTEREST_OPTIONS)[number];
export type InquiryStatus = 'new' | 'reviewing' | 'contacted' | 'closed';

export const COUNTRY_CODES = [
  { code: '+91', label: 'IN +91' },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+971', label: 'UAE +971' },
  { code: '+65', label: 'SG +65' },
  { code: '+41', label: 'CH +41' },
  { code: '+81', label: 'JP +81' },
  { code: '+852', label: 'HK +852' },
  { code: '+49', label: 'DE +49' },
  { code: '+61', label: 'AU +61' },
] as const;

// Constants synced with firestore.rules
export const INQUIRY_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 120,
  emailMin: 5,
  emailMax: 180,
  phoneMin: 6,
  phoneMax: 32,
  messageMin: 10,
  messageMax: 3000,
} as const;

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_REGEX = /^\+?[0-9\s\-()]{6,32}$/;

export interface InquiryDraft {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  interest: string;
  message: string;
  /** Honeypot field — must remain empty for real users */
  website?: string;
}

export interface InquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  interest: InquiryInterest;
  message: string;
}

export type InquiryErrors = Partial<Record<keyof InquiryDraft | 'form', string>>;

export function sanitizeInquiryDraft(draft: InquiryDraft): InquiryPayload {
  const cleanCode = draft.countryCode.trim();
  const cleanNum = draft.phoneNumber.trim();
  const combinedPhone = cleanNum
    ? cleanNum.startsWith('+')
      ? cleanNum
      : `${cleanCode} ${cleanNum}`.trim()
    : '';

  return {
    fullName: draft.fullName.trim().replace(/\s+/g, ' ').slice(0, INQUIRY_LIMITS.fullNameMax),
    email: draft.email.trim().toLowerCase().slice(0, INQUIRY_LIMITS.emailMax),
    phone: combinedPhone.slice(0, INQUIRY_LIMITS.phoneMax),
    country: 'Unspecified',
    interest: draft.interest.trim() as InquiryInterest,
    message: draft.message.trim().slice(0, INQUIRY_LIMITS.messageMax),
  };
}

export function validateInquiryDraft(draft: InquiryDraft): {
  valid: boolean;
  isSpam: boolean;
  errors: InquiryErrors;
  payload: InquiryPayload;
} {
  if (draft.website && draft.website.trim().length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: {},
      payload: sanitizeInquiryDraft(draft),
    };
  }

  const payload = sanitizeInquiryDraft(draft);
  const errors: InquiryErrors = {};

  if (payload.fullName.length < INQUIRY_LIMITS.fullNameMin) {
    errors.fullName = 'Please enter your full name.';
  } else if (payload.fullName.length > INQUIRY_LIMITS.fullNameMax) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  if (!payload.email) {
    errors.email = 'Please enter your email address.';
  } else if (payload.email.length < INQUIRY_LIMITS.emailMin || !EMAIL_REGEX.test(payload.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!draft.phoneNumber.trim()) {
    errors.phoneNumber = 'Please enter your phone number.';
  } else if (
    payload.phone.length < INQUIRY_LIMITS.phoneMin ||
    !PHONE_REGEX.test(payload.phone)
  ) {
    errors.phoneNumber = 'Please enter a valid phone number.';
  }

  if (!INTEREST_OPTIONS.includes(payload.interest as InquiryInterest)) {
    errors.interest = 'Please select an area of interest.';
  }

  if (payload.message.length < INQUIRY_LIMITS.messageMin) {
    errors.message = 'Please include a brief message (at least 10 characters).';
  } else if (payload.message.length > INQUIRY_LIMITS.messageMax) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
    payload,
  };
}
