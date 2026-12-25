import type { GalleryItem } from '../types';
import { SITE_CONFIG } from '../config/site';

/**
 * Editable gallery data.
 *
 * Starts with the original supplied promotional poster, preserved unmodified
 * with its original aspect ratio. Add real business photographs under
 * `public/images/` and append entries here as they are provided.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: SITE_CONFIG.promoPoster.id,
    src: SITE_CONFIG.promoPoster.src,
    alt: SITE_CONFIG.promoPoster.alt,
    title: SITE_CONFIG.promoPoster.title,
    caption: SITE_CONFIG.promoPoster.caption,
    category: 'promotional-poster',
    preserveAspectRatio: SITE_CONFIG.promoPoster.preserveAspectRatio,
    isPoster: true,
    source: 'poster',
  },
];

export const GALLERY_CATEGORIES: Array<{ id: 'all' | 'promotional-poster'; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'promotional-poster', label: 'Promotional Poster' },
];
