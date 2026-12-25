import type { PointerEvent as ReactPointerEvent } from 'react';

/**
 * Fallback helper for browsers that do not yet support `<dialog closedby="any">`
 * (notably Safari). Tests pointer position against the dialog bounding box on both
 * pointerdown and pointerup so text-selection drags ending on the backdrop do not dismiss.
 */
export function isPointerOutsideDialog(
  event: ReactPointerEvent<HTMLDialogElement>,
  dialog: HTMLDialogElement
): boolean {
  const rect = dialog.getBoundingClientRect();
  return (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
}

export function supportsDialogClosedBy(): boolean {
  return typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype;
}

/**
 * Local calendar YYYY-MM-DD for `<input type="date" min={...}>` without UTC day drift.
 */
export function getLocalTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
