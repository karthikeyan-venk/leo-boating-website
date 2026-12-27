import type { SiteConfig } from '../types';

/**
 * Central site configuration — single source of truth for WhatsApp booking,
 * original promotional poster reference, promotional video ID, and SEO defaults.
 */
export const SITE_CONFIG: SiteConfig = {
  businessName: 'LEO Boating & Adventure',
  websiteUrl: 'https://www.leoboating.in',

  /**
   * Confirmed central WhatsApp booking number (country code + digits only).
   * Country code: +91 | Number: 88077 78733 | Format: 918807778733
   * Keep this as the single source of truth — do not duplicate across components.
   */
  whatsappNumber: '918807778733',
  whatsappConfigured: true,
  whatsappNote:
    'Configured centrally for customer WhatsApp booking enquiries. Messages are never sent automatically.',
  defaultCountryCode: '91',

  /**
   * Original supplied promotional poster (byte-identical copy of the supplied JPEG).
   * Displayed unmodified with original aspect ratio preserved (1131 x 1600 px) and
   * click-to-enlarge support. Do NOT crop, recreate, or AI-generate this poster.
   */
  promoPoster: {
    id: 'leo-boating-official-poster',
    src: '/images/leo-boating-poster.jpeg',
    title: 'LEO Boating & Adventure — Official Promotional Poster',
    alt: 'Original promotional poster for LEO Boating & Adventure, Puducherry, displaying: Package Include (Ocean Mouth, Mangrove Forest, Fishing Harbour, Arikamedu), Pre Booking For SUN SET, Timing 6:00 AM to 5:00 PM (Every Day), website www.leoboating.in, location next to Pondy Marina Beach, Vambakeerapalayam, phone numbers 88077 78733 and 99940 08832, Reg. No. 3798/Tourism/U5/2023, Approved by Department of Tourism, Pondicherry, and an online booking QR code.',
    caption:
      'Original promotional poster displayed unmodified in its natural portrait ratio (1131 × 1600). Click to view full size.',
    preserveAspectRatio: true,
    clickableToEnlarge: true,
    source: 'poster',
    fileInstructions:
      'Keep the original unmodified poster image at public/images/leo-boating-poster.jpeg without altering its content or aspect ratio.',
  },

  /**
   * Promotional YouTube video — left blank until the actual 11-character video ID
   * is provided in this config file.
   */
  promoVideo: {
    youtubeId: '',
    title: 'Promotional Video — LEO Boating & Adventure',
    description:
      'Our official promotional video will be published here soon. In the meantime, inspect the official poster or message us on WhatsApp for trip details.',
    durationLabel: null,
    posterImage: null,
    source: 'placeholder',
  },

  seo: {
    defaultTitle: 'LEO Boating & Adventure | Puducherry',
    defaultDescription:
      'LEO Boating & Adventure — Next to Pondy Marina Beach, Vambakeerapalayam, Puducherry. Poster-listed route: Ocean Mouth, Mangrove Forest, Fishing Harbour, and Arikamedu. Timing: 6:00 AM–5:00 PM, every day.',
    ogImage: '/images/leo-boating-poster.jpeg',
  },
};
