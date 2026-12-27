import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { formatPerPersonRate } from '../utils/format';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function ContactSection({ onOpenBooking }: ContactSectionProps) {
  const hasGoogleMaps = BUSINESS_INFO.location.googleMapsUrl.trim().length > 0;
  const activeSocials = BUSINESS_INFO.socials.filter((social) => social.url.trim().length > 0);

  return (
    <section id="contact" className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(1.95rem,1.4rem+1.7vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy-900">
              Contact &amp; Location
            </h2>
            <p className="mt-4 max-w-[52ch] text-base leading-[1.65] text-ink-muted">
              Reach {BUSINESS_INFO.name} directly on WhatsApp or call either phone number printed
              on the official poster.
            </p>

            <dl className="mt-8 divide-y divide-rule border-y border-rule">
              <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Location</dt>
                <dd className="text-sm leading-relaxed text-ink-muted sm:col-span-8">
                  <span className="font-semibold text-navy-950">
                    {BUSINESS_INFO.location.display}
                  </span>
                  {hasGoogleMaps ? (
                    <a
                      href={BUSINESS_INFO.location.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link mt-1 flex min-h-[44px] w-fit items-center gap-1.5 font-semibold text-navy-900"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="mt-1.5 block text-xs text-ink-subtle">
                      Google Maps pin pending confirmation — ask on WhatsApp for directions.
                    </span>
                  )}
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Phone numbers</dt>
                <dd className="sm:col-span-8">
                  <ul className="space-y-1 tabular-nums">
                    {BUSINESS_INFO.phones.map((phone) => (
                      <li key={phone.id} className="flex flex-wrap items-center gap-2.5">
                        <a
                          href={phone.telHref}
                          className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy-900 md:min-h-[36px]"
                        >
                          <Phone className="h-3.5 w-3.5 text-coastal-600" aria-hidden="true" />
                          <span>{phone.display}</span>
                        </a>
                        {phone.whatsappConfirmed && (
                          <span className="rounded-sm bg-mangrove-50 px-2 py-0.5 text-xs font-semibold text-mangrove-700">
                            WhatsApp
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1.5 text-xs text-ink-subtle">As printed on poster</p>
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Operating timing</dt>
                <dd className="text-sm text-ink-muted sm:col-span-8">
                  <span className="font-semibold tabular-nums text-navy-950">
                    {BUSINESS_INFO.operatingHours.display}
                  </span>
                  <span className="mt-1 block text-xs text-ink-subtle">
                    Pre Booking For SUN SET
                  </span>
                </dd>
              </div>

              <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Website</dt>
                <dd className="sm:col-span-8">
                  <a
                    href={BUSINESS_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-navy-900 md:min-h-[36px]"
                  >
                    <span>{BUSINESS_INFO.websiteLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              {activeSocials.length > 0 && (
                <div className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                  <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Social channels</dt>
                  <dd className="flex flex-wrap gap-3 sm:col-span-8">
                    {activeSocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-sm font-semibold text-navy-900"
                      >
                        {social.label}
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          </Reveal>

          {/* High-contrast maritime navy booking panel */}
          <Reveal delayMs={60} className="lg:col-span-5">
            <div className="rounded-md bg-navy-900 p-7 text-white sm:p-8">
              <h3 className="border-b border-brass-300/40 pb-4 font-display text-[clamp(1.45rem,1.2rem+0.6vw,1.8rem)] font-bold text-white">
                Send a WhatsApp Enquiry
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/80">
                Choose your guest count, preferred date, and questions. We prepare a ready-to-send
                WhatsApp message — nothing is sent until you review and press Send yourself.
              </p>

              <p className="mt-5 border-t border-white/15 pt-4 text-sm tabular-nums text-white/85">
                Confirmed fare:{' '}
                <strong className="font-bold text-brass-300">
                  {formatPerPersonRate(
                    BUSINESS_INFO.pricing.rideCostPerPersonInr,
                    BUSINESS_INFO.pricing.unit
                  )}
                </strong>
              </p>

              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="press-feedback mt-6 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-6 py-3 text-sm font-semibold text-white hover:bg-vermilion-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </button>

              <p className="mt-5 text-xs leading-relaxed text-white/75">
                Reg. No. (from poster):{' '}
                <span className="tabular-nums">
                  {BUSINESS_INFO.credentials.registrationNumber}
                </span>
                . {BUSINESS_INFO.credentials.tourismApprovalText}{' '}
                {BUSINESS_INFO.credentials.verificationNote}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
