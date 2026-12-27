import { Check, Clock, MessageCircle, Phone, Sunset } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { DESTINATIONS } from '../data/destinations';
import { PACKAGES } from '../data/packages';
import {
  calculateEstimatedCost,
  formatDuration,
  formatInrPrice,
  formatMemberRange,
  formatPerPersonRate,
} from '../utils/format';
import { Reveal } from './Reveal';

interface PackagesSectionProps {
  onOpenBooking: (presetNote?: string, packageId?: string, presetMembers?: string) => void;
}

const EXAMPLE_GROUP_SIZES = [2, 4, 6] as const;

export function PackagesSection({ onOpenBooking }: PackagesSectionProps) {
  // Strictly hide unconfirmed placeholder package slots from public display.
  const confirmedPackages = PACKAGES.filter(
    (pkg) => !pkg.isPlaceholder && pkg.priceInr !== null
  );

  return (
    <section id="packages" className="bg-canvas py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.95rem,1.4rem+1.7vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy-900">
              Fare &amp; Boating Packages
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.65] text-ink-muted">
              Confirmed ride cost is{' '}
              <strong className="font-semibold tabular-nums text-navy-900">
                {formatPerPersonRate(
                  BUSINESS_INFO.pricing.rideCostPerPersonInr,
                  BUSINESS_INFO.pricing.unit
                )}
              </strong>
              . Slot availability, trip duration, and group coordination are confirmed directly on
              WhatsApp or phone.
            </p>
          </div>
        </Reveal>

        {confirmedPackages.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {confirmedPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="flex h-full flex-col rounded-md border border-navy-900 bg-paper p-7"
              >
                <h3 className="text-2xl font-bold text-navy-900">{pkg.name}</h3>
                {pkg.tagline && <p className="mt-1 text-sm text-ink-muted">{pkg.tagline}</p>}
                <p className="mt-5 font-display text-3xl font-bold tabular-nums text-vermilion-600">
                  {formatInrPrice(pkg.priceInr, { unit: pkg.priceUnit })}
                </p>
                <dl className="mt-4 space-y-1.5 border-t border-rule pt-4 text-sm text-ink-muted">
                  <div>
                    <dt className="inline font-semibold text-navy-900">Members: </dt>
                    <dd className="inline tabular-nums">
                      {formatMemberRange(pkg.minMembers, pkg.maxMembers)}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-navy-900">Duration: </dt>
                    <dd className="inline">{formatDuration(pkg.duration)}</dd>
                  </div>
                </dl>
                {pkg.facilities.length > 0 && (
                  <ul className="mt-5 space-y-2 text-sm text-ink-muted">
                    {pkg.facilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-mangrove-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {pkg.additionalInfo && (
                  <p className="mt-4 text-xs leading-relaxed text-ink-subtle">
                    {pkg.additionalInfo}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => onOpenBooking(undefined, pkg.id)}
                  className="press-feedback mt-auto inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-5 py-3 text-sm font-semibold text-white hover:bg-vermilion-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </button>
              </article>
            ))}
          </div>
        ) : (
          <Reveal delayMs={40}>
            {/* Boarding Tariff sheet — crisp maritime header + sunlit brass fare column */}
            <div className="mt-10 overflow-hidden rounded-md border border-navy-900 bg-paper">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-navy-900 px-6 py-4 text-white sm:px-8">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  Boarding Tariff
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-brass-300">
                  <Sunset className="h-4 w-4" aria-hidden="true" />
                  <span>Pre Booking For SUN SET</span>
                </span>
              </div>

              <div className="grid divide-y divide-rule lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                <div className="p-6 sm:p-8 lg:col-span-7">
                  <h3 className="font-display text-[clamp(1.35rem,1.15rem+0.55vw,1.7rem)] font-bold text-navy-900">
                    Poster-Included Stops
                  </h3>
                  <ul className="mt-5 grid divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                    {DESTINATIONS.map((destination) => (
                      <li
                        key={destination.id}
                        className="flex items-center gap-3 py-3.5 text-sm font-semibold text-navy-900 sm:border-b sm:border-rule"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 text-mangrove-600"
                          aria-hidden="true"
                        />
                        <span>{destination.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm text-ink-muted">
                    <span className="inline-flex items-center gap-2 tabular-nums">
                      <Clock className="h-4 w-4 text-vermilion-600" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-navy-900">Timing:</strong>{' '}
                        {BUSINESS_INFO.operatingHours.display}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <Sunset className="h-4 w-4 text-brass-700" aria-hidden="true" />
                      <strong className="font-semibold text-navy-900">
                        Advance booking for sunset
                      </strong>
                    </span>
                  </div>

                  <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-ink-subtle">
                    Separate package tiers, trip durations, group limits, and overnight options are
                    not listed until confirmed directly by {BUSINESS_INFO.name}.
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-6 bg-brass-50/80 p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-brass-700">
                      Confirmed ride cost
                    </p>
                    <p className="mt-2 font-display text-[clamp(2.5rem,1.9rem+1.8vw,3.35rem)] font-bold leading-none tabular-nums text-navy-900">
                      {formatInrPrice(BUSINESS_INFO.pricing.rideCostPerPersonInr)}
                      <span className="ml-2 font-sans text-sm font-semibold text-ink-muted">
                        {BUSINESS_INFO.pricing.unit}
                      </span>
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
                      Select a common group size to open WhatsApp with your estimate ready.
                    </p>

                    <div
                      className="mt-4 flex flex-wrap gap-2"
                      aria-label="Quick group fare examples"
                    >
                      {EXAMPLE_GROUP_SIZES.map((count) => {
                        const total = calculateEstimatedCost(
                          BUSINESS_INFO.pricing.rideCostPerPersonInr,
                          count
                        );
                        if (total === null) return null;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => onOpenBooking(undefined, undefined, String(count))}
                            className="press-feedback inline-flex min-h-[38px] cursor-pointer items-center rounded-md border border-navy-900/25 bg-paper px-3 py-1.5 text-xs font-bold tabular-nums text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                          >
                            {count} guests: {formatInrPrice(total)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenBooking()}
                      className="press-feedback inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-5 py-3 text-sm font-semibold text-white hover:bg-vermilion-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Book on WhatsApp</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenBooking('Interested in Pre Booking For SUN SET')}
                      className="press-feedback inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-navy-900 bg-paper px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white"
                    >
                      <Sunset className="h-4 w-4" aria-hidden="true" />
                      <span>Sunset Pre-Booking</span>
                    </button>
                  </div>

                  <div className="border-t border-brass-500/35 pt-4">
                    <p className="text-xs font-semibold text-brass-700">Direct phone lines</p>
                    <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <a
                          key={phone.id}
                          href={phone.telHref}
                          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold tabular-nums text-navy-900 hover:text-vermilion-600"
                        >
                          <Phone className="h-4 w-4 text-coastal-600" aria-hidden="true" />
                          <span>{phone.display}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
