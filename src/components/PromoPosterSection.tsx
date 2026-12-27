import { Maximize2, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { DESTINATIONS } from '../data/destinations';
import { Reveal } from './Reveal';

interface PromoPosterSectionProps {
  onEnlargePoster: () => void;
  onOpenBooking: (presetNote?: string) => void;
}

export function PromoPosterSection({ onEnlargePoster, onOpenBooking }: PromoPosterSectionProps) {
  return (
    <section
      id="poster"
      className="ocean-deep-bg py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(1.95rem,1.4rem+1.7vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
              Official Poster Reference
            </h2>
            <p className="mt-4 max-w-[54ch] text-base leading-[1.65] text-white/85">
              Printed details transcribed verbatim from the supplied promotional poster. Open the
              full-resolution sheet anytime to view the original artwork, route photos, and online
              booking QR code.
            </p>

            <dl className="mt-8 divide-y divide-white/15 border-y border-white/15 text-sm">
              <div className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="font-semibold text-brass-300 sm:col-span-4">Package Include</dt>
                <dd className="text-pretty text-white/95 sm:col-span-8">
                  {DESTINATIONS.map((d) => d.name.replace(' ', '\u00A0')).join(' · ')}
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="font-semibold text-brass-300 sm:col-span-4">Timing</dt>
                <dd className="tabular-nums text-white/95 sm:col-span-8">
                  {BUSINESS_INFO.operatingHours.display}
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="font-semibold text-brass-300 sm:col-span-4">Sunset Notice</dt>
                <dd className="font-semibold text-white sm:col-span-8">
                  Pre Booking For SUN SET
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="font-semibold text-brass-300 sm:col-span-4">Printed Reg. No.</dt>
                <dd className="tabular-nums text-white/95 sm:col-span-8">
                  <span className="block font-semibold">
                    {BUSINESS_INFO.credentials.registrationNumber}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-white/80">
                    {BUSINESS_INFO.credentials.tourismApprovalText}{' '}
                    {BUSINESS_INFO.credentials.verificationNote}
                  </span>
                </dd>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="font-semibold text-brass-300 sm:col-span-4">Listed Numbers</dt>
                <dd className="flex flex-wrap gap-3 tabular-nums sm:col-span-8">
                  {BUSINESS_INFO.phones.map((phone) => (
                    <a
                      key={phone.id}
                      href={phone.telHref}
                      className="press-feedback inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 bg-navy-950 px-4 py-2 text-sm font-semibold text-white hover:border-brass-300 hover:text-brass-300"
                    >
                      <Phone className="h-4 w-4 text-brass-300" aria-hidden="true" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* High-contrast crisp white ticket card pops cleanly off the navy band */}
          <Reveal delayMs={60} className="lg:col-span-5">
            <div className="rounded-md bg-paper p-7 text-navy-950 sm:p-8">
              <h3 className="font-display text-[clamp(1.45rem,1.2rem+0.6vw,1.8rem)] font-bold leading-snug text-navy-900">
                Inspect the Original Sheet &amp; QR Code
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Zoom into the unmodified promotional poster (1131 × 1600 px) to view every route
                photograph and scan the printed online booking QR code.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={onEnlargePoster}
                  className="press-feedback inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-navy-900 bg-paper px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-navy-900 hover:text-white"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>Open Full-Size Poster</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenBooking('Interested in Pre Booking For SUN SET')}
                  className="press-feedback inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-5 py-3 text-sm font-semibold text-white hover:bg-vermilion-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
