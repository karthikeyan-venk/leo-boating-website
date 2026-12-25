import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { AlertCircle, Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PACKAGES } from '../data/packages';
import type { BoathousePackage } from '../types';
import {
  getLocalTodayIsoDate,
  isPointerOutsideDialog,
  supportsDialogClosedBy,
} from '../utils/dialog';
import { formatMemberRange, parseIsoDate } from '../utils/format';
import {
  buildWhatsAppBookingMessage,
  createWhatsAppBookingResult,
  validateMemberCount,
} from '../utils/whatsapp';

interface BookingModalProps {
  isOpen: boolean;
  initialPackageId?: string;
  initialNote?: string;
  onClose: () => void;
}

interface EnquiryOption {
  id: string;
  label: string;
  pkg: BoathousePackage | null;
}

const GENERAL_ENQUIRY_ID = 'general-enquiry';
const SUNSET_ENQUIRY_ID = 'sunset-prebooking';

export function BookingModal({
  isOpen,
  initialPackageId,
  initialNote,
  onClose,
}: BookingModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const membersInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const pressedOutsideRef = useRef(false);

  const titleId = useId();
  const packageIdAttr = useId();
  const membersIdAttr = useId();
  const membersHintId = useId();
  const membersErrorId = useId();
  const dateIdAttr = useId();
  const dateHintId = useId();
  const dateErrorId = useId();
  const nameIdAttr = useId();
  const requirementsIdAttr = useId();

  // Strictly expose confirmed packages only; keep unconfirmed placeholder slots hidden.
  const enquiryOptions = useMemo<EnquiryOption[]>(() => {
    const confirmed = PACKAGES.filter(
      (pkg) => !pkg.isPlaceholder && pkg.priceInr !== null
    ).map((pkg) => ({
      id: pkg.id,
      label: pkg.name,
      pkg,
    }));

    return [
      { id: GENERAL_ENQUIRY_ID, label: 'General Boating Enquiry', pkg: null },
      { id: SUNSET_ENQUIRY_ID, label: 'Sunset Pre-Booking Enquiry (from Poster)', pkg: null },
      ...confirmed,
    ];
  }, []);

  const [selectedOptionId, setSelectedOptionId] = useState(GENERAL_ENQUIRY_ID);
  const [customerName, setCustomerName] = useState('');
  const [members, setMembers] = useState('2');
  const [preferredDate, setPreferredDate] = useState('');
  const [requirements, setRequirements] = useState('');
  const [touched, setTouched] = useState({ members: false, date: false });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const todayIso = useMemo(() => getLocalTodayIsoDate(), []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      const matchedPackage = initialPackageId
        ? enquiryOptions.find((opt) => opt.id === initialPackageId)
        : undefined;
      setSelectedOptionId(matchedPackage ? matchedPackage.id : GENERAL_ENQUIRY_ID);
      setRequirements(initialNote ?? '');
      setTouched({ members: false, date: false });
      setSubmitted(false);
      setCopied(false);
      setReadyUrl(null);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, initialPackageId, initialNote, enquiryOptions]);

  const selectedOption =
    enquiryOptions.find((option) => option.id === selectedOptionId) ?? enquiryOptions[0];

  const memberCheck = useMemo(
    () => validateMemberCount(members, selectedOption.pkg),
    [members, selectedOption.pkg]
  );

  const dateError = useMemo(() => {
    const trimmed = preferredDate.trim();
    if (!trimmed) return null;
    if (!parseIsoDate(trimmed)) {
      return 'Enter a valid date.';
    }
    if (trimmed < todayIso) {
      return 'Please choose today or a future date.';
    }
    return null;
  }, [preferredDate, todayIso]);

  const showMembersError = (touched.members || submitted) && !memberCheck.valid;
  const showDateError = (touched.date || submitted) && dateError !== null;

  const bookingInput = useMemo(
    () => ({
      selectedPackage: selectedOption.pkg,
      packageName: selectedOption.pkg ? selectedOption.pkg.name : selectedOption.label,
      members,
      preferredDate,
      customerName,
      additionalRequirements: requirements,
    }),
    [selectedOption, members, preferredDate, customerName, requirements]
  );

  const previewMessage = useMemo(
    () => buildWhatsAppBookingMessage(bookingInput),
    [bookingInput]
  );

  const phoneMissingError = !SITE_CONFIG.whatsappConfigured || !SITE_CONFIG.whatsappNumber.trim();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setReadyUrl(null);

    if (!memberCheck.valid) {
      membersInputRef.current?.focus();
      return;
    }

    if (dateError) {
      dateInputRef.current?.focus();
      return;
    }

    const result = createWhatsAppBookingResult(bookingInput);
    if (!result.ok) {
      if (result.field === 'members') membersInputRef.current?.focus();
      if (result.field === 'date') dateInputRef.current?.focus();
      return;
    }

    setReadyUrl(result.url);
    window.open(result.url, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || supportsDialogClosedBy()) return;
    pressedOutsideRef.current = isPointerOutsideDialog(event, dialog);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || supportsDialogClosedBy()) return;
    if (pressedOutsideRef.current && isPointerOutsideDialog(event, dialog)) {
      dialog.close();
    }
    pressedOutsideRef.current = false;
  };

  const memberLimitText = selectedOption.pkg
    ? formatMemberRange(selectedOption.pkg.minMembers, selectedOption.pkg.maxMembers)
    : 'Enter a whole number of at least 1.';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="m-auto w-[min(94vw,640px)] max-h-[92dvh] max-w-none overflow-hidden rounded-3xl border border-navy-100 bg-white p-0 text-navy-950 shadow-2xl"
    >
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-navy-100 bg-navy-900 px-6 py-5 text-white">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">
              {SITE_CONFIG.businessName}
            </p>
            <h1 id={titleId} className="mt-1 font-display text-3xl font-semibold leading-tight text-white">
              WhatsApp Booking Enquiry
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close booking enquiry dialog"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-orange-600 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="overflow-y-auto px-6 py-6 sm:px-7">
          <div className="space-y-5">
            <div>
              <label
                htmlFor={packageIdAttr}
                className="block text-sm font-semibold text-navy-900"
              >
                Package or Enquiry Type
              </label>
              <select
                id={packageIdAttr}
                value={selectedOptionId}
                onChange={(event) => {
                  setSelectedOptionId(event.target.value);
                  setReadyUrl(null);
                }}
                autoFocus
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 shadow-xs"
              >
                {enquiryOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={membersIdAttr}
                  className="block text-sm font-semibold text-navy-900"
                >
                  Number of Members <span className="text-orange-600">*</span>
                </label>
                <p id={membersHintId} className="mt-0.5 text-xs text-navy-950/60">
                  {memberLimitText}
                </p>
                <input
                  ref={membersInputRef}
                  id={membersIdAttr}
                  type="number"
                  inputMode="numeric"
                  min={selectedOption.pkg?.minMembers ?? 1}
                  max={selectedOption.pkg?.maxMembers ?? undefined}
                  step={1}
                  required
                  value={members}
                  onChange={(event) => {
                    setMembers(event.target.value);
                    setReadyUrl(null);
                  }}
                  onBlur={() => setTouched((prev) => ({ ...prev, members: true }))}
                  aria-invalid={showMembersError ? 'true' : 'false'}
                  aria-describedby={
                    showMembersError ? `${membersHintId} ${membersErrorId}` : membersHintId
                  }
                  className={`form-field-input mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-950 shadow-xs ${
                    showMembersError ? 'border-orange-700 bg-orange-50' : 'border-navy-200 bg-white'
                  }`}
                />
                {showMembersError && !memberCheck.valid && (
                  <p
                    id={membersErrorId}
                    className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-orange-700"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{memberCheck.reason}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={dateIdAttr}
                  className="block text-sm font-semibold text-navy-900"
                >
                  Preferred Date
                </label>
                <p id={dateHintId} className="mt-0.5 text-xs text-navy-950/60">
                  Optional · daily timing 6:00 AM–5:00 PM
                </p>
                <input
                  ref={dateInputRef}
                  id={dateIdAttr}
                  type="date"
                  min={todayIso}
                  value={preferredDate}
                  onChange={(event) => {
                    setPreferredDate(event.target.value);
                    setReadyUrl(null);
                  }}
                  onBlur={() => setTouched((prev) => ({ ...prev, date: true }))}
                  aria-invalid={showDateError ? 'true' : 'false'}
                  aria-describedby={showDateError ? `${dateHintId} ${dateErrorId}` : dateHintId}
                  className={`form-field-input mt-1.5 min-h-[46px] w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-950 shadow-xs ${
                    showDateError ? 'border-orange-700 bg-orange-50' : 'border-navy-200 bg-white'
                  }`}
                />
                {showDateError && dateError && (
                  <p
                    id={dateErrorId}
                    className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-orange-700"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{dateError}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor={nameIdAttr}
                className="block text-sm font-semibold text-navy-900"
              >
                Your Name <span className="font-normal text-navy-950/55">(optional)</span>
              </label>
              <input
                id={nameIdAttr}
                type="text"
                autoComplete="name"
                value={customerName}
                onChange={(event) => {
                  setCustomerName(event.target.value);
                  setReadyUrl(null);
                }}
                placeholder="e.g. Karthik"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 shadow-xs placeholder:text-navy-950/35"
              />
            </div>

            <div>
              <label
                htmlFor={requirementsIdAttr}
                className="block text-sm font-semibold text-navy-900"
              >
                Additional Requirements{' '}
                <span className="font-normal text-navy-950/55">(optional)</span>
              </label>
              <textarea
                id={requirementsIdAttr}
                rows={3}
                value={requirements}
                onChange={(event) => {
                  setRequirements(event.target.value);
                  setReadyUrl(null);
                }}
                placeholder="Preferred time slot, questions about rates, sunset availability, etc."
                className="mt-1.5 w-full rounded-xl border border-navy-200 bg-white px-3.5 py-2.5 text-sm text-navy-950 shadow-xs placeholder:text-navy-950/35"
              />
            </div>

            {/* Live WhatsApp message preview */}
            <div className="rounded-2xl border border-navy-100 bg-surface-cool p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy-800">
                  Prepared WhatsApp Message
                </p>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-navy-200 bg-white px-3 text-xs font-semibold text-navy-900 transition-colors hover:border-orange-500 hover:text-orange-600 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-mangrove-600" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="mt-2.5 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-navy-950/85">
                {previewMessage}
              </pre>
            </div>

            {phoneMissingError && (
              <p className="flex items-start gap-2 rounded-xl border border-orange-200 bg-orange-50 p-3 text-xs font-medium text-orange-700">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp booking number is currently unconfigured in site settings.</span>
              </p>
            )}

            {readyUrl && (
              <div
                role="status"
                className="rounded-xl border border-mangrove-600/25 bg-mangrove-50 p-3.5 text-xs text-mangrove-700"
              >
                <p className="font-semibold">WhatsApp chat ready.</p>
                <p className="mt-1">
                  If WhatsApp did not open automatically,{' '}
                  <a
                    href={readyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 hover:text-navy-900"
                  >
                    click here to open WhatsApp
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  .
                </p>
              </div>
            )}

            <p className="text-xs leading-relaxed text-navy-950/65">
              Nothing is sent automatically. Clicking <strong>Open WhatsApp</strong> launches a
              pre-filled chat so you can review your enquiry and press Send manually.
            </p>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-navy-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-navy-200 bg-white px-6 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-navy-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={phoneMissingError}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Open WhatsApp
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
