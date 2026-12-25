import { ArrowDownRight, ArrowRight, Clock, MapPin, MessageCircle, ShieldCheck, Sunset } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { DESTINATIONS } from '../data/destinations';

interface HeroProps {
  onOpenBooking: (presetNote?: string) => void;
}

const ROUTE_ACCENTS = [
  'bg-mangrove-600',
  'bg-coastal-600',
  'bg-orange-500',
  'bg-gold-400',
] as const;

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="top"
      className="coastal-grid-bg relative overflow-hidden pt-[112px] pb-16 text-white sm:pt-[132px] sm:pb-24 lg:pt-[148px] lg:pb-28"
    >
      <div className="coastal-lines-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Subtle decorative coastal horizon arcs (pure CSS geometry, no invented logo) */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-gold-400/20 sm:h-[460px] sm:w-[460px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-60 w-60 rounded-full border border-orange-500/20 sm:h-[340px] sm:w-[340px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold-400/35 bg-gold-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-200">
            <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
            <span>Pondy Marina Beach · Puducherry</span>
          </div>

          <h1 className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {BUSINESS_INFO.name}
          </h1>

          <div className="mt-5 flex items-center gap-3" aria-hidden="true">
            <span className="h-1 w-14 rounded-full bg-orange-500" />
            <span className="h-1 w-8 rounded-full bg-gold-400" />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Boating enquiries next to Pondy Marina Beach, Vambakeerapalayam. The official
            promotional poster lists four stops —{' '}
            <strong className="font-semibold text-white">
              Ocean Mouth, Mangrove Forest, Fishing Harbour, and Arikamedu
            </strong>{' '}
            — with daily timings from 6:00 AM to 5:00 PM.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-orange-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition-colors hover:bg-orange-700 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
            </button>

            <a
              href="#poster"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-gold-400/60 hover:bg-white/15"
            >
              View Original Poster
              <ArrowRight className="h-4 w-4 text-gold-400" aria-hidden="true" />
            </a>
          </div>

          <dl className="mt-10 grid gap-4 border-t border-white/15 pt-7 text-sm sm:grid-cols-3">
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-200/90">
                <Clock className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                Daily Timing
              </dt>
              <dd className="mt-1.5 font-medium text-white">{BUSINESS_INFO.operatingHours.display}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-200/90">
                <Sunset className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
                Poster Notice
              </dt>
              <dd className="mt-1.5 font-medium text-white">Pre Booking For SUN SET</dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-200/90">
                <ShieldCheck className="h-3.5 w-3.5 text-coastal-400" aria-hidden="true" />
                Reg. No. (Poster)
              </dt>
              <dd className="mt-1.5 font-medium text-white">
                {BUSINESS_INFO.credentials.registrationNumber}
              </dd>
            </div>
          </dl>
        </div>

        {/* Editorial route overview panel — no fabricated destination photography */}
        <aside
          aria-label="Poster-listed boating route summary"
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl border border-white/15 bg-white/[0.07] p-6 shadow-2xl shadow-navy-950/50 backdrop-blur-md sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-400">
                  From Official Poster
                </p>
                <h2 className="mt-1 text-3xl font-semibold text-white">Package Include</h2>
              </div>
              <span className="rounded-full border border-orange-400/40 bg-orange-500/20 px-3 py-1 text-xs font-semibold text-orange-100">
                {DESTINATIONS.length} Stops
              </span>
            </div>

            <ol className="mt-5 space-y-3">
              {DESTINATIONS.map((destination, index) => (
                <li key={destination.id}>
                  <a
                    href="#destinations"
                    className="group flex min-h-[54px] items-center justify-between rounded-2xl border border-white/10 bg-navy-950/45 px-4 py-3 transition-colors hover:border-gold-400/45 hover:bg-navy-950/70"
                  >
                    <span className="flex items-center gap-3.5">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${ROUTE_ACCENTS[index % ROUTE_ACCENTS.length]}`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold tabular-nums text-white/55">
                        0{index + 1}
                      </span>
                      <span className="font-display text-2xl font-semibold tracking-wide text-white">
                        {destination.name}
                      </span>
                    </span>
                    <ArrowDownRight
                      className="h-4 w-4 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-gold-400"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-col gap-2 rounded-2xl border border-gold-400/25 bg-gold-400/10 p-4 text-xs leading-relaxed text-gold-50/95">
              <p className="font-semibold text-gold-200">
                Pre Booking For SUN SET · Open 6:00 AM–5:00 PM
              </p>
              <p className="text-white/75">
                Current package rates and trip timings are shared directly over WhatsApp or phone.
                Independent verification of poster-printed registration wording is not claimed.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
