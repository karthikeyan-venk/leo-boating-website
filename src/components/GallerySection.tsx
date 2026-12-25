import { useState } from 'react';
import { Camera, Maximize2 } from 'lucide-react';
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
    <section id="gallery" className="bg-surface-warm py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">
                Gallery
              </p>
              <h2 className="mt-3 text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">
                Official Poster &amp; Photos
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy-950/75">
                Starts with the unmodified original promotional poster. Standalone photographs can
                be added under <code className="rounded bg-navy-100 px-1.5 py-0.5 text-xs text-navy-900">public/images/</code> and{' '}
                <code className="rounded bg-navy-100 px-1.5 py-0.5 text-xs text-navy-900">src/data/gallery.ts</code>.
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
                      className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-navy-900 text-white shadow-sm'
                          : 'border border-navy-200 bg-white text-navy-900 hover:border-orange-500 hover:text-orange-600'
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

        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-12">
          {filteredItems.map((item, index) => (
            <Reveal
              key={item.id}
              delayMs={index * 60}
              className="md:col-span-5"
            >
              <figure className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white p-3 shadow-sm">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(filteredItems, index)}
                  aria-label={`View larger image: ${item.title}`}
                  className="group relative block overflow-hidden rounded-2xl bg-navy-50 cursor-pointer"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.isPoster ? 1131 : undefined}
                    height={item.isPoster ? 1600 : undefined}
                    loading="lazy"
                    decoding="async"
                    className={`block w-full transition-transform duration-300 group-hover:scale-[1.015] ${
                      item.preserveAspectRatio ? 'h-auto object-contain' : 'aspect-[4/3] object-cover'
                    }`}
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy-950/85 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-orange-600">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Enlarge
                  </span>
                </button>
                <figcaption className="mt-3 px-2 pb-1">
                  <p className="font-display text-2xl font-semibold text-navy-900">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-navy-950/65">{item.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}

          <Reveal delayMs={100} className="md:col-span-7">
            <div className="flex h-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-navy-200 bg-white/70 p-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-800">
                <Camera className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-3xl font-semibold text-navy-900">
                More Real Photos Coming Soon
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-950/70">
                To keep every image authentic, this gallery does not use stock or AI-generated
                destination pictures. Genuine photos of the boats, Mangrove Forest, Fishing
                Harbour, Arikamedu, and Ocean Mouth will appear here as soon as they are provided.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
