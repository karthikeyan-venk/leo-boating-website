import { useState } from 'react';
import { Anchor, Compass, Maximize2, MessageCircle, Minus, Phone, Plus, Trees, Waves } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BUSINESS_INFO } from '../data/business';
import { DESTINATIONS } from '../data/destinations';
import { calculateEstimatedCost, formatInrPrice, formatPerPersonRate } from '../utils/format';

interface HeroProps {
  onOpenBooking: (presetNote?: string, packageId?: string, presetMembers?: string) => void;
  onEnlargePoster: () => void;
}

const MIN_QUICK_GUESTS = 1;
const MAX_QUICK_GUESTS = 50;
const GUEST_PRESETS = [1, 2, 4, 6] as const;

const ROUTE_ICONS = [Trees, Anchor, Compass, Waves] as const;

/* Repeating seamless half-wave paths so horizontal tide drift loops cleanly without jumps */
const BACK_WAVE_PATH =
  'M0,50 C180,18 360,82 540,48 C720,14 900,80 1080,46 C1260,14 1350,36 1440,50 L1440,120 L0,120 Z';
const FRONT_WAVE_PATH =
  'M0,66 C240,26 480,104 720,66 C960,26 1200,104 1440,66 L1440,120 L0,120 Z';

export function Hero({ onOpenBooking, onEnlargePoster }: HeroProps) {
  const [guestCount, setGuestCount] = useState(2);
  const primaryPhone = BUSINESS_INFO.phones[0];
  const poster = SITE_CONFIG.promoPoster;
  const estimatedTotal = calculateEstimatedCost(
    BUSINESS_INFO.pricing.rideCostPerPersonInr,
    guestCount
  );

  const adjustGuests = (delta: number) => {
    setGuestCount((prev) => Math.min(MAX_QUICK_GUESTS, Math.max(MIN_QUICK_GUESTS, prev + delta)));
  };

  return (
    <section id="top" className="ocean-hero-bg relative overflow-hidden pt-[76px] text-white">
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pt-7 pb-10 sm:px-6 sm:pt-12 sm:pb-12 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-14 lg:pb-12">
        {/* Left: Sunlit sea typography + crisp floating charter fare ledger */}
        <div className="lg:col-span-7">
          <h1 className="max-w-[13ch] text-[clamp(2.5rem,1.55rem+3.2vw,4.35rem)] font-bold leading-[1.03] tracking-[-0.025em] text-white">
            LEO Boating{' '}
            <span className="font-semibold text-ocean-200">&amp; Adventure</span>
          </h1>

          <p className="mt-4 max-w-[50ch] text-base leading-[1.6] text-ocean-50/90 sm:mt-5 sm:leading-[1.65]">
            Departing beside{' '}
            <strong className="font-semibold text-white">
              Pondy Marina Beach, Vambakeerapalayam, Puducherry
            </strong>
            . Cruise across calm coastal waters to four poster-listed stops.
          </p>

          {/* Crisp surf-white charter fare ledger floating cleanly over the ocean backdrop */}
          <div className="mt-5 max-w-xl border-y-2 border-brass-500 bg-paper px-4 py-4 text-navy-950 sm:mt-7 sm:px-6 sm:py-5">
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-navy-900">
                  Estimate your ride
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <div
                    className="inline-flex items-center rounded-md border border-field-border bg-paper"
                    role="group"
                    aria-label="Number of guests"
                  >
                    <button
                      type="button"
                      onClick={() => adjustGuests(-1)}
                      disabled={guestCount <= MIN_QUICK_GUESTS}
                      aria-label="Decrease guests"
                      className="press-feedback inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-l-md text-navy-900 hover:bg-ocean-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <label htmlFor="hero-guest-count" className="visually-hidden">
                      Number of guests
                    </label>
                    <input
                      id="hero-guest-count"
                      type="number"
                      inputMode="numeric"
                      min={MIN_QUICK_GUESTS}
                      max={MAX_QUICK_GUESTS}
                      value={guestCount}
                      onChange={(event) => {
                        const parsed = Number.parseInt(event.target.value, 10);
                        if (!Number.isNaN(parsed)) {
                          setGuestCount(
                            Math.min(MAX_QUICK_GUESTS, Math.max(MIN_QUICK_GUESTS, parsed))
                          );
                        }
                      }}
                      className="stepper-input min-h-[44px] w-12 border-x border-rule bg-paper text-center text-base font-bold tabular-nums text-navy-900"
                    />
                    <button
                      type="button"
                      onClick={() => adjustGuests(1)}
                      disabled={guestCount >= MAX_QUICK_GUESTS}
                      aria-label="Increase guests"
                      className="press-feedback inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-r-md text-navy-900 hover:bg-ocean-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="hidden text-sm font-medium text-ink-muted sm:inline">
                    {guestCount === 1 ? 'guest' : 'guests'}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <p className="text-xs font-semibold tabular-nums text-brass-700">
                  {formatPerPersonRate(
                    BUSINESS_INFO.pricing.rideCostPerPersonInr,
                    BUSINESS_INFO.pricing.unit
                  )}
                </p>
                <p
                  className="mt-1 font-display text-[clamp(1.85rem,1.4rem+1.1vw,2.45rem)] font-bold leading-none tabular-nums text-navy-900"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <span className="visually-hidden">
                    Estimated total for {guestCount} {guestCount === 1 ? 'guest' : 'guests'}:{' '}
                  </span>
                  {estimatedTotal !== null ? formatInrPrice(estimatedTotal) : '—'}
                </p>
              </div>
            </div>

            <div
              className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-rule pt-3.5"
              role="group"
              aria-label="Quick guest presets"
            >
              <span className="mr-0.5 text-xs font-medium text-ink-subtle">Quick select:</span>
              {GUEST_PRESETS.map((preset) => {
                const isSelected = guestCount === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setGuestCount(preset)}
                    className={`press-feedback inline-flex min-h-[36px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border px-2.5 text-xs font-bold tabular-nums ${
                      isSelected
                        ? 'border-navy-900 bg-navy-900 text-white'
                        : 'border-rule-strong bg-canvas text-navy-900 hover:border-navy-900 hover:bg-sand'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking(undefined, undefined, String(guestCount))}
                className="press-feedback inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-5 py-3 text-sm font-semibold text-white hover:bg-vermilion-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </button>

              {primaryPhone && (
                <a
                  href={primaryPhone.telHref}
                  className="press-feedback inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-navy-900 bg-paper px-5 py-3 text-sm font-semibold tabular-nums text-navy-900 hover:bg-navy-900 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-ocean-700" aria-hidden="true" />
                  <span>Call {primaryPhone.display}</span>
                </a>
              )}
            </div>
          </div>

          {/* Grounded poster facts strip */}
          <dl className="mt-5 grid max-w-xl gap-x-6 gap-y-2.5 sm:mt-6 sm:grid-cols-[1.25fr_1fr_1.05fr] sm:gap-y-3">
            <div>
              <dt className="text-xs font-semibold text-ocean-200">Daily timing</dt>
              <dd className="mt-0.5 text-sm font-bold tabular-nums text-white">
                {BUSINESS_INFO.operatingHours.display}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-ocean-200">Sunset trips</dt>
              <dd className="mt-0.5 text-sm font-bold text-white">Pre-booking requested</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-ocean-200">Reg. No. (on poster)</dt>
              <dd className="mt-0.5 break-words text-sm font-bold tabular-nums text-white">
                {BUSINESS_INFO.credentials.registrationNumber}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Real unmodified promotional poster framed warmly against the ocean horizon */}
        <div className="lg:col-span-5">
          <figure className="mx-auto w-full max-w-[350px] lg:ml-auto lg:mr-0">
            <button
              type="button"
              onClick={onEnlargePoster}
              aria-label="Enlarge the original LEO Boating & Adventure promotional poster"
              className="poster-mat press-feedback group block w-full cursor-pointer rounded-sm bg-paper p-2.5 text-left"
            >
              <div className="aspect-[1131/1600] w-full overflow-hidden bg-sand">
                <img
                  src={poster.src}
                  alt={poster.alt}
                  width={1131}
                  height={1600}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="block h-full w-full object-contain"
                />
              </div>
              <span className="mt-2.5 flex items-center justify-between gap-2 px-0.5 text-xs font-semibold text-navy-900 transition-colors group-hover:text-vermilion-600">
                <span>View full-size poster &amp; QR</span>
                <Maximize2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </span>
            </button>
            <figcaption className="mt-3 text-center text-xs leading-relaxed text-ocean-50/85">
              Official promotional poster (1131 × 1600). Tap to inspect photos &amp; booking QR.
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Layered gentle animated ocean swell flowing into the deep-sea route strip */}
      <div className="relative h-14 w-full overflow-hidden leading-none sm:h-16 lg:h-20" aria-hidden="true">
        <div className="ocean-wave-track ocean-wave-slow absolute inset-x-0 bottom-0 h-full">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2 shrink-0">
            <path d={BACK_WAVE_PATH} fill="#7ad0df" fillOpacity="0.28" />
          </svg>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2 shrink-0">
            <path d={BACK_WAVE_PATH} fill="#7ad0df" fillOpacity="0.28" />
          </svg>
        </div>
        <div className="ocean-wave-track ocean-wave-gentle absolute inset-x-0 bottom-0 h-full">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2 shrink-0">
            <path d={FRONT_WAVE_PATH} fill="#032230" />
          </svg>
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-full w-1/2 shrink-0">
            <path d={FRONT_WAVE_PATH} fill="#032230" />
          </svg>
        </div>
      </div>

      {/* Static deep-ocean route strip */}
      <nav
        aria-label="Poster route stops"
        className="bg-navy-950 text-white"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3.5 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
            {DESTINATIONS.map((stop, idx) => {
              const Icon = ROUTE_ICONS[idx % ROUTE_ICONS.length];
              return (
                <li key={stop.id}>
                  <a
                    href="#destinations"
                    className="inline-flex min-h-[36px] items-center gap-2 text-white/95 transition-colors hover:text-brass-300"
                  >
                    <Icon className="h-4 w-4 text-ocean-300" aria-hidden="true" />
                    <span>{stop.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#packages"
            className="inline-flex min-h-[36px] items-center text-xs font-bold uppercase tracking-[0.1em] text-brass-300 tabular-nums transition-colors hover:text-white"
          >
            {formatPerPersonRate(
              BUSINESS_INFO.pricing.rideCostPerPersonInr,
              BUSINESS_INFO.pricing.unit
            )}
          </a>
        </div>
      </nav>
    </section>
  );
}
