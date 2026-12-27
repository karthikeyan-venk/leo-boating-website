import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';
import type { GalleryCategory, GalleryItem } from '../types';
import { Reveal } from './Reveal';

interface GallerySectionProps {
  onOpenLightbox: (items: GalleryItem[], initialIndex: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');

  const filteredItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.95rem,1.4rem+1.7vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy-900">
                Gallery
              </h2>
              <p className="mt-4 max-w-[54ch] text-base leading-[1.65] text-ink-muted">
                Starting with the unmodified promotional poster. Genuine photographs of the boats
                and each stop on the route will be added here as they become available.
              </p>
            </div>

            {GALLERY_CATEGORIES.length > 1 && (
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery items">
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCategory(category.id)}
                      className={`press-feedback min-h-[44px] cursor-pointer rounded-md border px-4 py-2 text-xs font-semibold tracking-[0.04em] ${
                        isActive
                          ? 'border-navy-900 bg-navy-900 text-white'
                          : 'border-field-border bg-paper text-navy-900 hover:border-navy-900 hover:bg-sand'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 md:grid-cols-12 lg:gap-14">
          {filteredItems.map((item, index) => (
            <Reveal key={item.id} delayMs={index * 40} className="md:col-span-5">
              <figure className="flex flex-col">
                <div className="rounded-sm bg-sand p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(filteredItems, index)}
                    aria-label={`View larger image: ${item.title}`}
                    className="poster-mat press-feedback group block w-full cursor-pointer rounded-sm border border-rule bg-paper p-2.5 text-left"
                  >
                    <div
                      className={`w-full overflow-hidden bg-sand ${
                        item.isPoster ? 'aspect-[1131/1600]' : 'aspect-[4/3]'
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={item.isPoster ? 1131 : undefined}
                        height={item.isPoster ? 1600 : undefined}
                        loading="lazy"
                        decoding="async"
                        className={`block h-full w-full ${
                          item.preserveAspectRatio ? 'object-contain' : 'object-cover'
                        }`}
                      />
                    </div>
                    <span className="mt-2.5 flex items-center justify-between gap-2 px-0.5 text-xs font-semibold text-navy-900 transition-colors group-hover:text-vermilion-600">
                      <span>Open full size</span>
                      <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </button>
                </div>
                <figcaption className="mt-4">
                  <p className="font-display text-xl font-bold text-navy-900">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{item.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}

          <Reveal delayMs={60} className="md:col-span-7">
            <div className="border-t-2 border-navy-900 pt-7 md:border-l-2 md:border-t-0 md:pl-10 md:pt-0">
              <Camera className="h-7 w-7 text-vermilion-600" aria-hidden="true" />
              <h3 className="mt-4 font-display text-[clamp(1.45rem,1.2rem+0.6vw,1.9rem)] font-bold text-navy-900">
                Real route photographs coming soon
              </h3>
              <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-ink-muted">
                We intentionally avoid stock or AI-generated destination imagery. Unedited photos
                from the operator will appear here covering:
              </p>
              <ul className="mt-5 grid max-w-md grid-cols-2 gap-x-6 gap-y-2.5 border-t border-rule pt-4 text-sm font-semibold text-navy-900">
                {DESTINATIONS.map((destination) => (
                  <li key={destination.id} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brass-500" aria-hidden="true" />
                    <span>{destination.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
