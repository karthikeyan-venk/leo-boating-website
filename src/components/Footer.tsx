import { BUSINESS_INFO } from '../data/business';
import { BrandWordmark } from './BrandWordmark';

const FOOTER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#destinations', label: 'Destinations' },
  { href: '#poster', label: 'Poster' },
  { href: '#packages', label: 'Packages' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#video', label: 'Video' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 pb-28 pt-16 text-white md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandWordmark tone="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              {BUSINESS_INFO.location.display}.
            </p>
            <p className="mt-2 text-sm tabular-nums text-white/75">
              Daily timing: {BUSINESS_INFO.operatingHours.display}
            </p>
            <p className="mt-3 text-xs tabular-nums text-white/70">
              Reg. No. (from poster): {BUSINESS_INFO.credentials.registrationNumber}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-brass-300">
              Explore
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-0.5 text-sm md:grid-cols-1 md:gap-y-1.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[44px] items-center text-white/85 transition-colors hover:text-brass-300 md:min-h-[32px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-brass-300">
              Contact (From Poster)
            </h2>
            <ul className="mt-3 space-y-0.5 text-sm tabular-nums text-white/90 md:space-y-1.5">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.id}>
                  <a
                    href={phone.telHref}
                    className="inline-flex min-h-[44px] items-center transition-colors hover:text-brass-300 md:min-h-[32px]"
                  >
                    {phone.display}
                    {phone.whatsappConfirmed ? ' (WhatsApp)' : ''}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center underline decoration-white/40 underline-offset-4 transition-colors hover:text-brass-300 hover:decoration-brass-300 md:min-h-[32px]"
                >
                  {BUSINESS_INFO.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-xs text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Poster-sourced registration wording; independent verification is not claimed.</p>
        </div>
      </div>
    </footer>
  );
}
