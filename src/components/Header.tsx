import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { isPointerOutsideDialog, supportsDialogClosedBy } from '../utils/dialog';
import { BrandWordmark } from './BrandWordmark';

const NAV_LINKS = [
  { href: '#about', label: 'About', id: 'about' },
  { href: '#destinations', label: 'Destinations', id: 'destinations' },
  { href: '#poster', label: 'Poster', id: 'poster' },
  { href: '#packages', label: 'Packages', id: 'packages' },
  { href: '#gallery', label: 'Gallery', id: 'gallery' },
  { href: '#contact', label: 'Contact', id: 'contact' },
] as const;

interface HeaderProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const drawerRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 180) {
        setActiveId('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const sectionElements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sectionElements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleRatios.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(entry.target.id);
          }
        }

        if (window.scrollY < 180 || visibleRatios.size === 0) {
          setActiveId('');
          return;
        }

        const best = [...visibleRatios.entries()].sort((a, b) => b[1] - a[1])[0];
        if (best) setActiveId(best[0]);
      },
      { rootMargin: '-22% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
        className={`fixed inset-x-0 top-0 z-40 border-t-[3px] border-t-vermilion-600 transition-colors duration-200 ${
          scrolled
            ? 'border-b border-b-rule bg-paper/98 text-navy-950'
            : 'border-b border-b-rule bg-canvas text-navy-950'
        }`}
      >
        <div className="mx-auto flex min-h-[76px] max-w-6xl items-center justify-between gap-4 px-5 py-2.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="shrink-0 rounded-sm py-1 focus-visible:outline-offset-4"
            aria-label="LEO Boating & Adventure — back to top"
          >
            <BrandWordmark tone="dark" compact />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={isActive ? 'true' : undefined}
                      className={`inline-flex min-h-[40px] items-center border-b-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border-vermilion-600 text-navy-900'
                          : 'border-transparent text-ink-muted hover:border-rule-strong hover:text-navy-900'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="press-feedback inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-vermilion-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book on WhatsApp</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            className="press-feedback inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-field-border bg-paper text-navy-900 hover:border-navy-900 hover:bg-sand lg:hidden"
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
        className="drawer-dialog ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(86vw,340px)] max-w-none border-l border-rule bg-canvas p-0 text-navy-950"
      >
        <div className="flex h-full flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between border-b border-rule pb-5">
              <h2 id="mobile-nav-title" className="visually-hidden">
                Navigation menu
              </h2>
              <BrandWordmark tone="dark" compact />
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                className="press-feedback inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-field-border bg-paper text-navy-900 hover:border-navy-900 hover:bg-sand"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-4">
              <ul className="divide-y divide-rule">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeDrawer}
                      className="flex min-h-[52px] items-center justify-between px-1 text-base font-medium text-navy-900 transition-colors hover:text-vermilion-600"
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="border-t border-rule pt-5">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onOpenBooking();
              }}
              className="press-feedback flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-5 py-3 text-sm font-semibold text-white hover:bg-vermilion-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Book on WhatsApp</span>
            </button>
            <p className="mt-3 text-center text-xs tabular-nums text-ink-subtle">
              Daily timing: {BUSINESS_INFO.operatingHours.display}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
