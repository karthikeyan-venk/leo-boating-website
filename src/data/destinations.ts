import type { Destination } from '../types';

/**
 * Editable destination list using only the four destinations displayed on the
 * supplied LEO Boating & Adventure promotional poster.
 *
 * Descriptions, trip durations, activities, facilities, and destination images
 * are intentionally left unset/null until verified information and real photos
 * are supplied.
 */
export const DESTINATIONS: Destination[] = [
  {
    id: 'mangrove-forest',
    name: 'Mangrove Forest',
    description: null,
    tripDurationLabel: null,
    image: null,
    imageAlt: 'Mangrove Forest — destination listed on the LEO Boating & Adventure poster',
    highlights: [],
    source: 'poster',
    detailsStatus: 'awaiting-verified-details',
  },
  {
    id: 'fishing-harbour',
    name: 'Fishing Harbour',
    description: null,
    tripDurationLabel: null,
    image: null,
    imageAlt: 'Fishing Harbour — destination listed on the LEO Boating & Adventure poster',
    highlights: [],
    source: 'poster',
    detailsStatus: 'awaiting-verified-details',
  },
  {
    id: 'arikamedu',
    name: 'Arikamedu',
    description: null,
    tripDurationLabel: null,
    image: null,
    imageAlt: 'Arikamedu — destination listed on the LEO Boating & Adventure poster',
    highlights: [],
    source: 'poster',
    detailsStatus: 'awaiting-verified-details',
  },
  {
    id: 'ocean-mouth',
    name: 'Ocean Mouth',
    description: null,
    tripDurationLabel: null,
    image: null,
    imageAlt: 'Ocean Mouth — destination listed on the LEO Boating & Adventure poster',
    highlights: [],
    source: 'poster',
    detailsStatus: 'awaiting-verified-details',
  },
];
