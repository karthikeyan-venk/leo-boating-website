interface BrandWordmarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Pure typographic wordmark aligned with the supplied poster's wording and palette
 * (deep maritime navy, boat-hull vermilion strip).
 * Intentionally does NOT invent a replacement emblem or logo.
 */
export function BrandWordmark({ tone = 'dark', compact = false }: BrandWordmarkProps) {
  const primaryColor = tone === 'light' ? 'text-white' : 'text-navy-900';

  return (
    <span className="inline-flex flex-col items-start leading-none">
      <span
        className={`font-display font-bold tracking-[0.04em] ${primaryColor} ${
          compact ? 'text-2xl leading-[0.95]' : 'text-3xl leading-[0.95]'
        }`}
      >
        LEO
      </span>
      <span className="mt-1 inline-flex items-center rounded-[2px] bg-vermilion-600 px-1.5 py-[2px] text-xs font-bold uppercase leading-[1.1] tracking-[0.06em] text-white">
        Boating &amp; Adventure
      </span>
    </span>
  );
}
