import { useState } from 'react';
import { MessageCircle, Play, Video } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from './Reveal';

interface PromoVideoSectionProps {
  onOpenBooking: (presetNote?: string) => void;
}

export function PromoVideoSection({ onOpenBooking }: PromoVideoSectionProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const { youtubeId, title, description } = SITE_CONFIG.promoVideo;
  const hasVideo = /^[a-zA-Z0-9_-]{11}$/.test(youtubeId.trim());

  return (
    <section id="video" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-orange-600">
              Promotional Video
            </p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight text-navy-900 sm:text-5xl">
              Watch Our Journey
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-950/75">
              {hasVideo
                ? 'Click play to load the privacy-enhanced YouTube promotional video.'
                : 'A dedicated space reserved for the official LEO Boating & Adventure promotional video.'}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-navy-100 bg-navy-950 shadow-xl shadow-navy-900/10">
            {hasVideo ? (
              isLoaded ? (
                <div className="aspect-video w-full">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId.trim()}?autoplay=1&rel=0`}
                    title={title}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsLoaded(true)}
                  aria-label={`Play promotional video: ${title}`}
                  className="coastal-grid-bg group relative flex aspect-video w-full flex-col items-center justify-center p-6 text-center text-white cursor-pointer"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-600 text-white shadow-xl transition-transform duration-300 group-hover:scale-105 group-hover:bg-orange-700">
                    <Play className="ml-1 h-8 w-8 fill-current" aria-hidden="true" />
                  </span>
                  <span className="mt-5 font-display text-3xl font-semibold text-white">
                    {title}
                  </span>
                  <span className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-200">
                    Click to load video (YouTube privacy-enhanced mode)
                  </span>
                </button>
              )
            ) : (
              <div className="coastal-grid-bg relative flex aspect-video w-full flex-col items-center justify-center px-6 py-12 text-center text-white">
                <div
                  className="coastal-lines-overlay pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <div className="relative flex flex-col items-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/50 bg-gold-400/15 text-gold-400 sm:h-20 sm:w-20">
                    <Video className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-300">
                    Video Coming Soon
                  </p>
                  <h3 className="mt-2 max-w-lg text-3xl font-semibold text-white sm:text-4xl">
                    Official Promotional Video Placeholder
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                    {description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-orange-400 hover:bg-orange-600 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Ask About Trips on WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
