import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SITE_CONFIG } from '../src/config/site.ts';
import { BUSINESS_INFO } from '../src/data/business.ts';
import { DESTINATIONS } from '../src/data/destinations.ts';
import {
  calculateEstimatedCost,
  formatBookingDate,
  formatDuration,
  formatInrPrice,
  formatMemberCount,
  formatMemberRange,
  formatOrFallback,
  formatPerPersonRate,
} from '../src/utils/format.ts';
import {
  buildWhatsAppBookingMessage,
  buildWhatsAppUrl,
  createWhatsAppBookingResult,
  validateMemberCount,
  validateWhatsAppNumber,
} from '../src/utils/whatsapp.ts';

// Synthetic test phone numbers (never duplicating the configured business number).
const SAMPLE_VALID_PHONE = '919876543210';

describe('format utilities', () => {
  it('formats verified INR prices and safely falls back when missing/invalid', () => {
    assert.equal(formatInrPrice(12500), '₹12,500');
    assert.equal(formatInrPrice(125000, { unit: 'per trip' }), '₹1,25,000 (per trip)');
    assert.equal(formatInrPrice(1999.5), '₹1,999.50');
    assert.equal(formatInrPrice(null), 'Price to be confirmed');
    assert.equal(formatInrPrice(undefined), 'Price to be confirmed');
    assert.equal(formatInrPrice(0), 'Price to be confirmed');
    assert.equal(formatInrPrice(-500), 'Price to be confirmed');
    assert.equal(formatInrPrice(Number.NaN), 'Price to be confirmed');
  });

  it('formats duration, member counts, member ranges, dates, and fallback text safely', () => {
    assert.equal(formatDuration('2 hours'), '2 hours');
    assert.equal(formatDuration('   '), 'Duration to be confirmed');
    assert.equal(formatDuration(null), 'Duration to be confirmed');

    assert.equal(formatMemberCount(1), '1 member');
    assert.equal(formatMemberCount(6), '6 members');
    assert.equal(formatMemberCount(0), 'Member count to be confirmed');

    assert.equal(formatMemberRange(2, 10), '2–10 members');
    assert.equal(formatMemberRange(4, 4), '4 members');
    assert.equal(formatMemberRange(2, null), 'Min. 2 members');
    assert.equal(formatMemberRange(null, 8), 'Up to 8 members');
    assert.equal(formatMemberRange(null, null), 'Group size to be confirmed');
    assert.equal(formatMemberRange(10, 4), 'Group size to be confirmed');

    assert.equal(formatBookingDate('2026-12-28'), '28 Dec 2026');
    assert.equal(formatBookingDate('2026-02-30'), 'Date to be confirmed');
    assert.equal(formatBookingDate(''), 'Date to be confirmed');

    assert.equal(formatOrFallback('  Calm waters '), 'Calm waters');
    assert.equal(formatOrFallback(null, 'Pending'), 'Pending');

    assert.equal(formatPerPersonRate(400, 'per person'), '₹400 per person');
    assert.equal(formatPerPersonRate(null), 'Price to be confirmed');
    assert.equal(calculateEstimatedCost(400, 1), 400);
    assert.equal(calculateEstimatedCost(400, 2), 800);
    assert.equal(calculateEstimatedCost(400, 4), 1600);
    assert.equal(calculateEstimatedCost(400, 6), 2400);
    assert.equal(calculateEstimatedCost(400, 0), null);
    assert.equal(calculateEstimatedCost(400, -1), null);
    assert.equal(calculateEstimatedCost(400, 1.5), null);
    assert.equal(calculateEstimatedCost(null, 4), null);
  });
});

describe('validateWhatsAppNumber', () => {
  it('accepts valid international numbers with or without common formatting', () => {
    assert.deepEqual(validateWhatsAppNumber('919876543210'), {
      valid: true,
      normalized: '919876543210',
    });
    assert.deepEqual(validateWhatsAppNumber('+91 98765-43210'), {
      valid: true,
      normalized: '919876543210',
    });
    assert.deepEqual(validateWhatsAppNumber('+1 (415) 555-0123'), {
      valid: true,
      normalized: '14155550123',
    });
    assert.equal(validateWhatsAppNumber(SITE_CONFIG.whatsappNumber).valid, true);
  });

  it('rejects empty, malformed, leading-zero, and out-of-range phone numbers', () => {
    assert.equal(validateWhatsAppNumber('').valid, false);
    assert.equal(validateWhatsAppNumber('   ').valid, false);
    assert.equal(validateWhatsAppNumber(null).valid, false);
    assert.equal(validateWhatsAppNumber('12345').valid, false);
    assert.equal(validateWhatsAppNumber('0919876543210').valid, false);
    assert.equal(validateWhatsAppNumber('9198765432101234').valid, false);
    assert.equal(validateWhatsAppNumber('91-98765-ABCDE').valid, false);
    assert.equal(validateWhatsAppNumber('++919876543210').valid, false);
  });
});

describe('validateMemberCount', () => {
  it('validates positive integers and respects package min/max bounds', () => {
    assert.deepEqual(validateMemberCount(4, { minMembers: 2, maxMembers: 8 }), {
      valid: true,
      value: 4,
    });
    assert.deepEqual(validateMemberCount('2', { minMembers: 2, maxMembers: 8 }), {
      valid: true,
      value: 2,
    });
    assert.deepEqual(validateMemberCount(8, { minMembers: 2, maxMembers: 8 }), {
      valid: true,
      value: 8,
    });

    assert.equal(validateMemberCount(0).valid, false);
    assert.equal(validateMemberCount(-3).valid, false);
    assert.equal(validateMemberCount(2.5).valid, false);
    assert.equal(validateMemberCount('abc').valid, false);
    assert.equal(validateMemberCount('').valid, false);
    assert.equal(validateMemberCount(null).valid, false);
    assert.equal(validateMemberCount(1, { minMembers: 2, maxMembers: 8 }).valid, false);
    assert.equal(validateMemberCount(9, { minMembers: 2, maxMembers: 8 }).valid, false);
  });
});

describe('WhatsApp message and URL generation', () => {
  it('generates a correctly encoded https://wa.me/ URL using special characters', () => {
    const result = createWhatsAppBookingResult(
      {
        businessName: 'LEO Boating & Adventure',
        selectedPackage: {
          name: 'Morning Cruise',
          priceInr: 4500,
          priceUnit: 'per trip',
          minMembers: 2,
          maxMembers: 10,
        },
        members: 4,
        preferredDate: '2026-12-28',
        customerName: 'Asha & Ravi',
        additionalRequirements: 'Early slot? Snacks + life jackets #quiet',
      },
      SAMPLE_VALID_PHONE
    );

    assert.equal(result.ok, true);
    if (!result.ok) return;

    assert.ok(result.url.startsWith(`https://wa.me/${SAMPLE_VALID_PHONE}?text=`));

    const parsedUrl = new URL(result.url);
    assert.equal(parsedUrl.origin, 'https://wa.me');
    assert.equal(parsedUrl.pathname, `/${SAMPLE_VALID_PHONE}`);
    assert.equal(parsedUrl.searchParams.get('text'), result.message);

    assert.match(result.message, /Package: Morning Cruise/);
    assert.match(result.message, /Package Price: ₹4,500 \(per trip\)/);
    assert.match(result.message, /Members: 4 members/);
    assert.match(result.message, /Preferred Date: 28 Dec 2026/);
    assert.match(result.message, /Name: Asha & Ravi/);
    assert.match(result.message, /Additional Requirements: Early slot\? Snacks \+ life jackets #quiet/);
  });

  it('uses central SITE_CONFIG.whatsappNumber by default', () => {
    const result = createWhatsAppBookingResult({
      packageName: 'Morning Cruise',
      members: 2,
    });

    assert.equal(result.ok, true);
    if (!result.ok) return;
    assert.equal(result.phoneNumber, SITE_CONFIG.whatsappNumber);
    assert.ok(result.url.startsWith(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=`));
  });

  it('safely refuses to generate an invalid URL when WhatsApp number is missing or invalid', () => {
    assert.equal(buildWhatsAppUrl('', 'Hello'), null);
    assert.equal(buildWhatsAppUrl('invalid-phone', 'Hello'), null);

    const missingResult = createWhatsAppBookingResult(
      { packageName: 'Sunset Cruise', members: 3 },
      ''
    );
    assert.equal(missingResult.ok, false);
    if (missingResult.ok) return;
    assert.equal(missingResult.field, 'phone');
  });

  it('omits package price when unconfirmed/missing/invalid', () => {
    const message = buildWhatsAppBookingMessage({
      selectedPackage: {
        name: 'Sunset Cruise',
        priceInr: null,
        priceUnit: null,
        minMembers: null,
        maxMembers: null,
      },
      members: 5,
    });

    assert.doesNotMatch(message, /Package Price:/);
    assert.match(message, /Package: Sunset Cruise/);
    assert.match(message, /Members: 5 members/);
  });

  it('omits optional customer name, date, and requirements cleanly when blank', () => {
    const message = buildWhatsAppBookingMessage({
      packageName: 'Private Group Charter',
      members: 1,
      preferredDate: '   ',
      customerName: '',
      additionalRequirements: null,
    });

    assert.doesNotMatch(message, /Preferred Date:/);
    assert.doesNotMatch(message, /Name:/);
    assert.doesNotMatch(message, /Additional Requirements:/);
    assert.doesNotMatch(message, /\n\n\n/);
    assert.match(message, /Members: 1 member/);
  });

  it('includes confirmed ₹400 per person rate and estimated ride cost for 1, 2, 4, and 6 people', () => {
    assert.equal(BUSINESS_INFO.pricing.rideCostPerPersonInr, 400);
    assert.equal(BUSINESS_INFO.pricing.unit, 'per person');

    const cases = [
      { members: 1, memberLine: 'Members: 1 member', expectedTotal: '₹400 (₹400 × 1)' },
      { members: 2, memberLine: 'Members: 2 members', expectedTotal: '₹800 (₹400 × 2)' },
      { members: 4, memberLine: 'Members: 4 members', expectedTotal: '₹1,600 (₹400 × 4)' },
      { members: 6, memberLine: 'Members: 6 members', expectedTotal: '₹2,400 (₹400 × 6)' },
    ];

    for (const testCase of cases) {
      const result = createWhatsAppBookingResult({
        packageName: 'General Boating Enquiry',
        members: testCase.members,
        preferredDate: '2026-12-30',
        customerName: 'Asha',
        additionalRequirements: 'Morning slot',
      });

      assert.equal(result.ok, true);
      if (!result.ok) continue;

      const parsedUrl = new URL(result.url);
      assert.equal(parsedUrl.origin, 'https://wa.me');
      assert.equal(parsedUrl.pathname, `/${SITE_CONFIG.whatsappNumber}`);
      assert.equal(parsedUrl.searchParams.get('text'), result.message);

      assert.match(result.message, /Ride Cost: ₹400 per person/);
      assert.ok(result.message.includes(testCase.memberLine));
      assert.ok(result.message.includes(`Estimated Ride Cost: ${testCase.expectedTotal}`));
      assert.match(result.message, /Preferred Date: 30 Dec 2026/);
      assert.match(result.message, /Name: Asha/);
      assert.match(result.message, /Additional Requirements: Morning slot/);
    }
  });

  it('omits ride cost and estimated total when rideCostPerPersonInr is explicitly null', () => {
    const message = buildWhatsAppBookingMessage({
      packageName: 'General Boating Enquiry',
      rideCostPerPersonInr: null,
      members: 4,
    });

    assert.doesNotMatch(message, /Ride Cost:/);
    assert.doesNotMatch(message, /Estimated Ride Cost:/);
    assert.match(message, /Members: 4 members/);
  });

  it('rejects invalid member counts and malformed booking dates', () => {
    const badMembers = createWhatsAppBookingResult(
      {
        selectedPackage: {
          name: 'Morning Cruise',
          priceInr: null,
          priceUnit: null,
          minMembers: 2,
          maxMembers: 6,
        },
        members: 1,
      },
      SAMPLE_VALID_PHONE
    );
    assert.equal(badMembers.ok, false);
    if (!badMembers.ok) assert.equal(badMembers.field, 'members');

    const badDate = createWhatsAppBookingResult(
      {
        packageName: 'Morning Cruise',
        members: 3,
        preferredDate: '2026-13-45',
      },
      SAMPLE_VALID_PHONE
    );
    assert.equal(badDate.ok, false);
    if (!badDate.ok) assert.equal(badDate.field, 'date');
  });
});

describe('poster destination data integrity', () => {
  it('keeps only the four poster destination names with no unverified descriptions, highlights, or durations', () => {
    assert.deepEqual(
      DESTINATIONS.map((d) => d.name),
      ['Mangrove Forest', 'Fishing Harbour', 'Arikamedu', 'Ocean Mouth']
    );
    for (const destination of DESTINATIONS) {
      assert.equal(destination.description, null);
      assert.equal(destination.tripDurationLabel, null);
      assert.deepEqual(destination.highlights, []);
      assert.equal(destination.source, 'poster');
    }
  });
});
