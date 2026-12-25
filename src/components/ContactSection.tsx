import { Clock, ExternalLink, Globe, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function ContactSection({ onOpenBooking }: ContactSectionProps) {
  const hasGoogleMaps = BUSINESS_INFO.location.googleMapsUrl.trim().length > 0;
  const activeSocials = BUSINESS_INFO.socials.filter((social) => social.url.trim().length > 0);

  return (
    <section id="contact" className="bg-surface-cool py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">
              Contact &amp; Location
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">
              Plan Your Boating Enquiry
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-950/75">
              Reach {BUSINESS_INFO.name} directly via WhatsApp or either phone number printed on
              the promotional poster.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:col-span-2">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-navy-900">Boarding Location</h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-950/80">
                      {BUSINESS_INFO.location.display}
                    </p>
                    {hasGoogleMaps ? (
                      <a
                        href={BUSINESS_INFO.location.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-600"
                      >
                        Open in Google Maps
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-2 text-xs text-navy-950/55">
                        Google Maps pin link pending confirmation. Ask on WhatsApp for directions.
                      </p>
                    )}
                  </div>
                </div>
              </article>

              <article className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-coastal-50 text-coastal-700">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-navy-900">Phone Numbers</h3>
                    <ul className="mt-2 space-y-2">
                      {BUSINESS_INFO.phones.map((phone) => (
                        <li key={phone.id} className="flex flex-wrap items-center gap-2">
                          <a
                            href={phone.telHref}
                            className="text-sm font-semibold text-navy-900 underline decoration-navy-200 underline-offset-4 hover:text-orange-600"
                          >
                            {phone.display}
                          </a>
                          {phone.whatsappConfirmed && (
                            <span className="rounded-full bg-mangrove-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-mangrove-700">
                              WhatsApp
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-xs text-navy-950/55">As printed on poster</p>
                  </div>
                </div>
              </article>

              <article className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-navy-900">Operating Timing</h3>
                    <p className="mt-2 text-sm font-semibold text-navy-900">
                      {BUSINESS_INFO.operatingHours.display}
                    </p>
                    <p className="mt-1 text-xs text-navy-950/60">Pre Booking For SUN SET</p>
                  </div>
                </div>
              </article>

              <article className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:col-span-2">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                    <Globe className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-semibold text-navy-900">Website</h3>
                    <a
                      href={BUSINESS_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline decoration-navy-200 underline-offset-4 hover:text-orange-600"
                    >
                      {BUSINESS_INFO.websiteLabel}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5">
            <div className="coastal-grid-bg flex h-full flex-col justify-between rounded-3xl p-8 text-white shadow-xl shadow-navy-900/15">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">
                  Direct Enquiry
                </p>
                <h3 className="mt-2 text-3xl font-semibold text-white">
                  Book Through WhatsApp
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Fill in your preferred date, group size, and questions. We prepare a ready-to-send
                  WhatsApp message — nothing is sent automatically until you review and press Send.
                </p>

                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-950/30 transition-colors hover:bg-orange-700 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Open WhatsApp Enquiry
                </button>
              </div>

              <div className="mt-8 space-y-5 border-t border-white/15 pt-6">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-400"
                    aria-hidden="true"
                  />
                  <div className="text-xs leading-relaxed text-white/80">
                    <p className="font-semibold text-white">
                      Reg. No.: {BUSINESS_INFO.credentials.registrationNumber}
                    </p>
                    <p className="mt-0.5">{BUSINESS_INFO.credentials.tourismApprovalText}</p>
                    <p className="mt-1 text-white/60">
                      {BUSINESS_INFO.credentials.verificationNote}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                    Social Channels
                  </p>
                  {activeSocials.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {activeSocials.map((social) => (
                        <a
                          key={social.id}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:border-gold-400 hover:text-gold-200"
                        >
                          {social.label}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs text-white/65">
                      Instagram, Facebook, and YouTube links can be added in{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-gold-200">
                        src/data/business.ts
                      </code>
                      .
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
