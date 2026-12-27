interface WaveDividerProps {
  /** Color of the section directly ABOVE this divider (renders the background behind the wave). */
  topColor: string;
  /** Color of the section directly BELOW this divider (renders the main rising swell crest). */
  bottomColor: string;
  /** Optional translucent trailing swell color for gentle two-layer ocean depth. */
  crestTint?: string;
  /** Flip wave shape horizontally so consecutive sections feel organic, never stamped. */
  flip?: boolean;
  /** Render taller swell on major light-to-deep ocean transitions. */
  tall?: boolean;
}

/**
 * Pure SVG ocean swell transition between bands.
 * Decorative (aria-hidden), zero JS, zero layout shift, crisp at every viewport width.
 */
export function WaveDivider({
  topColor,
  bottomColor,
  crestTint,
  flip = false,
  tall = false,
}: WaveDividerProps) {
  const heightClass = tall ? 'h-12 sm:h-16 lg:h-20' : 'h-8 sm:h-11 lg:h-14';

  return (
    <div
      className={`relative -mt-px -mb-px w-full overflow-hidden leading-none ${heightClass}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block h-full w-full ${flip ? '-scale-x-100' : ''}`}
        focusable="false"
      >
        {crestTint && (
          <path
            d="M0,58 C180,18 360,96 580,52 C800,12 1000,92 1220,46 C1330,24 1400,34 1440,42 L1440,120 L0,120 Z"
            fill={crestTint}
            fillOpacity="0.45"
          />
        )}
        <path
          d="M0,76 C220,30 420,104 680,62 C920,24 1140,94 1440,56 L1440,120 L0,120 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
