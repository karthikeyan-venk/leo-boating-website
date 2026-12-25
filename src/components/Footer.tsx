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
    <footer className="bg-navy-950 pb-24 pt-16 text-white md:pb-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandWordmark tone="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {BUSINESS_INFO.location.display}. Operating timing shown on poster:{' '}
              {BUSINESS_INFO.operatingHours.display}.
            </p>
            <p className="mt-3 text-xs text-white/55">
              Reg. No. (from poster): {BUSINESS_INFO.credentials.registrationNumber}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Explore
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm md:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-gold-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Contact (From Poster)
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.id}>
                  <a
                    href={phone.telHref}
                    className="transition-colors hover:text-gold-300"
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
                  className="underline decoration-white/25 underline-offset-4 transition-colors hover:text-gold-300"
                >
                  {BUSINESS_INFO.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>Poster-sourced registration wording; independent verification is not claimed.</p>
        </div>
      </div>
    </footer>
  );
}
