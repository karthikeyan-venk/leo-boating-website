import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface MobileBookingBarProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function MobileBookingBar({ onOpenBooking }: MobileBookingBarProps) {
  const primaryPhone = BUSINESS_INFO.phones[0];

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-canvas px-4 pt-3 md:hidden"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        {primaryPhone && (
          <a
            href={primaryPhone.telHref}
            className="press-feedback inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md border border-field-border bg-paper px-4 py-2.5 text-sm font-semibold text-navy-900 hover:border-navy-900 hover:bg-sand"
          >
            <Phone className="h-4 w-4 text-coastal-600" aria-hidden="true" />
            <span>Call</span>
          </a>
        )}
        <button
          type="button"
          onClick={() => onOpenBooking()}
          className="press-feedback inline-flex min-h-[48px] flex-[1.6] cursor-pointer items-center justify-center gap-2 rounded-md bg-vermilion-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-vermilion-700"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
