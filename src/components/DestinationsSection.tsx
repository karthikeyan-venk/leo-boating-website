import { Anchor, ArrowRight, Compass, Trees, Waves } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { Reveal } from './Reveal';

interface DestinationsSectionProps {
  onOpenBooking: (presetNote?: string) => void;
}

/* Poster-derived coastal stop themes — solid high-contrast colour headers, zero gradients */
const STOP_THEMES = [
  { icon: Trees, headerBg: 'bg-mangrove-600 text-white' },
  { icon: Anchor, headerBg: 'bg-coastal-600 text-white' },
  { icon: Compass, headerBg: 'bg-vermilion-700 text-white' },
  { icon: Waves, headerBg: 'bg-navy-900 text-white' },
] as const;

export function DestinationsSection({ onOpenBooking }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="bg-sand py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.95rem,1.4rem+1.7vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy-900">
                Destinations on the Poster
              </h2>
              <p className="mt-4 max-w-[46ch] text-base leading-[1.65] text-ink-muted">
                Four stops appear under{' '}
                <strong className="font-semibold text-navy-900">Package Include</strong> on the
                official promotional poster. Verified descriptions and standalone photos will be
                published once confirmed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('Enquiry about the full poster route')}
              className="press-feedback inline-flex min-h-[46px] w-fit cursor-pointer items-center gap-2 rounded-md border border-navy-900 bg-paper px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white"
            >
              <span>Ask about route timing</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Crisp colour-coded harbour stop plates echoing the poster's four scenes */}
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.map((destination, index) => {
            const theme = STOP_THEMES[index % STOP_THEMES.length];
            const Icon = theme.icon;

            return (
              <li key={destination.id}>
                <Reveal delayMs={index * 40} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-sm border border-rule-strong bg-paper">
                    <div className={`px-5 py-6 ${theme.headerBg}`}>
                      <Icon className="h-6 w-6 text-white/95" aria-hidden="true" />
                      <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white">
                        {destination.name}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-6 p-5">
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {destination.description ??
                          'Route description and standalone photo pending confirmation.'}
                      </p>

                      <div className="flex flex-col gap-2 border-t border-rule pt-4">
                        <span className="text-xs font-medium text-ink-subtle">
                          {destination.tripDurationLabel ?? 'Duration confirmed on enquiry'}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenBooking(`Interested in visiting: ${destination.name}`)
                          }
                          className="editorial-link inline-flex min-h-[44px] w-fit cursor-pointer items-center gap-1.5 text-sm font-bold text-navy-900"
                        >
                          <span>Enquire</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
