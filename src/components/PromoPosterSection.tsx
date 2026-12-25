import { Maximize2, MessageCircle, Phone, ShieldCheck, Sunset } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BUSINESS_INFO } from '../data/business';
import { DESTINATIONS } from '../data/destinations';
import { Reveal } from './Reveal';

interface PromoPosterSectionProps {
  onEnlargePoster: () => void;
  onOpenBooking: (presetNote?: string) => void;
}

export function PromoPosterSection({ onEnlargePoster, onOpenBooking }: PromoPosterSectionProps) {
  const poster = SITE_CONFIG.promoPoster;

  return (
    <section
      id="poster"
      className="coastal-grid-bg relative overflow-hidden py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="coastal-lines-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Original unmodified poster — exact portrait aspect ratio preserved */}
          <Reveal className="lg:col-span-6">
            <figure className="mx-auto max-w-[440px]">
              <button
                type="button"
                onClick={onEnlargePoster}
                aria-label="Open full-size view of the LEO Boating & Adventure promotional poster"
                className="group relative block w-full overflow-hidden rounded-2xl border-2 border-gold-400/50 bg-white p-1.5 shadow-2xl shadow-navy-950/60 transition-transform duration-300 hover:scale-[1.01] cursor-pointer"
              >
                <img
                  src={poster.src}
                  alt={poster.alt}
                  width={1131}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-xl object-contain"
                />
                <span className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-navy-950 px-3 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-orange-600">
                  <Maximize2 className="h-3.5 w-3.5 text-gold-400 group-hover:text-white" aria-hidden="true" />
                  Click to view full-size poster
                </span>
              </button>
              <figcaption className="mt-3 text-center text-xs leading-relaxed text-white/70">
                {poster.caption}
              </figcaption>
            </figure>
          </Reveal>

          {/* Accessible poster facts readout */}
          <Reveal delayMs={80} className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold-400">
              Official Business Reference
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Promotional Poster
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Presented unmodified straight from the supplied promotional poster. Tap or click the
              poster to inspect the full-resolution image, including the online booking QR code.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                  Package Include (Printed on Poster)
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {DESTINATIONS.map((destination) => (
                    <li
                      key={destination.id}
                      className="rounded-full border border-white/15 bg-navy-950/60 px-3.5 py-1.5 text-sm font-medium text-white"
                    >
                      {destination.name}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-orange-400/35 bg-orange-500/15 p-5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-orange-100">
                    <Sunset className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    Poster Notice
                  </p>
                  <p className="mt-2 font-display text-2xl font-semibold text-white">
                    Pre Booking For SUN SET
                  </p>
                  <p className="mt-1 text-xs text-white/80">{BUSINESS_INFO.operatingHours.display}</p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                    <ShieldCheck className="h-4 w-4 text-coastal-400" aria-hidden="true" />
                    Displayed Reg. No.
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {BUSINESS_INFO.credentials.registrationNumber}
                  </p>
                  <p className="mt-1 text-xs text-white/70">
                    {BUSINESS_INFO.credentials.tourismApprovalText}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Enquire on WhatsApp
                </button>

                <button
                  type="button"
                  onClick={onEnlargePoster}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-gold-400/60 hover:bg-white/15 cursor-pointer"
                >
                  <Maximize2 className="h-4 w-4 text-gold-400" aria-hidden="true" />
                  Enlarge Poster
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs text-white/75">
                {BUSINESS_INFO.phones.map((phone) => (
                  <a
                    key={phone.id}
                    href={phone.telHref}
                    className="inline-flex items-center gap-1.5 underline decoration-white/30 underline-offset-4 hover:text-gold-200"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
