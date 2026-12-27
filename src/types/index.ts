export type InformationSource = 'poster' | 'confirmed' | 'placeholder';

export interface PromoPosterConfig {
  id: string;
  src: string;
  title: string;
  alt: string;
  caption: string;
  preserveAspectRatio: true;
  clickableToEnlarge: true;
  source: 'poster';
  fileInstructions: string;
}

export interface PromoVideoConfig {
  youtubeId: string;
  title: string;
  description: string;
  durationLabel: string | null;
  posterImage: string | null;
  source: 'placeholder';
}

export interface SeoConfig {
  defaultTitle: string;
  defaultDescription: string;
  ogImage: string | null;
}

export interface SiteConfig {
  businessName: string;
  websiteUrl: string;
  /**
   * Central WhatsApp booking number (country code + digits only, e.g. "919876543210").
   * Intentionally left blank until confirmed which phone number (88077 78733 or
   * 99940 08832, or another number) handles WhatsApp bookings.
   */
  whatsappNumber: string;
  whatsappConfigured: boolean;
  whatsappNote: string;
  defaultCountryCode: string;
  promoPoster: PromoPosterConfig;
  promoVideo: PromoVideoConfig;
  seo: SeoConfig;
}

export interface PhoneContact {
  id: string;
  label: string;
  display: string;
  digits: string;
  telHref: string;
  whatsappConfirmed: boolean | null;
  source: InformationSource;
}

export interface SocialLink {
  id: 'instagram' | 'facebook' | 'youtube';
  label: string;
  url: string;
  handlePlaceholder: string;
  source: 'placeholder';
}

export interface BusinessHighlight {
  id: string;
  label: string;
  value: string;
  source: InformationSource;
}

export interface BusinessInfo {
  name: string;
  websiteUrl: string;
  websiteLabel: string;
  brandAssets: {
    logoSrc: string | null;
    logoPolicyNote: string;
  };
  tagline: string | null;
  aboutIntro: string | null;
  phones: PhoneContact[];
  location: {
    display: string;
    locality: string;
    region: string;
    googleMapsUrl: string;
    source: 'poster';
  };
  operatingHours: {
    display: string;
    source: 'poster';
  };
  pricing: {
    /** Confirmed ride cost per person in INR. Stored centrally here only. */
    rideCostPerPersonInr: number;
    unit: string;
    source: 'confirmed';
  };
  credentials: {
    registrationNumber: string;
    tourismApprovalText: string;
    verificationNote: string;
    source: 'poster';
  };
  highlights: BusinessHighlight[];
  facilities: string[];
  whyChooseUs: Array<{ id: string; title: string; description: string; source: 'placeholder' }>;
  email: string;
  socials: SocialLink[];
}

export interface Destination {
  id: string;
  name: string;
  description: string | null;
  tripDurationLabel: string | null;
  image: string | null;
  imageAlt: string;
  highlights: string[];
  source: 'poster';
  detailsStatus: 'awaiting-verified-details';
}

export interface BoathousePackage {
  id: string;
  name: string;
  tagline: string | null;
  /** Keep null until actual INR pricing is confirmed. */
  priceInr: number | null;
  /** e.g. "per trip" / "per person" / "per night" once confirmed. */
  priceUnit: string | null;
  minMembers: number | null;
  maxMembers: number | null;
  duration: string | null;
  facilities: string[];
  additionalInfo: string | null;
  placeholderNotice: string;
  isPlaceholder: true;
}

export type GalleryCategory = 'all' | 'promotional-poster';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  preserveAspectRatio: boolean;
  isPoster: boolean;
  source: InformationSource;
}
