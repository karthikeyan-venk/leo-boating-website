import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../types';
import { isPointerOutsideDialog, supportsDialogClosedBy } from '../utils/dialog';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const isOpen = activeIndex !== null && items.length > 0 && activeIndex < items.length;
  const currentItem = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !hasMultiple || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, hasMultiple, activeIndex, items.length, onChangeIndex]);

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

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="lightbox-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="m-auto w-[min(94vw,1080px)] max-h-[94dvh] max-w-none overflow-hidden rounded-lg border border-white/20 bg-navy-950 p-0 text-white"
    >
      {currentItem && (
        <div className="flex max-h-[94dvh] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-white/15 px-5 py-3.5 sm:px-6">
            <div className="min-w-0">
              <h2
                id="lightbox-title"
                className="truncate font-display text-xl font-semibold text-white sm:text-2xl"
              >
                {currentItem.title}
              </h2>
              {hasMultiple && activeIndex !== null && (
                <p className="text-xs tabular-nums text-white/75">
                  Image {activeIndex + 1} of {items.length}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close enlarged view"
              autoFocus
              className="press-feedback inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/30 bg-navy-900 text-white hover:border-vermilion-500 hover:bg-vermilion-600"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-navy-950 p-4 sm:p-6">
            {hasMultiple && activeIndex !== null && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-3 z-10 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-white/30 bg-navy-950 text-white transition-colors hover:bg-vermilion-600"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            )}

            <img
              src={currentItem.src}
              alt={currentItem.alt}
              width={currentItem.isPoster ? 1131 : undefined}
              height={currentItem.isPoster ? 1600 : undefined}
              className="block h-auto max-h-[76dvh] w-auto max-w-full rounded-sm bg-paper object-contain"
            />

            {hasMultiple && activeIndex !== null && (
              <button
                type="button"
                aria-label="Next image"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className="absolute right-3 z-10 inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-md border border-white/30 bg-navy-950 text-white transition-colors hover:bg-vermilion-600"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="border-t border-white/15 px-5 py-3 text-center text-xs leading-relaxed text-white/80 sm:px-6">
            {currentItem.caption}
          </p>
        </div>
      )}
    </dialog>
  );
}
