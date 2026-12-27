const INR_INTEGER_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const INR_DECIMAL_FORMATTER = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const EN_IN_DATE_FORMATTER = new Intl.DateTimeFormat('en-IN', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export interface FormatPriceOptions {
  /** Optional unit label appended when a verified price exists, e.g. "per trip". */
  unit?: string | null;
  /** Safe text returned when the price is missing, zero, negative, or invalid. */
  fallback?: string;
}

/**
 * Return trimmed text if non-empty, otherwise a safe placeholder/fallback label.
 */
export function formatOrFallback(
  value: string | null | undefined,
  fallback = 'To be confirmed'
): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

/**
 * Format a verified positive INR amount using Indian digit grouping.
 * Returns the fallback label when the price is null, undefined, non-finite, or <= 0.
 */
export function formatInrPrice(
  priceInr: number | null | undefined,
  options: FormatPriceOptions = {}
): string {
  const { unit = null, fallback = 'Price to be confirmed' } = options;

  if (typeof priceInr !== 'number' || !Number.isFinite(priceInr) || priceInr <= 0) {
    return fallback;
  }

  const formatted = Number.isInteger(priceInr)
    ? INR_INTEGER_FORMATTER.format(priceInr)
    : INR_DECIMAL_FORMATTER.format(priceInr);

  const trimmedUnit = typeof unit === 'string' ? unit.trim() : '';
  return trimmedUnit.length > 0 ? `${formatted} (${trimmedUnit})` : formatted;
}

/**
 * Format a confirmed per-person ride rate without parentheses, e.g. "₹400 per person".
 */
export function formatPerPersonRate(
  rateInr: number | null | undefined,
  unit = 'per person',
  fallback = 'Price to be confirmed'
): string {
  if (typeof rateInr !== 'number' || !Number.isFinite(rateInr) || rateInr <= 0) {
    return fallback;
  }
  const formatted = formatInrPrice(rateInr, { fallback });
  const trimmedUnit = unit.trim();
  return trimmedUnit.length > 0 ? `${formatted} ${trimmedUnit}` : formatted;
}

/**
 * Calculate an estimated total cost as rate × whole number of members.
 * Returns null when either value is missing or invalid.
 */
export function calculateEstimatedCost(
  ratePerPersonInr: number | null | undefined,
  members: number | null | undefined
): number | null {
  if (
    typeof ratePerPersonInr !== 'number' ||
    !Number.isFinite(ratePerPersonInr) ||
    ratePerPersonInr <= 0 ||
    typeof members !== 'number' ||
    !Number.isInteger(members) ||
    members < 1
  ) {
    return null;
  }
  return ratePerPersonInr * members;
}

/**
 * Format a duration string safely, falling back cleanly when unconfirmed.
 */
export function formatDuration(
  duration: string | null | undefined,
  fallback = 'Duration to be confirmed'
): string {
  return formatOrFallback(duration, fallback);
}

/**
 * Format a single positive integer member count ("1 member", "4 members").
 */
export function formatMemberCount(
  count: number | null | undefined,
  fallback = 'Member count to be confirmed'
): string {
  if (typeof count !== 'number' || !Number.isInteger(count) || count < 1) {
    return fallback;
  }
  return count === 1 ? '1 member' : `${count} members`;
}

/**
 * Format a package's minimum/maximum member limits safely across partial data.
 */
export function formatMemberRange(
  minMembers: number | null | undefined,
  maxMembers: number | null | undefined,
  fallback = 'Group size to be confirmed'
): string {
  const hasMin = typeof minMembers === 'number' && Number.isInteger(minMembers) && minMembers >= 1;
  const hasMax = typeof maxMembers === 'number' && Number.isInteger(maxMembers) && maxMembers >= 1;

  if (!hasMin && !hasMax) return fallback;

  if (hasMin && hasMax) {
    if (minMembers === maxMembers) {
      return formatMemberCount(minMembers, fallback);
    }
    if (minMembers < maxMembers) {
      return `${minMembers}–${maxMembers} members`;
    }
    return fallback;
  }

  if (hasMin) {
    return `Min. ${formatMemberCount(minMembers, fallback)}`;
  }

  return `Up to ${formatMemberCount(maxMembers, fallback)}`;
}

/**
 * Parse and validate an ISO calendar date string (YYYY-MM-DD) without timezone drift.
 * Returns a UTC Date instance if valid, or null otherwise.
 */
export function parseIsoDate(isoDate: string | null | undefined): Date | null {
  if (typeof isoDate !== 'string') return null;
  const trimmed = isoDate.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const utcDate = new Date(Date.UTC(year, month - 1, day));
  if (
    utcDate.getUTCFullYear() !== year ||
    utcDate.getUTCMonth() !== month - 1 ||
    utcDate.getUTCDate() !== day
  ) {
    return null;
  }

  return utcDate;
}

/**
 * Format an ISO calendar date (YYYY-MM-DD) in en-IN style (e.g. "28 Dec 2026").
 * Returns fallback when blank or invalid.
 */
export function formatBookingDate(
  isoDate: string | null | undefined,
  fallback = 'Date to be confirmed'
): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return fallback;
  return EN_IN_DATE_FORMATTER.format(parsed);
}
