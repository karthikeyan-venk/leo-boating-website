import { Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="bg-paper py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 className="text-[clamp(1.95rem,1.4rem+1.7vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.02em] text-navy-900">
              About {BUSINESS_INFO.name}
            </h2>
            <p className="mt-5 max-w-[44ch] text-base leading-[1.7] text-ink-muted">
              Operating beside{' '}
              <strong className="font-semibold text-navy-900">
                Pondy Marina Beach, Vambakeerapalayam
              </strong>
              . Every detail published on this site is drawn directly from the supplied promotional
              poster, confirmed ride fare, and verified booking phone number.
            </p>

            {/* Open hairline highlights — no nested cards */}
            <div className="mt-8 grid gap-4 border-t-2 border-navy-900 pt-5 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-vermilion-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold tabular-nums text-navy-900">
                    {BUSINESS_INFO.operatingHours.display}
                  </p>
                  <p className="text-xs text-ink-subtle">Pre Booking For SUN SET noted on poster</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-coastal-600" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-navy-900">
                    {BUSINESS_INFO.location.locality}, {BUSINESS_INFO.location.region}
                  </p>
                  <p className="text-xs text-ink-subtle">Next to Pondy Marina Beach</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={40} className="lg:col-span-7">
            <dl className="divide-y divide-rule border-y border-rule">
              <div className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Operating timing</dt>
                <dd className="text-sm leading-relaxed text-ink-muted sm:col-span-8">
                  <span className="font-semibold tabular-nums text-navy-950">
                    {BUSINESS_INFO.operatingHours.display}
                  </span>
                  . Sunset outings are marked{' '}
                  <strong className="font-semibold text-navy-900">Pre Booking For SUN SET</strong>{' '}
                  on the poster.
                </dd>
              </div>

              <div className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Boarding location</dt>
                <dd className="text-sm leading-relaxed text-ink-muted sm:col-span-8">
                  <span className="font-semibold text-navy-950">
                    {BUSINESS_INFO.location.display}
                  </span>
                  . Message on WhatsApp or call either listed number for meeting-point{'\u00A0'}
                  directions.
                </dd>
              </div>

              <div className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">Printed approval</dt>
                <dd className="text-sm leading-relaxed text-ink-muted sm:col-span-8">
                  <span className="block font-semibold tabular-nums text-navy-950">
                    Reg. No.: {BUSINESS_INFO.credentials.registrationNumber}
                  </span>
                  <span className="mt-1 block">
                    {BUSINESS_INFO.credentials.tourismApprovalText}
                  </span>
                  <span className="mt-1.5 block text-xs text-ink-subtle">
                    {BUSINESS_INFO.credentials.verificationNote}
                  </span>
                </dd>
              </div>

              <div className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6">
                <dt className="text-sm font-bold text-navy-900 sm:col-span-4">
                  Onboard facilities
                </dt>
                <dd className="text-sm leading-relaxed text-ink-muted sm:col-span-8">
                  {BUSINESS_INFO.facilities.length > 0 ? (
                    <ul className="grid gap-1.5 sm:grid-cols-2">
                      {BUSINESS_INFO.facilities.map((facility) => (
                        <li key={facility}>{facility}</li>
                      ))}
                    </ul>
                  ) : (
                    <>
                      Detailed onboard facilities, safety equipment notes, and inclusions are not
                      listed until confirmed directly by {BUSINESS_INFO.name}. Ask via WhatsApp
                      or phone before{'\u00A0'}booking.
                    </>
                  )}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
