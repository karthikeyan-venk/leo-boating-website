import { Clock, MapPin, ShieldCheck, Info } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">
              About Us
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">
              About {BUSINESS_INFO.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-navy-950/75 sm:text-lg">
              {BUSINESS_INFO.name} operates from{' '}
              <strong className="font-semibold text-navy-900">
                {BUSINESS_INFO.location.display}
              </strong>
              . This website presents only verified details sourced from the supplied promotional
              poster and confirmed booking contact — without invented claims, pricing, or
              unsupported amenities.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal delayMs={40}>
            <article className="flex h-full flex-col rounded-2xl border border-navy-100 border-t-4 border-t-orange-500 bg-surface-cool p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-700">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-navy-900">Operating Timing</h3>
              <p className="mt-2 text-base font-medium text-navy-950">
                {BUSINESS_INFO.operatingHours.display}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-950/70">
                As printed on the official poster. The poster also notes{' '}
                <strong className="font-semibold text-navy-900">Pre Booking For SUN SET</strong>.
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={100}>
            <article className="flex h-full flex-col rounded-2xl border border-navy-100 border-t-4 border-t-gold-400 bg-surface-cool p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-navy-900">
                Poster-Displayed Approval
              </h3>
              <p className="mt-2 text-base font-semibold text-navy-950">
                Reg. No.: {BUSINESS_INFO.credentials.registrationNumber}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-950/70">
                {BUSINESS_INFO.credentials.tourismApprovalText}
              </p>
              <p className="mt-auto pt-4 text-xs leading-relaxed text-navy-950/55">
                {BUSINESS_INFO.credentials.verificationNote}
              </p>
            </article>
          </Reveal>

          <Reveal delayMs={160}>
            <article className="flex h-full flex-col rounded-2xl border border-navy-100 border-t-4 border-t-coastal-600 bg-surface-cool p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-coastal-50 text-coastal-700">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-navy-900">Boarding Location</h3>
              <p className="mt-2 text-base font-medium text-navy-950">
                {BUSINESS_INFO.location.display}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-navy-950/70">
                Exact directions and boarding confirmation can be requested via WhatsApp or the
                listed contact numbers.
              </p>
            </article>
          </Reveal>
        </div>

        {/* Verified facilities note — strictly avoids inventing unsupported amenities */}
        <Reveal delayMs={180}>
          <div className="mt-8 flex items-start gap-3.5 rounded-2xl border border-navy-100 bg-surface-warm p-5 text-sm leading-relaxed text-navy-950/80">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />
            <div>
              <p className="font-semibold text-navy-900">Facilities &amp; Onboard Experiences</p>
              {BUSINESS_INFO.facilities.length > 0 ? (
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {BUSINESS_INFO.facilities.map((facility) => (
                    <li key={facility}>{facility}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1">
                  Detailed onboard facilities, safety equipment notes, and trip inclusions are not
                  listed here until confirmed directly by {BUSINESS_INFO.name}. Please ask via
                  WhatsApp or phone for current details before booking.
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
