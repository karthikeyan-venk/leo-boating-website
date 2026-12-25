import { Anchor, ArrowRight, Compass, Trees, Waves } from 'lucide-react';
import { DESTINATIONS } from '../data/destinations';
import { Reveal } from './Reveal';

interface DestinationsSectionProps {
  onOpenBooking: (presetNote?: string) => void;
}

const DESTINATION_STYLES = [
  {
    icon: Trees,
    bar: 'bg-mangrove-600',
    surface: 'from-mangrove-50 via-white to-white',
    badge: 'bg-mangrove-50 text-mangrove-700 border-mangrove-600/20',
    iconBox: 'bg-mangrove-600 text-white',
    num: 'text-mangrove-700/20',
  },
  {
    icon: Anchor,
    bar: 'bg-coastal-600',
    surface: 'from-coastal-50 via-white to-white',
    badge: 'bg-coastal-50 text-coastal-700 border-coastal-600/20',
    iconBox: 'bg-coastal-600 text-white',
    num: 'text-coastal-700/20',
  },
  {
    icon: Compass,
    bar: 'bg-orange-500',
    surface: 'from-orange-50 via-white to-white',
    badge: 'bg-orange-50 text-orange-700 border-orange-500/25',
    iconBox: 'bg-orange-600 text-white',
    num: 'text-orange-600/20',
  },
  {
    icon: Waves,
    bar: 'bg-navy-900',
    surface: 'from-gold-50 via-white to-white',
    badge: 'bg-navy-50 text-navy-900 border-navy-900/15',
    iconBox: 'bg-navy-900 text-gold-400',
    num: 'text-navy-900/15',
  },
] as const;

export function DestinationsSection({ onOpenBooking }: DestinationsSectionProps) {
  return (
    <section id="destinations" className="bg-surface-cool py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">
                Poster-Listed Route
              </p>
              <h2 className="mt-3 text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">
                Destinations on the Poster
              </h2>
              <p className="mt-4 text-base leading-relaxed text-navy-950/75">
                These four destinations are printed under{' '}
                <strong className="font-semibold text-navy-900">Package Include</strong> on the
                supplied LEO Boating &amp; Adventure poster. Verified descriptions, trip durations,
                and individual photographs will be added once supplied.
              </p>
            </div>
            <a
              href="#poster"
              className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-navy-200 bg-white px-5 py-2 text-sm font-semibold text-navy-900 transition-colors hover:border-orange-500 hover:text-orange-600"
            >
              See Original Poster
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {DESTINATIONS.map((destination, index) => {
            const style = DESTINATION_STYLES[index % DESTINATION_STYLES.length];
            const Icon = style.icon;
            const orderLabel = `0${index + 1}`;

            return (
              <Reveal key={destination.id} delayMs={index * 60}>
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-navy-100 bg-gradient-to-br ${style.surface} p-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:p-8`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-1.5 ${style.bar}`}
                    aria-hidden="true"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm ${style.iconBox}`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-display text-5xl font-bold leading-none tabular-nums ${style.num}`}
                        aria-hidden="true"
                      >
                        {orderLabel}
                      </span>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${style.badge}`}
                      >
                        Listed on Poster
                      </span>
                    </div>

                    <h3 className="mt-4 text-3xl font-semibold text-navy-900 sm:text-4xl">
                      {destination.name}
                    </h3>

                    {destination.description ? (
                      <p className="mt-3 text-sm leading-relaxed text-navy-950/75">
                        {destination.description}
                      </p>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-navy-950/60">
                        Verified route description and standalone photography pending confirmation.
                      </p>
                    )}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-navy-100/80 pt-5">
                    <span className="text-xs font-medium text-navy-950/55">
                      {destination.tripDurationLabel ?? 'Duration confirmed on enquiry'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenBooking(`Interested in visiting: ${destination.name}`)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-orange-50 hover:text-orange-700 cursor-pointer"
                    >
                      Enquire
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
