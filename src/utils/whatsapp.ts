import { SITE_CONFIG } from '../config/site.ts';
import { BUSINESS_INFO } from '../data/business.ts';
import type { BoathousePackage } from '../types/index.ts';
import {
  calculateEstimatedCost,
  formatBookingDate,
  formatInrPrice,
  formatMemberCount,
  formatPerPersonRate,
  parseIsoDate,
} from './format.ts';

const ALLOWED_PHONE_FORMAT = /^\+?[\d\s\-().]+$/;
const MIN_E164_DIGITS = 8;
const MAX_E164_DIGITS = 15;

export type PhoneValidationResult =
  | { valid: true; normalized: string }
  | { valid: false; normalized: ''; reason: string };

export type MemberValidationResult =
  | { valid: true; value: number }
  | { valid: false; value: null; reason: string };

export interface WhatsAppBookingInput {
  /** Overrides SITE_CONFIG.businessName when needed (e.g., tests). */
  businessName?: string;
  /** Selected package metadata (or null/undefined for a general enquiry). */
  selectedPackage?: Pick<
    BoathousePackage,
    'name' | 'priceInr' | 'priceUnit' | 'minMembers' | 'maxMembers'
  > | null;
  /** Explicit package label used when selectedPackage is not supplied. */
  packageName?: string | null;
  /**
   * Confirmed per-person ride rate in INR for general/standard enquiries.
   * Defaults to BUSINESS_INFO.pricing.rideCostPerPersonInr when selectedPackage is unset.
   * Pass null to explicitly omit ride pricing.
   */
  rideCostPerPersonInr?: number | null;
  /** Unit label paired with rideCostPerPersonInr (defaults to BUSINESS_INFO.pricing.unit). */
  rideCostUnit?: string | null;
  /** Customer-entered group size. */
  members: number | string | null | undefined;
  /** Optional ISO calendar date (YYYY-MM-DD). */
  preferredDate?: string | null;
  /** Optional customer name. */
  customerName?: string | null;
  /** Optional notes/requirements. */
  additionalRequirements?: string | null;
}

export type WhatsAppBookingResult =
  | {
      ok: true;
      url: string;
      phoneNumber: string;
      message: string;
    }
  | {
      ok: false;
      field: 'phone' | 'members' | 'date';
      error: string;
      message: string;
    };

/**
 * Strip common visual phone formatting characters without silently dropping letters.
 */
export function normalizePhoneInput(raw: string): string {
  return raw.trim().replace(/^\+/, '').replace(/[\s\-().]/g, '');
}

/**
 * Validate an international WhatsApp phone number (E.164 digits only, 8–15 digits,
 * must not start with 0). Rejects missing values and unexpected characters.
 */
export function validateWhatsAppNumber(raw: string | null | undefined): PhoneValidationResult {
  if (typeof raw !== 'string' || raw.trim().length === 0) {
    return {
      valid: false,
      normalized: '',
      reason: 'WhatsApp booking number is not configured.',
    };
  }

  const trimmed = raw.trim();
  if (!ALLOWED_PHONE_FORMAT.test(trimmed)) {
    return {
      valid: false,
      normalized: '',
      reason: 'WhatsApp number contains invalid characters.',
    };
  }

  const normalized = normalizePhoneInput(trimmed);
  if (!/^\d+$/.test(normalized)) {
    return {
      valid: false,
      normalized: '',
      reason: 'WhatsApp number must contain digits with a valid country code.',
    };
  }

  if (normalized.startsWith('0')) {
    return {
      valid: false,
      normalized: '',
      reason: 'WhatsApp number must start with a valid international country code, not 0.',
    };
  }

  if (normalized.length < MIN_E164_DIGITS || normalized.length > MAX_E164_DIGITS) {
    return {
      valid: false,
      normalized: '',
      reason: `WhatsApp number must be between ${MIN_E164_DIGITS} and ${MAX_E164_DIGITS} digits including country code.`,
    };
  }

  return { valid: true, normalized };
}

/**
 * Validate a customer-entered member count against positive integer rules and
 * any verified min/max limits defined on the selected package.
 */
export function validateMemberCount(
  members: number | string | null | undefined,
  limits?: Pick<BoathousePackage, 'minMembers' | 'maxMembers'> | null
): MemberValidationResult {
  let numericValue: number;

  if (typeof members === 'number') {
    numericValue = members;
  } else if (typeof members === 'string') {
    const trimmed = members.trim();
    if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
      return {
        valid: false,
        value: null,
        reason: 'Please enter a valid whole number of members.',
      };
    }
    numericValue = Number(trimmed);
  } else {
    return {
      valid: false,
      value: null,
      reason: 'Please enter the number of members.',
    };
  }

  if (!Number.isFinite(numericValue) || !Number.isInteger(numericValue) || numericValue < 1) {
    return {
      valid: false,
      value: null,
      reason: 'Number of members must be a whole number of at least 1.',
    };
  }

  if (
    typeof limits?.minMembers === 'number' &&
    Number.isInteger(limits.minMembers) &&
    limits.minMembers >= 1 &&
    numericValue < limits.minMembers
  ) {
    return {
      valid: false,
      value: null,
      reason: `Minimum ${limits.minMembers} ${limits.minMembers === 1 ? 'member is' : 'members are'} required for this package.`,
    };
  }

  if (
    typeof limits?.maxMembers === 'number' &&
    Number.isInteger(limits.maxMembers) &&
    limits.maxMembers >= 1 &&
    numericValue > limits.maxMembers
  ) {
    return {
      valid: false,
      value: null,
      reason: `Maximum ${limits.maxMembers} ${limits.maxMembers === 1 ? 'member is' : 'members are'} allowed for this package.`,
    };
  }

  return { valid: true, value: numericValue };
}

/**
 * Prepare a readable plain-text WhatsApp enquiry message.
 * - Includes package price ONLY when a verified positive finite INR price exists.
 * - Omits optional customer details cleanly when blank.
 * - Never sends messages automatically; customers review and send in WhatsApp.
 */
export function buildWhatsAppBookingMessage(input: WhatsAppBookingInput): string {
  const businessName =
    typeof input.businessName === 'string' && input.businessName.trim().length > 0
      ? input.businessName.trim()
      : SITE_CONFIG.businessName;

  const pkg = input.selectedPackage ?? null;
  const packageLabel =
    pkg?.name?.trim() || input.packageName?.trim() || 'General Enquiry';

  const lines: string[] = [
    `Hello ${businessName}, I would like to enquire about booking:`,
    '',
    `Package: ${packageLabel}`,
  ];

  const memberResult = validateMemberCount(input.members, pkg);

  if (
    pkg &&
    typeof pkg.priceInr === 'number' &&
    Number.isFinite(pkg.priceInr) &&
    pkg.priceInr > 0
  ) {
    lines.push(
      `Package Price: ${formatInrPrice(pkg.priceInr, { unit: pkg.priceUnit })}`
    );
    if (memberResult.valid) {
      lines.push(`Members: ${formatMemberCount(memberResult.value)}`);
    }
  } else {
    const resolvedRideRate =
      input.rideCostPerPersonInr !== undefined
        ? input.rideCostPerPersonInr
        : pkg
          ? null
          : BUSINESS_INFO.pricing.rideCostPerPersonInr;
    const resolvedUnit =
      typeof input.rideCostUnit === 'string'
        ? input.rideCostUnit
        : BUSINESS_INFO.pricing.unit;

    const hasRideRate =
      typeof resolvedRideRate === 'number' &&
      Number.isFinite(resolvedRideRate) &&
      resolvedRideRate > 0;

    if (hasRideRate) {
      lines.push(`Ride Cost: ${formatPerPersonRate(resolvedRideRate, resolvedUnit)}`);
    }

    if (memberResult.valid) {
      lines.push(`Members: ${formatMemberCount(memberResult.value)}`);
      if (hasRideRate) {
        const estimatedTotal = calculateEstimatedCost(resolvedRideRate, memberResult.value);
        if (estimatedTotal !== null) {
          lines.push(
            `Estimated Ride Cost: ${formatInrPrice(estimatedTotal)} (${formatInrPrice(resolvedRideRate)} × ${memberResult.value})`
          );
        }
      }
    }
  }

  if (typeof input.preferredDate === 'string' && input.preferredDate.trim().length > 0) {
    const formattedDate = formatBookingDate(input.preferredDate, '');
    if (formattedDate.length > 0) {
      lines.push(`Preferred Date: ${formattedDate}`);
    }
  }

  const customerName =
    typeof input.customerName === 'string' ? input.customerName.trim() : '';
  if (customerName.length > 0) {
    lines.push(`Name: ${customerName}`);
  }

  const requirements =
    typeof input.additionalRequirements === 'string'
      ? input.additionalRequirements.trim()
      : '';
  if (requirements.length > 0) {
    lines.push(`Additional Requirements: ${requirements}`);
  }

  lines.push('', 'Please share availability and booking details.');

  return lines.join('\n');
}

/**
 * Build a properly encoded https://wa.me/ click-to-chat URL.
 * Returns null if the WhatsApp number is missing or invalid so invalid URLs are never opened.
 */
export function buildWhatsAppUrl(
  whatsappNumber: string | null | undefined,
  message?: string | null
): string | null {
  const phoneCheck = validateWhatsAppNumber(whatsappNumber);
  if (!phoneCheck.valid) return null;

  const baseUrl = `https://wa.me/${phoneCheck.normalized}`;
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';
  if (trimmedMessage.length === 0) return baseUrl;

  return `${baseUrl}?text=${encodeURIComponent(trimmedMessage)}`;
}

/**
 * Validate booking fields + central WhatsApp number and generate the final click-to-chat link.
 * Defaults to SITE_CONFIG.whatsappNumber (single central configuration source).
 */
export function createWhatsAppBookingResult(
  input: WhatsAppBookingInput,
  whatsappNumber: string | null | undefined = SITE_CONFIG.whatsappNumber
): WhatsAppBookingResult {
  const message = buildWhatsAppBookingMessage(input);

  const phoneCheck = validateWhatsAppNumber(whatsappNumber);
  if (!phoneCheck.valid) {
    return {
      ok: false,
      field: 'phone',
      error: phoneCheck.reason,
      message,
    };
  }

  const memberCheck = validateMemberCount(input.members, input.selectedPackage ?? null);
  if (!memberCheck.valid) {
    return {
      ok: false,
      field: 'members',
      error: memberCheck.reason,
      message,
    };
  }

  if (typeof input.preferredDate === 'string' && input.preferredDate.trim().length > 0) {
    if (!parseIsoDate(input.preferredDate)) {
      return {
        ok: false,
        field: 'date',
        error: 'Please choose a valid preferred booking date (YYYY-MM-DD).',
        message,
      };
    }
  }

  const url = buildWhatsAppUrl(phoneCheck.normalized, message);
  if (!url) {
    return {
      ok: false,
      field: 'phone',
      error: 'Unable to construct a valid WhatsApp URL.',
      message,
    };
  }

  return {
    ok: true,
    url,
    phoneNumber: phoneCheck.normalized,
    message,
  };
}
