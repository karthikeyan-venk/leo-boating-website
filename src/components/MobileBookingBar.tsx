import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface MobileBookingBarProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function MobileBookingBar({ onOpenBooking }: MobileBookingBarProps) {
  const primaryPhone = BUSINESS_INFO.phones[0];

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-navy-100 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(6,18,51,0.08)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-md items-center gap-3">
        {primaryPhone && (
          <a
            href={primaryPhone.telHref}
            className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-navy-200 bg-navy-50 px-4 py-2.5 text-sm font-semibold text-navy-900"
          >
            <Phone className="h-4 w-4 text-coastal-600" aria-hidden="true" />
            Call
          </a>
        )}
        <button
          type="button"
          onClick={() => onOpenBooking()}
          className="inline-flex min-h-[46px] flex-[1.5] items-center justify-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Enquiry
        </button>
      </div>
    </div>
  );
}
