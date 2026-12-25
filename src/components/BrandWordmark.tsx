interface BrandWordmarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Pure typographic wordmark aligned with the supplied poster's wording and palette
 * (deep maritime navy, coastal orange banner, golden accent rule).
 * Intentionally does NOT invent a replacement emblem/logo.
 */
export function BrandWordmark({ tone = 'dark', compact = false }: BrandWordmarkProps) {
  const primaryColor = tone === 'light' ? 'text-white' : 'text-navy-900';
  const lineBg = tone === 'light' ? 'bg-gold-400' : 'bg-gold-500';

  return (
    <span className="inline-flex flex-col leading-none">
      <span className="flex items-center gap-2">
        <span
          className={`font-display font-bold tracking-[0.06em] ${primaryColor} ${
            compact ? 'text-2xl' : 'text-3xl'
          }`}
        >
          LEO
        </span>
        <span className={`h-0.5 w-6 rounded-full ${lineBg}`} aria-hidden="true" />
      </span>
      <span className="mt-0.5 inline-flex w-fit items-center rounded-[3px] bg-orange-600 px-1.5 py-[2px] text-[9px] font-extrabold uppercase tracking-[0.14em] text-white sm:text-[10px]">
        Boating &amp; Adventure
      </span>
    </span>
  );
}
