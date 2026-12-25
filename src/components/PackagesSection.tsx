import { CheckCircle2, Clock, MessageCircle, Phone, Sunset } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { DESTINATIONS } from '../data/destinations';
import { PACKAGES } from '../data/packages';
import { formatDuration, formatInrPrice, formatMemberRange } from '../utils/format';
import { Reveal } from './Reveal';

interface PackagesSectionProps {
  onOpenBooking: (presetNote?: string, packageId?: string) => void;
}

export function PackagesSection({ onOpenBooking }: PackagesSectionProps) {
  // Strictly hide unconfirmed placeholder package slots from public display.
  const confirmedPackages = PACKAGES.filter(
    (pkg) => !pkg.isPlaceholder && pkg.priceInr !== null
  );

  return (
    <section id="packages" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">
              Direct WhatsApp Booking
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">
              Explore Our Boating Packages
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-950/75">
              Pricing, trip durations, and group capacities are confirmed directly via WhatsApp or
              phone. Below is the exact route information shown on the official promotional poster.
            </p>
          </div>
        </Reveal>

        {confirmedPackages.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {confirmedPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="flex h-full flex-col rounded-3xl border border-navy-100 bg-surface-cool p-7 shadow-sm"
              >
                <h3 className="text-3xl font-semibold text-navy-900">{pkg.name}</h3>
                {pkg.tagline && <p className="mt-1 text-sm text-navy-950/70">{pkg.tagline}</p>}
                <p className="mt-5 text-3xl font-bold text-orange-600">
                  {formatInrPrice(pkg.priceInr, { unit: pkg.priceUnit })}
                </p>
                <dl className="mt-4 space-y-1.5 text-sm text-navy-950/80">
                  <div>
                    <dt className="inline font-semibold text-navy-900">Members: </dt>
                    <dd className="inline">{formatMemberRange(pkg.minMembers, pkg.maxMembers)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-navy-900">Duration: </dt>
                    <dd className="inline">{formatDuration(pkg.duration)}</dd>
                  </div>
                </dl>
                {pkg.facilities.length > 0 && (
                  <ul className="mt-5 space-y-2 text-sm text-navy-950/80">
                    {pkg.facilities.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-mangrove-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {pkg.additionalInfo && (
                  <p className="mt-4 text-xs leading-relaxed text-navy-950/65">
                    {pkg.additionalInfo}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => onOpenBooking(undefined, pkg.id)}
                  className="mt-auto inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Book on WhatsApp
                </button>
              </article>
            ))}
          </div>
        ) : (
          <Reveal delayMs={60}>
            <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl border border-navy-100 bg-surface-cool shadow-lg shadow-navy-900/5">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-navy-900 px-6 py-4 text-white sm:px-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  Poster-Supported Boating Enquiry
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-100 ring-1 ring-orange-400/40">
                  <Sunset className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  Pre Booking For SUN SET
                </span>
              </div>

              <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-12 md:items-center">
                <div className="md:col-span-7">
                  <h3 className="text-3xl font-semibold text-navy-900 sm:text-4xl">
                    Package Include (From Poster)
                  </h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {DESTINATIONS.map((destination) => (
                      <li
                        key={destination.id}
                        className="flex items-center gap-2.5 rounded-2xl border border-navy-100 bg-white px-4 py-3 text-sm font-semibold text-navy-900"
                      >
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-mangrove-600"
                          aria-hidden="true"
                        />
                        <span>{destination.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-navy-950/80">
                    <span className="inline-flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-600" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-navy-900">Timing:</strong>{' '}
                        {BUSINESS_INFO.operatingHours.display}
                      </span>
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-navy-950/70">
                    No unconfirmed prices, trip durations, member limits, or overnight packages are
                    published here. Send a WhatsApp enquiry to receive current availability and
                    rates directly from {BUSINESS_INFO.name}.
                  </p>
                </div>

                <div className="flex flex-col gap-3 rounded-2xl border border-navy-100 bg-white p-6 md:col-span-5">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-navy-700">
                    Ask for Rates &amp; Slots
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Enquire on WhatsApp
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenBooking('Interested in Pre Booking For SUN SET')}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-navy-200 bg-navy-50 px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700 cursor-pointer"
                  >
                    <Sunset className="h-4 w-4 text-orange-600" aria-hidden="true" />
                    Sunset Pre-Booking Enquiry
                  </button>

                  <div className="mt-2 border-t border-navy-100 pt-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy-950/55">
                      Or Call Directly
                    </p>
                    <div className="mt-2 flex flex-col gap-1.5">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <a
                          key={phone.id}
                          href={phone.telHref}
                          className="inline-flex min-h-[38px] items-center gap-2 text-sm font-semibold text-navy-900 hover:text-orange-600"
                        >
                          <Phone className="h-4 w-4 text-coastal-600" aria-hidden="true" />
                          <span>{phone.display}</span>
                          {phone.whatsappConfirmed && (
                            <span className="rounded-full bg-mangrove-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-mangrove-700">
                              WhatsApp
                            </span>
                          )}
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
