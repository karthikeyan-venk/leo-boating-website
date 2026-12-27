import type { BusinessInfo } from '../types/index.ts';
import { SITE_CONFIG } from '../config/site.ts';

/**
 * Editable business information for LEO Boating & Adventure.
 *
 * All poster-sourced values are preserved exactly as displayed on the supplied
 * promotional poster without claiming independent verification. Any detail not
 * present on the poster is left blank/null as an explicit placeholder.
 */
export const BUSINESS_INFO: BusinessInfo = {
  name: SITE_CONFIG.businessName,
  websiteUrl: SITE_CONFIG.websiteUrl,
  websiteLabel: 'www.leoboating.in',

  brandAssets: {
    logoSrc: null,
    logoPolicyNote:
      'Use the business branding and visual identity from the supplied poster (public/images/leo-boating-poster.jpeg). Do not invent a new logo.',
  },

  /** Not supplied on the poster — add approved brand copy when available. */
  tagline: null,
  aboutIntro: null,

  phones: [
    {
      id: 'phone-primary-listed',
      label: 'Phone (listed on poster · WhatsApp booking)',
      display: '88077 78733',
      digits: '8807778733',
      telHref: 'tel:+918807778733',
      whatsappConfirmed: true,
      source: 'poster',
    },
    {
      id: 'phone-secondary-listed',
      label: 'Phone (listed on poster)',
      display: '99940 08832',
      digits: '9994008832',
      telHref: 'tel:+919994008832',
      whatsappConfirmed: null,
      source: 'poster',
    },
  ],

  location: {
    display: 'Next to Pondy Marina Beach, Vambakeerapalayam, Puducherry',
    locality: 'Vambakeerapalayam',
    region: 'Puducherry',
    /** Unconfigured — add the verified Google Maps pin/share URL when supplied. */
    googleMapsUrl: '',
    source: 'poster',
  },

  operatingHours: {
    display: '6:00 AM–5:00 PM, every day',
    source: 'poster',
  },

  pricing: {
    rideCostPerPersonInr: 400,
    unit: 'per person',
    source: 'confirmed',
  },

  credentials: {
    registrationNumber: '3798/Tourism/U5/2023',
    tourismApprovalText: 'Approved by Department of Tourism, Pondicherry.',
    verificationNote:
      'Displayed as sourced from the supplied promotional poster. Independent verification is not claimed.',
    source: 'poster',
  },

  highlights: [
    {
      id: 'timing',
      label: 'Operating Timing (from poster)',
      value: '6:00 AM–5:00 PM, every day',
      source: 'poster',
    },
    {
      id: 'destinations-count',
      label: 'Poster-Listed Destinations',
      value: '4 Destinations',
      source: 'poster',
    },
    {
      id: 'registration',
      label: 'Registration (from poster)',
      value: '3798/Tourism/U5/2023',
      source: 'poster',
    },
  ],

  /** Empty until actual onboard/operator facilities are supplied and confirmed. */
  facilities: [],

  /** Empty until actual business-approved points are supplied. */
  whyChooseUs: [],

  /** Not displayed on the poster — optional placeholder. */
  email: '',

  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: '',
      handlePlaceholder: '[Add Instagram URL]',
      source: 'placeholder',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: '',
      handlePlaceholder: '[Add Facebook URL]',
      source: 'placeholder',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: '',
      handlePlaceholder: '[Add YouTube URL]',
      source: 'placeholder',
    },
  ],
};
