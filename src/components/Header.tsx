import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { isPointerOutsideDialog, supportsDialogClosedBy } from '../utils/dialog';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#destinations', label: 'Destinations' },
  { href: '#poster', label: 'Poster' },
  { href: '#packages', label: 'Packages' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
] as const;

interface HeaderProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => drawerRef.current?.showModal();
  const closeDrawer = () => drawerRef.current?.close();

  const handleDrawerPointerDown = (event: ReactPointerEvent<HTMLDialogElement>) => {
    const dialog = drawerRef.current;
    if (!dialog || supportsDialogClosedBy()) return;
    pressedOutsideRef.current = isPointerOutsideDialog(event, dialog);
  };

  const handleDrawerPointerUp = (event: ReactPointerEvent<HTMLDialogElement>) => {
    const dialog = drawerRef.current;
    if (!dialog || supportsDialogClosedBy()) return;
    if (pressedOutsideRef.current && isPointerOutsideDialog(event, dialog)) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-navy-100 bg-white/95 text-navy-950 shadow-sm backdrop-blur-md'
            : 'border-b border-white/10 bg-navy-950/55 text-white backdrop-blur-sm'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="shrink-0 rounded-md focus-visible:outline-offset-4"
            aria-label="LEO Boating & Adventure — back to top"
          >
            <BrandWordmark tone={scrolled ? 'dark' : 'light'} compact />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-sm font-medium transition-colors ${
                      scrolled
                        ? 'text-navy-900 hover:text-orange-600'
                        : 'text-white/90 hover:text-gold-400'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-orange-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Book on WhatsApp
            </button>
          </nav>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border transition-colors lg:hidden cursor-pointer ${
              scrolled
                ? 'border-navy-100 bg-navy-50 text-navy-900 hover:bg-navy-100'
                : 'border-white/25 bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <dialog
        ref={drawerRef}
        aria-labelledby="mobile-nav-title"
        {...({ closedby: 'any' } as Record<string, string>)}
        onPointerDown={handleDrawerPointerDown}
        onPointerUp={handleDrawerPointerUp}
        className="ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(86vw,340px)] max-w-none bg-navy-950 p-0 text-white shadow-2xl"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <h1 id="mobile-nav-title" className="visually-hidden">
                Navigation menu
              </h1>
              <BrandWordmark tone="light" compact />
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-6">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeDrawer}
                      className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-gold-400"
                    >
                      <span>{link.label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-gold-400/70" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onOpenBooking();
              }}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-700 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Enquire on WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-white/60">
              Daily timing (from poster): 6:00 AM–5:00 PM
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
